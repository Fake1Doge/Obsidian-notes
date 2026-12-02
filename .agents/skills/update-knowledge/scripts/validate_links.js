#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const defaultFiles = ['knowledge_Y1.md', 'knowledge_Y2.md'];
const IGNORED_DIRS = new Set(['node_modules', '.git', '.obsidian', '.agents', '.venv', '.trash', 'scratch', 'extra', 'extras']);

function findVaultRoot(startPath = process.cwd()) {
    let dir = path.resolve(fs.existsSync(startPath) && fs.statSync(startPath).isFile() ? path.dirname(startPath) : startPath);
    while (true) {
        if (fs.existsSync(path.join(dir, '.agents')) || fs.existsSync(path.join(dir, '.git'))) {
            return dir;
        }
        const parent = path.dirname(dir);
        if (parent === dir) break;
        dir = parent;
    }
    return process.cwd();
}

function updateFenceState(line, fenceState) {
    const trimmed = line.trim();
    const match = trimmed.match(/^(`{3,}|~{3,})/);
    if (!match) return fenceState;
    const marker = match[1];
    const ch = marker[0];
    const len = marker.length;

    if (!fenceState) return { ch, len };
    if (fenceState.ch === ch && len >= fenceState.len && trimmed === marker) return null;
    return fenceState;
}

function collectMarkdownFiles(dir, files = []) {
    if (!fs.existsSync(dir)) return files;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
        if (entry.name.startsWith('.') || IGNORED_DIRS.has(entry.name.toLowerCase())) continue;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            collectMarkdownFiles(full, files);
        } else if (entry.isFile() && entry.name.endsWith('.md')) {
            files.push(full);
        }
    }
    return files;
}

// Build index of all vault files (notes + attachments) for shortest-path resolution
function buildVaultIndex(vaultRoot) {
    const byRel = new Map();
    const byName = new Map();

    function walk(dir) {
        if (!fs.existsSync(dir)) return;
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
            if (entry.name.startsWith('.') || IGNORED_DIRS.has(entry.name.toLowerCase())) continue;
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                walk(full);
            } else if (entry.isFile()) {
                const rel = path.relative(vaultRoot, full).replace(/\\/g, '/');
                const relLower = rel.toLowerCase();
                byRel.set(relLower, full);
                if (relLower.endsWith('.md')) {
                    byRel.set(relLower.slice(0, -3), full);
                }

                const baseLower = entry.name.toLowerCase();
                if (!byName.has(baseLower)) byName.set(baseLower, full);
                if (baseLower.endsWith('.md')) {
                    const stemLower = baseLower.slice(0, -3);
                    if (!byName.has(stemLower)) byName.set(stemLower, full);
                }
            }
        }
    }

    walk(vaultRoot);
    return { byRel, byName };
}

function resolveTargetFile(vaultRoot, vaultIndex, notePart) {
    const clean = notePart.replace(/\\/g, '/').replace(/^\.\//, '').trim();
    const lower = clean.toLowerCase();

    if (vaultIndex.byRel.has(lower)) return vaultIndex.byRel.get(lower);
    if (vaultIndex.byRel.has(lower + '.md')) return vaultIndex.byRel.get(lower + '.md');
    if (!clean.includes('/')) {
        if (vaultIndex.byName.has(lower)) return vaultIndex.byName.get(lower);
        if (vaultIndex.byName.has(lower + '.md')) return vaultIndex.byName.get(lower + '.md');
    }

    const direct = path.resolve(vaultRoot, clean.endsWith('.md') || path.extname(clean) ? clean : clean + '.md');
    if (fs.existsSync(direct)) return direct;
    return null;
}

// Expand explicit CLI paths, directories, or Windows globs like "Y1S1/*.md"
function resolveTargetInputs(vaultRoot, explicitArgs) {
    if (explicitArgs.length === 0) {
        return defaultFiles.map(f => path.resolve(vaultRoot, f)).filter(f => fs.existsSync(f));
    }

    const resolved = [];
    for (const arg of explicitArgs) {
        if (arg.includes('*')) {
            const norm = arg.replace(/\\/g, '/');
            const dirPart = path.dirname(norm);
            const filePat = path.basename(norm);
            const searchDir = path.resolve(vaultRoot, dirPart === '.' ? '' : dirPart);
            if (fs.existsSync(searchDir)) {
                const regex = new RegExp('^' + filePat.replace(/\./g, '\\.').replace(/\*/g, '.*') + '$', 'i');
                for (const entry of fs.readdirSync(searchDir, { withFileTypes: true })) {
                    if (entry.isFile() && regex.test(entry.name)) {
                        resolved.push(path.join(searchDir, entry.name));
                    }
                }
            }
            continue;
        }

        const abs = path.resolve(vaultRoot, arg);
        if (!fs.existsSync(abs)) {
            console.error(`Warning: Target path not found, skipping: ${arg}`);
            continue;
        }
        const stat = fs.statSync(abs);
        if (stat.isDirectory()) {
            collectMarkdownFiles(abs, resolved);
        } else if (stat.isFile() && abs.endsWith('.md')) {
            resolved.push(abs);
        }
    }
    return Array.from(new Set(resolved));
}

const fileMetadataCache = new Map();

function getFileMetadata(filePath) {
    if (fileMetadataCache.has(filePath)) {
        return fileMetadataCache.get(filePath);
    }
    if (!fs.existsSync(filePath)) {
        fileMetadataCache.set(filePath, null);
        return null;
    }

    const content = fs.readFileSync(filePath, 'utf8');
    const headings = new Set();
    const headingList = [];
    const blockIds = new Set();
    const lines = content.replace(/\r\n/g, '\n').split('\n');

    let inFrontMatter = lines.length > 0 && lines[0].trim() === '---';
    let fenceState = null;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];

        if (inFrontMatter && i > 0 && line.trim() === '---') {
            inFrontMatter = false;
            continue;
        }
        if (inFrontMatter) continue;

        const nextFence = updateFenceState(line, fenceState);
        if (nextFence !== fenceState) {
            fenceState = nextFence;
            continue;
        }
        if (fenceState) continue;

        const headingMatch = line.match(/^#+\s+(.+)$/);
        if (headingMatch) {
            const h = headingMatch[1].trim();
            headings.add(h);
            headingList.push(h);
        }

        const blockMatch = line.match(/(?:^|\s)\^([A-Za-z0-9-]+)\s*$/);
        if (blockMatch) {
            blockIds.add('^' + blockMatch[1]);
        }
    }

    const result = { set: headings, list: headingList, blockIds };
    fileMetadataCache.set(filePath, result);
    return result;
}

function normalizeHeading(str) {
    if (!str) return '';
    return str
        .toLowerCase()
        .replace(/^(chapter|topic|week|lecture|module|unit|part|section|lab|tutorial|assignment|appendix|project|step)\s+\d+(?:\.\d+)*[\:\-\.\s]*/i, '')
        .replace(/^\d+(?:\.\d+)*[\:\-\.\s]*/, '')
        .replace(/[`\*_"'~\[\]\(\)\{\}\\]/g, '')
        .replace(/[^\p{L}\p{N}\s]/gu, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function findBestHeadingMatch(headingsList, targetAnchor) {
    if (!headingsList || headingsList.length === 0) return null;

    const normTarget = normalizeHeading(targetAnchor);
    if (!normTarget || normTarget.length < 3) return null;

    for (const h of headingsList) {
        if (normalizeHeading(h) === normTarget) return h;
    }

    for (const h of headingsList) {
        const normH = normalizeHeading(h);
        if (normH.length >= 6 && normTarget.length >= 6) {
            if (normH.includes(normTarget) || normTarget.includes(normH)) return h;
        }
    }

    const targetWords = normTarget.split(/\s+/).filter(w => w.length > 2);
    if (targetWords.length >= 2) {
        let bestCandidate = null;
        let maxOverlap = 0;
        for (const h of headingsList) {
            const hWords = new Set(normalizeHeading(h).split(/\s+/).filter(w => w.length > 2));
            let overlap = 0;
            for (const tw of targetWords) {
                if (hWords.has(tw)) overlap++;
            }
            const ratio = overlap / targetWords.length;
            if (ratio >= 0.6 && overlap > maxOverlap) {
                maxOverlap = overlap;
                bestCandidate = h;
            }
        }
        if (bestCandidate) return bestCandidate;
    }

    return null;
}

// Compute inline code-span ranges (`...`) on a single line so literal examples are ignored
function getInlineCodeRanges(line) {
    const ranges = [];
    const inlineRe = /`+[^`]*`+/g;
    let m;
    while ((m = inlineRe.exec(line)) !== null) {
        ranges.push([m.index, m.index + m[0].length]);
    }
    return ranges;
}

function isInsideRanges(idx, ranges) {
    return ranges.some(([start, end]) => idx >= start && idx < end);
}

const vaultRoot = findVaultRoot();
const args = process.argv.slice(2);
const fixMode = args.includes('--fix');
const explicitFiles = args.filter(a => !a.startsWith('--'));
const targetFiles = resolveTargetInputs(vaultRoot, explicitFiles);

if (targetFiles.length === 0) {
    console.error('No markdown files found to validate.');
    process.exit(1);
}

const vaultIndex = buildVaultIndex(vaultRoot);

let totalLinksChecked = 0;
let totalBrokenLinks = 0;
let totalFixedLinks = 0;
const brokenReport = [];

for (const kbFile of targetFiles) {
    const kbRelPath = path.relative(vaultRoot, kbFile);
    console.log(`\nAuditing File: ${kbRelPath}`);
    const content = fs.readFileSync(kbFile, 'utf8');
    const hasCRLF = content.includes('\r\n');
    const lines = content.replace(/\r\n/g, '\n').split('\n');

    let fileLinks = 0;
    let fileBroken = 0;
    let fileFixed = 0;
    let modified = false;

    let inFrontMatter = lines.length > 0 && lines[0].trim() === '---';
    let fenceState = null;

    for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
        const line = lines[lineIdx];

        if (inFrontMatter && lineIdx > 0 && line.trim() === '---') {
            inFrontMatter = false;
            continue;
        }
        if (inFrontMatter) continue;

        const nextFence = updateFenceState(line, fenceState);
        if (nextFence !== fenceState) {
            fenceState = nextFence;
            continue;
        }
        if (fenceState) continue;

        const codeRanges = getInlineCodeRanges(line);
        const wikilinkPattern = /(!?)\[\[([^[\]]+)\]\]/g;
        const lineMatches = [];
        let m;

        while ((m = wikilinkPattern.exec(line)) !== null) {
            if (isInsideRanges(m.index, codeRanges)) continue;
            lineMatches.push({
                raw: m[0],
                isEmbed: m[1] === '!',
                inner: m[2],
                index: m.index,
                length: m[0].length
            });
        }

        if (lineMatches.length === 0) continue;

        let newLine = line;
        let offsetDelta = 0;

        for (const item of lineMatches) {
            const parts = item.inner.split(/\\?\|/);
            const linkPart = parts[0].trim();
            const aliasPart = parts.length > 1 ? parts.slice(1).join('|').trim() : null;
            const hashIdx = linkPart.indexOf('#');

            totalLinksChecked++;
            fileLinks++;

            let notePart = hashIdx === -1 ? linkPart : linkPart.substring(0, hashIdx).trim();
            const anchorTarget = hashIdx === -1 ? null : linkPart.substring(hashIdx + 1).replace(/\\+$/, '').trim();

            let targetAbsPath = null;
            if (notePart.length === 0) {
                if (!anchorTarget) continue;
                targetAbsPath = kbFile;
                notePart = path.basename(kbFile);
            } else {
                targetAbsPath = resolveTargetFile(vaultRoot, vaultIndex, notePart);
            }

            if (!targetAbsPath) {
                totalBrokenLinks++;
                fileBroken++;
                brokenReport.push({
                    kbFile: kbRelPath,
                    line: lineIdx + 1,
                    note: notePart,
                    anchor: anchorTarget,
                    reason: 'Target note or embedded file does not exist',
                    candidate: null
                });
                continue;
            }

            // If there's no anchor, or if embedding a non-markdown asset (e.g., doc.pdf#page=3, image.png), file existence suffices
            if (!anchorTarget || !targetAbsPath.toLowerCase().endsWith('.md')) {
                continue;
            }

            const meta = getFileMetadata(targetAbsPath);
            if (!meta) {
                totalBrokenLinks++;
                fileBroken++;
                brokenReport.push({
                    kbFile: kbRelPath,
                    line: lineIdx + 1,
                    note: notePart,
                    anchor: anchorTarget,
                    reason: 'Target note file could not be read',
                    candidate: null
                });
                continue;
            }

            if (anchorTarget.startsWith('^')) {
                if (!meta.blockIds.has(anchorTarget)) {
                    totalBrokenLinks++;
                    fileBroken++;
                    brokenReport.push({
                        kbFile: kbRelPath,
                        line: lineIdx + 1,
                        note: notePart,
                        anchor: anchorTarget,
                        reason: 'Block ID not found in target note',
                        candidate: null
                    });
                }
                continue;
            }

            if (!meta.set.has(anchorTarget)) {
                const candidate = findBestHeadingMatch(meta.list, anchorTarget);

                if (fixMode && candidate) {
                    const escapedPipe = item.raw.includes('\\|') ? '\\|' : '|';
                    const prefix = item.isEmbed ? '!' : '';
                    const notePrefix = linkPart.substring(0, hashIdx);
                    const replacementInner = aliasPart !== null
                        ? `${notePrefix}#${candidate}${escapedPipe}${aliasPart}`
                        : `${notePrefix}#${candidate}`;
                    const replacement = `${prefix}[[${replacementInner}]]`;

                    const start = item.index + offsetDelta;
                    newLine = newLine.slice(0, start) + replacement + newLine.slice(start + item.length);
                    offsetDelta += replacement.length - item.length;

                    fileFixed++;
                    totalFixedLinks++;
                    modified = true;
                    console.log(`  [FIXED L${lineIdx + 1}] #${anchorTarget} -> #${candidate}`);
                } else {
                    totalBrokenLinks++;
                    fileBroken++;
                    brokenReport.push({
                        kbFile: kbRelPath,
                        line: lineIdx + 1,
                        note: notePart,
                        anchor: anchorTarget,
                        reason: 'Heading anchor not found in target note',
                        candidate
                    });
                }
            }
        }

        lines[lineIdx] = newLine;
    }

    if (fixMode && modified) {
        const outContent = lines.join(hasCRLF ? '\r\n' : '\n');
        fs.writeFileSync(kbFile, outContent, 'utf8');
        console.log(`  -> Auto-repaired and saved ${fileFixed} links in ${kbRelPath}.`);
    }

    console.log(`  -> Checked ${fileLinks} wikilink(s) (${fileBroken} broken, ${fileFixed} fixed).`);
}

