#!/usr/bin/env node
/**
 * Headless Mermaid AST Validator via Node.js + JSDOM + Official Mermaid Compiler
 *
 * Usage:
 *   node .agents/skills/obsidian-markdown/scripts/lint_mermaid.js [fileOrDir ...] [--strict]
 */

import fs from 'fs';
import path from 'path';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>');
global.window = dom.window;
global.document = dom.window.document;
global.DOMParser = dom.window.DOMParser;
global.XMLSerializer = dom.window.XMLSerializer;

const { default: mermaid } = await import('mermaid');
mermaid.initialize({
  startOnLoad: false,
  suppressErrorRendering: true,
  securityLevel: 'loose'
});

const IGNORED_DIRS = new Set(['node_modules', '.venv', '.git', '.obsidian', 'scratch', '.system_generated', 'extra', 'extras']);

function findMarkdownFiles(dir, files = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name.toLowerCase())) continue;
      findMarkdownFiles(path.join(dir, entry.name), files);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(path.join(dir, entry.name));
    }
  }
  return files;
}

const rawArgs = process.argv.slice(2);
const strictMode = rawArgs.includes('--strict');
const targets = rawArgs.filter(a => !a.startsWith('--'));
if (targets.length === 0) targets.push('.');

const fileSet = new Set();
for (const targetPath of targets) {
  if (!fs.existsSync(targetPath)) {
    console.error(`Target '${targetPath}' does not exist.`);
    process.exit(1);
  }
  const stat = fs.statSync(targetPath);
  if (stat.isDirectory()) {
    findMarkdownFiles(targetPath).forEach(f => fileSet.add(path.resolve(f)));
  } else if (stat.isFile() && targetPath.endsWith('.md')) {
    fileSet.add(path.resolve(targetPath));
  } else {
    console.error(`Target '${targetPath}' is not a markdown file or directory.`);
    process.exit(1);
  }
}

const files = Array.from(fileSet);
let totalBlocks = 0;
const errors = [];
const warnings = [];
const startTime = Date.now();

for (const file of files) {
  const relFile = path.relative(process.cwd(), file) || file;
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split(/\r?\n/);

  let outerFence = null; // Tracks non-mermaid fences (including 4-backtick wrappers)
  let mermaidFence = null;
  let startLine = 0;
  let blockLines = [];
  let inFrontMatter = lines.length > 0 && lines[0].trim() === '---';

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (inFrontMatter && i > 0 && trimmed === '---') {
      inFrontMatter = false;
      continue;
    }
    if (inFrontMatter) continue;

    // Check fence opening/closing
    const fenceMatch = trimmed.match(/^(`{3,}|~{3,})(.*)$/);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      const info = fenceMatch[2].trim().toLowerCase();
      const ch = marker[0];
      const len = marker.length;

      if (mermaidFence) {
        if (ch === mermaidFence.ch && len >= mermaidFence.len && info === '') {
          totalBlocks++;
          const diagramCode = blockLines.map(b => b.text).join('\n');
          await validateDiagram(relFile, startLine, blockLines, diagramCode);
          mermaidFence = null;
          blockLines = [];
        } else {
          blockLines.push({ text: rawLine, lineNum: i + 1 });
        }
        continue;
      }

      if (outerFence) {
        if (ch === outerFence.ch && len >= outerFence.len && info === '') {
          outerFence = null;
        }
        continue;
      }

      if (info === 'mermaid') {
        mermaidFence = { ch, len };
        startLine = i + 1;
        blockLines = [];
      } else {
        outerFence = { ch, len };
      }
      continue;
    }

    if (mermaidFence) {
      blockLines.push({ text: rawLine, lineNum: i + 1 });
      continue;
    }

    // Optional strict Quartz/Obsidian hygiene checks outside code blocks
    if (strictMode && !outerFence) {
      if (trimmed.startsWith('|') && /\[\[[^[\]]*[^\\]\|[^[\]]*\]\]/.test(rawLine)) {
        warnings.push({
          file: relFile,
          line: i + 1,
          issue: 'Unescaped "|" inside wikilink in Markdown table (use "\\|" to avoid breaking GFM tables in Quartz)'
        });
      }
      if (/^#+\s+.*(\$[^$]+\$|`[^`]+`)/.test(trimmed)) {
        warnings.push({
          file: relFile,
          line: i + 1,
          issue: 'Heading contains LaTeX ($) or backticks (`), which weakens wikilink anchor stability'
        });
      }
    }
  }

  if (mermaidFence) {
    errors.push({
      file: relFile,
      line: startLine,
      issue: 'Unclosed ```mermaid code block (missing closing fence)'
    });
  }
}

async function validateDiagram(file, startLine, blockLines, diagramCode) {
  const meaningful = blockLines.filter(l => l.text.trim() && !l.text.trim().startsWith('%%'));
  if (meaningful.length === 0) {
    errors.push({
      file,
      line: startLine,
      issue: 'Empty Mermaid diagram block'
    });
    return;
  }

  try {
    await mermaid.parse(diagramCode);
  } catch (err) {
    const errMsg = err.message || err.str || String(err);
    let errorLine = startLine;

    const lineMatch = errMsg.match(/Parse error on line (\d+)/i);
    if (lineMatch) {
      errorLine = startLine + parseInt(lineMatch[1], 10);
    } else if (err.hash && err.hash.line) {
      errorLine = startLine + err.hash.line;
    }

    const firstLine = errMsg.split('\n')[0].trim();
    errors.push({
      file,
      line: errorLine,
      issue: firstLine || 'Syntax parse error'
    });
  }
}

const elapsedSec = ((Date.now() - startTime) / 1000).toFixed(2);

console.log('========================================');
console.log('    HEADLESS MERMAID AST VALIDATOR      ');
console.log('========================================');
console.log(`Audited: ${files.length} file(s), ${totalBlocks} Mermaid diagrams in ${elapsedSec}s.`);
console.log(`Errors found: ${errors.length}`);
if (strictMode) {
  console.log(`Strict Markdown/Quartz warnings: ${warnings.length}`);
}
console.log('');

if (strictMode && warnings.length > 0) {
  warnings.slice(0, 30).forEach((w, idx) => {
    console.log(`[WARN ${idx + 1}] ${w.file}:${w.line} -> ${w.issue}`);
  });
  if (warnings.length > 30) {
    console.log(`...and ${warnings.length - 30} more warnings.`);
  }
  console.log('');
}

if (errors.length > 0) {
  errors.forEach((err, idx) => {
    console.log(`[${idx + 1}] ${err.file}:${err.line} -> ${err.issue}`);
  });
  process.exit(1);
} else {
  console.log('[SUCCESS] All Mermaid diagrams compiled successfully with 0 syntax errors.');
  process.exit(0);
}
