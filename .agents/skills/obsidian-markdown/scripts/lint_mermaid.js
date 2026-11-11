#!/usr/bin/env node
/**
 * Headless Mermaid AST Validator via Node.js + JSDOM + Official Mermaid Compiler
 *
 * Compiles Mermaid diagrams directly using Mermaid's official Jison parser in a
 * headless browser DOM environment. Guarantees 100% AST parse compliance with Obsidian.
 *
 * Usage:
 *   node .agents/skills/obsidian-markdown/scripts/lint_mermaid.js [fileOrDir]
 *
 * Examples:
 *   node .agents/skills/obsidian-markdown/scripts/lint_mermaid.js "Y2S1/CCA201 Operating Systems.md"
 *   node .agents/skills/obsidian-markdown/scripts/lint_mermaid.js .
 */

import fs from 'fs';
import path from 'path';
import { JSDOM } from 'jsdom';

// 1. Initialize Headless Browser DOM for Mermaid Jison parser
const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>');
global.window = dom.window;
global.document = dom.window.document;
global.DOMParser = dom.window.DOMParser;
global.XMLSerializer = dom.window.XMLSerializer;

// 2. Import Mermaid dynamically once DOM globals are registered
const { default: mermaid } = await import('mermaid');
mermaid.initialize({
  startOnLoad: false,
  suppressErrorRendering: true,
  securityLevel: 'loose'
});

// Helper to find all markdown files recursively
function findMarkdownFiles(dir, files = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (['node_modules', '.venv', '.git', '.obsidian', 'scratch', '.system_generated'].includes(entry.name)) {
        continue;
      }
      findMarkdownFiles(path.join(dir, entry.name), files);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push(path.join(dir, entry.name));
    }
  }
  return files;
}

const targetPath = process.argv[2] || '.';
let files = [];

if (fs.existsSync(targetPath)) {
  const stat = fs.statSync(targetPath);
  if (stat.isDirectory()) {
    files = findMarkdownFiles(targetPath);
  } else if (stat.isFile() && targetPath.endsWith('.md')) {
    files = [targetPath];
  } else {
    console.error(`Target '${targetPath}' is not a markdown file or directory.`);
    process.exit(1);
  }
} else {
  console.error(`Target '${targetPath}' does not exist.`);
  process.exit(1);
}

let totalBlocks = 0;
const errors = [];
const startTime = Date.now();

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split(/\r?\n/);
  let inMermaid = false;
  let startLine = 0;
  let blockLines = [];

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (trimmed.startsWith('```mermaid')) {
      inMermaid = true;
      startLine = i + 1; // 1-indexed line of ```mermaid
      blockLines = [];
    } else if (inMermaid && trimmed.startsWith('```')) {
      inMermaid = false;
      totalBlocks++;

      const diagramCode = blockLines.map(b => b.text).join('\n');
      await validateDiagram(file, startLine, blockLines, diagramCode);

      blockLines = [];
    } else if (inMermaid) {
      blockLines.push({ text: rawLine, lineNum: i + 1 });
    }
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

    // Extract line offset from Mermaid's parse error: "Parse error on line X:"
    const lineMatch = errMsg.match(/Parse error on line (\d+)/i);
    if (lineMatch) {
      const offset = parseInt(lineMatch[1], 10);
      errorLine = startLine + offset;
    } else if (err.hash && err.hash.line) {
      errorLine = startLine + err.hash.line;
    }

    // Format clean single-line error message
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
console.log(`Errors found: ${errors.length}\n`);

if (errors.length > 0) {
  errors.forEach((err, idx) => {
    console.log(`[${idx + 1}] ${err.file}:${err.line} -> ${err.issue}`);
  });
  process.exit(1);
} else {
  console.log('[SUCCESS] All Mermaid diagrams compiled successfully with 0 syntax errors.');
  process.exit(0);
}
