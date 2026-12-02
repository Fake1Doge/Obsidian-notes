const fs = require('fs');
const path = require('path');

function cleanTitleText(rest) {
    if (!rest) return '';
    return rest.replace(/^[\:\-\.\s]+/, '').trim();
}

// Resolve vault root by walking upward for .agents or .git, falling back to process.cwd()
function findVaultRoot(startPath) {
    let dir = path.resolve(fs.statSync(startPath).isDirectory() ? startPath : path.dirname(startPath));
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

// Track fenced code blocks (supports variable-length ``` or ~~~ fences)
function updateFenceState(line, fenceState) {
    const trimmed = line.trim();
    const match = trimmed.match(/^(`{3,}|~{3,})/);
    if (!match) return fenceState;
    const marker = match[1];
    const ch = marker[0];
    const len = marker.length;

    if (!fenceState) {
        return { ch, len };
    }
    if (fenceState.ch === ch && len >= fenceState.len && trimmed === marker) {
        return null;
    }
    return fenceState;
}

// Check if a standalone integer looks like a calendar year (e.g., 2024, 2026) rather than a topic number
function isLikelyYear(numStr) {
    return /^\d{4}$/.test(numStr) && parseInt(numStr, 10) >= 1900 && parseInt(numStr, 10) <= 2100;
}

// Vault-wide wikilink synchronizer (code-fence aware, preserves CRLF/LF)
function syncVaultWikilinks(workspaceRoot, targetFilePath, headingRenames) {
    if (headingRenames.size === 0) return;

    const targetAbs = path.resolve(targetFilePath);
    const relWithExt = path.relative(workspaceRoot, targetAbs).replace(/\\/g, '/');
    const relNoExt = relWithExt.replace(/\.md$/, '');
    const baseWithExt = path.basename(targetAbs);
    const baseNoExt = path.basename(targetAbs, '.md');

    const targetNames = new Set([relWithExt, relNoExt, baseWithExt, baseNoExt]);
    const IGNORED_DIRS = new Set(['node_modules', 'scratch', 'extra', 'extras']);

    function getMdFiles(dir) {
        let results = [];
        if (!fs.existsSync(dir)) return results;
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
            if (entry.name.startsWith('.') || IGNORED_DIRS.has(entry.name.toLowerCase())) continue;
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                results = results.concat(getMdFiles(fullPath));
            } else if (entry.isFile() && entry.name.endsWith('.md')) {
                results.push(fullPath);
            }
        }
        return results;
    }

    const mdFiles = getMdFiles(workspaceRoot);
    let totalUpdatedLinks = 0;
    let filesModified = 0;

    for (const file of mdFiles) {
        const raw = fs.readFileSync(file, 'utf8');
        const hasCRLF = raw.includes('\r\n');
        const lines = raw.replace(/\r\n/g, '\n').split('\n');
        const isSelf = path.resolve(file) === targetAbs;
        let modified = false;
        let fenceState = null;

        const wikilinkPattern = /\[\[([^[\]]+)\]\]/g;

        for (let i = 0; i < lines.length; i++) {
            const nextFence = updateFenceState(lines[i], fenceState);
            if (nextFence !== fenceState) {
                fenceState = nextFence;
                continue;
            }
            if (fenceState) continue;

            lines[i] = lines[i].replace(wikilinkPattern, (match, inner) => {
                const parts = inner.split(/\\?\|/);
                const linkPart = parts[0].trim();
                const aliasPart = parts.length > 1 ? parts.slice(1).join('|').trim() : null;

                const hashIdx = linkPart.indexOf('#');
                if (hashIdx === -1) return match;

                const notePart = linkPart.substring(0, hashIdx).trim();
                const anchorPart = linkPart.substring(hashIdx + 1).replace(/\\+$/, '').trim();
                if (anchorPart.startsWith('^')) return match; // Block IDs are not heading anchors

                const isMatchingTarget = isSelf
                    ? (notePart === '' || targetNames.has(notePart))
                    : targetNames.has(notePart);

                if (isMatchingTarget && headingRenames.has(anchorPart)) {
                    const newAnchor = headingRenames.get(anchorPart);
                    totalUpdatedLinks++;
                    modified = true;
                    const escapedPipe = match.includes('\\|') ? '\\|' : '|';
                    const newInner = aliasPart !== null
                        ? `${linkPart.substring(0, hashIdx)}#${newAnchor}${escapedPipe}${aliasPart}`
                        : `${linkPart.substring(0, hashIdx)}#${newAnchor}`;
                    return `[[${newInner}]]`;
                }
                return match;
            });
        }

        if (modified) {
            fs.writeFileSync(file, lines.join(hasCRLF ? '\r\n' : '\n'), 'utf8');
            filesModified++;
            console.log(`  🔗 Synced updated heading links in: ${path.relative(workspaceRoot, file)}`);
        }
    }

    if (totalUpdatedLinks > 0) {
        console.log(`[Link Sync] Automatically updated ${totalUpdatedLinks} wikilink anchor(s) across ${filesModified} vault file(s).`);
    }
}

