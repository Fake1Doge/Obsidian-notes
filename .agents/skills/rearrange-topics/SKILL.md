---
name: rearrange-topics
description: Rearranges and renumbers headings like 'Chapter X' or 'Topic Y' sequentially in a markdown file, auto-detecting the most common prefix. Use to maintain clean, sequential, and consistent headers.
---

# Rearrange Topics Skill

Sequentially renumbers chapter/topic and special-section headings in a course master note, aligns hierarchical subtopics (`## X.Y`, `### X.Y.Z`), and automatically propagates updated heading anchors to all incoming wikilinks across the vault.

---

## Usage

```bash
# Renumber headings and sync incoming vault wikilinks:
node .agents/skills/rearrange-topics/scripts/rearrange.js "<path-to-markdown-file>"

# Preview changes without writing files:
node .agents/skills/rearrange-topics/scripts/rearrange.js "<path-to-markdown-file>" --dry-run

# Renumber without scanning/updating other vault notes:
node .agents/skills/rearrange-topics/scripts/rearrange.js "<path-to-markdown-file>" --no-sync
```

---

## Prefix & Hierarchy Rules

1. **Lecture Topic Prefixes** *(normalized to the most common prefix in the file, defaulting to `Chapter`)*:
   - `Chapter`, `Topic`, `Week`, `Lecture`, `Part`, `Section`, `Module`, `Unit`
2. **Special Section Prefixes** *(kept distinct and numbered in independent sequences)*:
   - `Lab`, `Tutorial`, `Assignment`, `Appendix`, `Project`, `Step`
3. **Subtopic Alignment**:
   - Any level $> 1$ numbered subheading (e.g., `## 1.5 Title`, `### 2.1.3 Sub`) aligns to its parent Level 1 heading's assigned number.
   - Non-prefix headings like `### 2026 Overview` (4-digit years) or prose headings without numbers are left untouched.
4. **Two-Way Vault Link Sync**:
   - Automatically detects the vault root (nearest parent containing `.agents` or `.git`) and updates incoming `[[Note#Old Heading]]` links across vault Markdown files (skipping fenced code blocks and `Extra/`/`scratch/` directories).
   - Warns if independent sequences (e.g., `# Chapter 1` and `# Lab 1`) produce duplicate subheading anchors (such as two identical `## 1.1 Overview` headings) that would collide in Obsidian/Quartz.