console.log('\n========================================');
console.log('       WIKILINK VALIDATION REPORT       ');
console.log('========================================');
console.log(`Total Wikilinks Audited: ${totalLinksChecked}`);
console.log(`Total Valid Links:      ${totalLinksChecked - totalBrokenLinks}`);
console.log(`Total Broken Links:     ${totalBrokenLinks}`);
if (fixMode) {
    console.log(`Total Auto-Repaired:    ${totalFixedLinks}`);
}

if (totalBrokenLinks > 0) {
    console.log('\n[FAIL] Broken Wikilinks Found:');
    brokenReport.forEach((b, i) => {
        const linkDisplay = b.anchor ? `[[${b.note}#${b.anchor}]]` : `[[${b.note}]]`;
        let msg = `  ${i + 1}. [${b.kbFile}:${b.line}] -> ${linkDisplay} (${b.reason})`;
        if (b.candidate) {
            msg += `\n     💡 Candidate Match: "${b.candidate}"`;
        }
        console.log(msg);
    });
    if (!fixMode) {
        console.log('\n💡 Tip: Run `node .agents/skills/update-knowledge/scripts/validate_links.js --fix` to auto-repair candidate heading anchors.');
    }
    process.exit(1);
} else {
    console.log('\n[SUCCESS] All audited wikilinks and anchors resolve cleanly.');
    process.exit(0);
}