function rearrangeHeadings(filePath, options = {}) {
    if (!fs.existsSync(filePath)) {
        console.error(`File not found: ${filePath}`);
        process.exit(1);
    }

    let content = fs.readFileSync(filePath, 'utf8');
    const hasCRLF = content.includes('\r\n');
    content = content.replace(/\r\n/g, '\n');
    const lines = content.split('\n');

    const LECTURE_PREFIXES = new Set([
        'chapter', 'topic', 'week', 'lecture', 'module', 'unit', 'part', 'section'
    ]);
    const SPECIAL_PREFIXES = new Set([
        'lab', 'tutorial', 'assignment', 'appendix', 'project', 'step'
    ]);
    const VALID_PREFIXES = new Set([...LECTURE_PREFIXES, ...SPECIAL_PREFIXES]);

    const prefixNumberRegex = /^\s*([A-Za-z]+)\s+(\d+(?:\.\d+)*)([\:\-\.\s]+.*)?$/;
    const justNumberRegex = /^\s*(\d+(?:\.\d+)*)([\:\-\.\s]+.*)?$/;

    let fenceState = null;
    let inFrontMatter = lines.length > 0 && lines[0].trim() === '---';
    const matches = [];
    const lecturePrefixCounts = {};

    // First pass: scan numbered headings and count Level-1 lecture prefixes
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

        const headingMatch = line.match(/^(#+)\s+(.*)$/);
        if (!headingMatch) continue;

        const hashes = headingMatch[1];
        const level = hashes.length;
        const titlePart = headingMatch[2].trim();

        let parsed = null;
        const matchA = titlePart.match(prefixNumberRegex);
        if (matchA) {
            const prefix = matchA[1];
            const prefixLower = prefix.toLowerCase();
            if (VALID_PREFIXES.has(prefixLower)) {
                // At sublevels (>1), preserve special labels like "Step 1:" or "Part 1:" unless dotted (e.g., 1.1)
                if (level === 1 || (LECTURE_PREFIXES.has(prefixLower) && matchA[2].includes('.'))) {
                    parsed = {
                        hasPrefix: true,
                        prefix,
                        prefixLower,
                        numStr: matchA[2],
                        rest: matchA[3] || ''
                    };
                }
            }
        }

        if (!parsed) {
            const matchB = titlePart.match(justNumberRegex);
            if (matchB && !isLikelyYear(matchB[1])) {
                // Only renumber level 1 unprefixed headings or dotted/numbered subtopics (e.g., 1.1 or 1. Overview)
                if (level === 1 || matchB[1].includes('.') || /^[\:\-\.\)]/.test((matchB[2] || '').trim())) {
                    parsed = {
                        hasPrefix: false,
                        prefix: '',
                        prefixLower: '',
                        numStr: matchB[1],
                        rest: matchB[2] || ''
                    };
                }
            }
        }

        if (parsed) {
            if (level === 1 && (!parsed.hasPrefix || LECTURE_PREFIXES.has(parsed.prefixLower))) {
                const p = parsed.hasPrefix ? parsed.prefixLower : 'chapter';
                lecturePrefixCounts[p] = (lecturePrefixCounts[p] || 0) + 1;
            }
            matches.push({
                index: i,
                level,
                parsed,
                hashes,
                originalHeading: titlePart
            });
        }
    }

    let mostCommonLecturePrefix = 'Chapter';
    let maxCount = 0;
    for (const [prefix, count] of Object.entries(lecturePrefixCounts)) {
        if (count > maxCount) {
            maxCount = count;
            mostCommonLecturePrefix = prefix.charAt(0).toUpperCase() + prefix.slice(1);
        }
    }

    // Second pass: sequential hierarchical renumbering
    const currentNums = Array(10).fill(0);
    let lectureCounter = 0;
    const specialCounters = {};
    let mainTopicRenumberedCount = 0;
    let subtopicRenumberedCount = 0;
    const specialStats = {};
    const headingRenames = new Map();
    const seenHeadings = new Set();
    const duplicateWarnings = [];

    for (const item of matches) {
        const { index, level, parsed, hashes, originalHeading } = item;
        if (level >= currentNums.length) continue;

        let newHeadingTitle = '';

        if (level === 1) {
            let chosenPrefix = '';
            let assignedNumber = 0;

            if (!parsed.hasPrefix || LECTURE_PREFIXES.has(parsed.prefixLower)) {
                lectureCounter++;
                assignedNumber = lectureCounter;
                chosenPrefix = mostCommonLecturePrefix;
            } else if (SPECIAL_PREFIXES.has(parsed.prefixLower)) {
                const pLower = parsed.prefixLower;
                specialCounters[pLower] = (specialCounters[pLower] || 0) + 1;
                assignedNumber = specialCounters[pLower];
                chosenPrefix = parsed.prefix.charAt(0).toUpperCase() + parsed.prefix.slice(1).toLowerCase();
                specialStats[chosenPrefix] = (specialStats[chosenPrefix] || 0) + 1;
            }

            currentNums[1] = assignedNumber;
            for (let i = 2; i < currentNums.length; i++) currentNums[i] = 0;

            const cleanTitle = cleanTitleText(parsed.rest);
            newHeadingTitle = `${chosenPrefix} ${assignedNumber}${cleanTitle ? ': ' + cleanTitle : ''}`;
            lines[index] = `${hashes} ${newHeadingTitle}`;
            mainTopicRenumberedCount++;
        } else {
            currentNums[level]++;
            for (let i = level + 1; i < currentNums.length; i++) currentNums[i] = 0;
            for (let i = 1; i < level; i++) {
                if (currentNums[i] === 0) currentNums[i] = 1;
            }

            const cleanTitle = cleanTitleText(parsed.rest);
            const hierarchicalNumber = currentNums.slice(1, level + 1).join('.');
            newHeadingTitle = `${hierarchicalNumber}${cleanTitle ? ' ' + cleanTitle : ''}`;
            lines[index] = `${hashes} ${newHeadingTitle}`;
            subtopicRenumberedCount++;
        }

        if (seenHeadings.has(newHeadingTitle)) {
            duplicateWarnings.push(newHeadingTitle);
        }
        seenHeadings.add(newHeadingTitle);

        if (originalHeading !== newHeadingTitle) {
            headingRenames.set(originalHeading, newHeadingTitle);
        }
    }

    if (options.dryRun) {
        console.log(`[Dry Run] Would renumber ${headingRenames.size} headings in ${filePath}.`);
        for (const [oldH, newH] of headingRenames) {
            console.log(`   "${oldH}" -> "${newH}"`);
        }
        if (duplicateWarnings.length > 0) {
            console.warn(`[Warning] Duplicate heading anchors detected: ${duplicateWarnings.join(', ')}`);
        }
        return;
    }

    const joinChar = hasCRLF ? '\r\n' : '\n';
    fs.writeFileSync(filePath, lines.join(joinChar), 'utf8');

    let statsStr = `${lectureCounter} lecture topics (using prefix '${mostCommonLecturePrefix}')`;
    const specialParts = Object.entries(specialStats).map(([pref, cnt]) => `${cnt} ${pref}s`);
    if (specialParts.length > 0) {
        statsStr += ` and special sections: ${specialParts.join(', ')}`;
    }

    console.log(`Success: Renumbered ${mainTopicRenumberedCount} main topics (${statsStr}) and ${subtopicRenumberedCount} subtopics sequentially.`);

    if (duplicateWarnings.length > 0) {
        console.warn(`[Warning] Duplicate heading anchors detected (Obsidian/Quartz anchors may collide): ${duplicateWarnings.join(', ')}`);
    }

    if (!options.noSync && headingRenames.size > 0) {
        const workspaceRoot = findVaultRoot(filePath);
        syncVaultWikilinks(workspaceRoot, filePath, headingRenames);
    }
}

const rawArgs = process.argv.slice(2);
const options = {
    noSync: rawArgs.includes('--no-sync'),
    dryRun: rawArgs.includes('--dry-run')
};
const fileArgs = rawArgs.filter(a => !a.startsWith('--'));

if (fileArgs.length !== 1) {
    console.error('Usage: node rearrange.js <file-path> [--no-sync] [--dry-run]');
    process.exit(1);
}

rearrangeHeadings(path.resolve(fileArgs[0]), options);
