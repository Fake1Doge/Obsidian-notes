---
name: lecture-to-obsidian
description: Converts a single raw lecture note (PDF, text, slides) into a detailed, high-fidelity Obsidian-flavored Markdown note, integrating it into the master note.
---

# Lecture to Obsidian Processor

Orchestrates the end-to-end conversion of raw course materials (PDF, PPTX, DOCX, text) into comprehensive Obsidian Markdown notes with **Zero Loss of Detail**, integrating them into course master notes and year knowledge bases.

> [!note] Related Skills (Avoid Duplication)
> - **Extraction & Splitting**: See `pdf-extractor` for `--analyze`, `--mode`, and `--pages` options.
> - **Authoring & Mermaid**: See `obsidian-markdown` for Obsidian/Quartz syntax, plain-text headings, frontmatter, and `lint_mermaid.js`.
> - **Renumbering & Link Sync**: See `rearrange-topics` for `rearrange.js`.
> - **Knowledge Sync**: See `update-knowledge` for `knowledge_Y1.md` / `knowledge_Y2.md` synthesis and `validate_links.js`.

---

## 4-Phase Pipeline Overview

| Phase | Objective | Primary Tool / Skill |
|---|---|---|
| **1. Ingest & Audit** | Audit slide count & visual slides; extract slide-by-slide verbatim text | `pdf-extractor` (`extract_document.js`, `split_pdf.js`) |
| **2. Author & Enrich** | Inspect flagged visual slides; author full code, LaTeX, Mermaid, callouts | `read_file` + `obsidian-markdown` |
| **3. Merge & Align** | Append chapter to master note, renumber sequentially, sync vault links | `rearrange-topics` (`rearrange.js`) |
| **4. Sync & Validate** | Update `knowledge_Y1.md` / `knowledge_Y2.md` (unless free module), validate links & Mermaid | `update-knowledge` + `validate_links.js` + `lint_mermaid.js` |

---

## Core Mandates

1. **Zero Loss of Detail & Slide Coverage Audit**:
   - Account for every slide/page from $1$ to $N$ using `### 📄 Slide X` boundaries.
   - Preserve every concept, definition, formula, edge case, and complete compilable code block (never abbreviate with `// ...`).
2. **Respect Project Rules**:
   - Strictly ignore `Extra` / `Extras` folders unless explicitly requested.
   - Never add YAML frontmatter inside appended chapters of a master note (frontmatter belongs only at line 1 of the file, with `course_type: core | field-elective | free-module`).
   - Keep headings in plain text (no `$...$` or `` `...` `` inside `#` headings).

---

## Step-by-Step Pipeline

### Phase 1: Ingestion & Document Audit
1. **Pre-Flight Analysis**:
   ```bash
   node .agents/skills/pdf-extractor/scripts/extract_document.js "<path-to-file>" --analyze
   ```
2. **Extract Verbatim Slide Transcript** (send intermediate files to your session scratch directory so the vault stays clean):
   ```bash
   node .agents/skills/pdf-extractor/scripts/extract_document.js "<path-to-file>" -o "<scratch-dir>/<file_stem>_extracted.md"
   ```
3. **Chunk Large Decks (>45 pages)** if needed to prevent context saturation:
   ```bash
   node .agents/skills/pdf-extractor/scripts/split_pdf.js "<path-to-pdf>" --chunk 20 -o "<scratch-dir>"
   ```

### Phase 2: Multimodal Visual Inspection & Authoring
1. **Extract Only Flagged Visual/Hybrid Slides for `read_file`**:
   - If the audit flags visual or hybrid slides (e.g., slides `4,9,15`), extract *only those pages* into a compact PDF instead of loading the entire deck:
     ```bash
     node .agents/skills/pdf-extractor/scripts/split_pdf.js "<path-to-pdf>" --pages 4,9,15 -o "<scratch-dir>"
     ```
   - Inspect the extracted visual PDF with `read_file` and transcribe diagrams, memory layouts, ERDs, and state machines into valid Mermaid diagrams (`obsidian-markdown`).
2. **Author High-Fidelity Content**:
   - Complete language-tagged code blocks (`cpp`, `sql`, `python`, `java`).
   - Rigorous LaTeX (`$...$` / `$$...$$`) for all equations, sets, and complexities.
   - Expand terse bullet-only slides with `> [!tip] Extra Notes: [Topic]` callouts explaining mechanics and trade-offs.

### Phase 3: Merge & Heading Alignment
1. Append the chapter to the course master note (e.g., `Y2S1/<CourseCode> <CourseName>.md`) using `# Chapter X: [Title]` or `# Topic X: [Title]` (or `# Lab X: [Title]`), `## X.Y [Subtitle]`, and `### X.Y.Z [Topic]`.
2. Run sequential renumbering and two-way link sync:
   ```bash
   node .agents/skills/rearrange-topics/scripts/rearrange.js "<path-to-master-note>"
   ```

### Phase 4: Knowledge Sync & Automated Validation
1. **Curriculum Gate**:
   - If `course_type: free-module` (external non-CS elective), **skip** knowledge base updates.
   - If **Core** or **Field-Elective**, invoke `update-knowledge` to update `knowledge_Y1.md` or `knowledge_Y2.md`.
2. **Run Both Validators** on all modified notes (master note **and** updated knowledge base):
   ```bash
   node .agents/skills/update-knowledge/scripts/validate_links.js
   node .agents/skills/obsidian-markdown/scripts/lint_mermaid.js "<path-to-master-note>"
   node .agents/skills/obsidian-markdown/scripts/lint_mermaid.js "knowledge_Y2.md"
   ```
3. **Cleanup**: Remove temporary extracted files created in scratch/temp when finished (or report temp file paths to the user if cleanup requires confirmation).

---

## Multi-Lecture Sequential Queue Protocol

When processing multiple files in a course folder:
1. **Inventory**: Order files chronologically/numerically, excluding `Extra/` and `Extras/`.
2. **Isolate Authoring Per Lecture**: Run Phases 1–3 **one lecture at a time** (never draft multiple decks in one turn) so zero slide detail is lost.
3. **Batch Knowledge Sync & Validation**: When processing $\ge 3$ lectures in a batch, you may complete Phases 1–3 for a cohesive group (or all lectures) first, then run Phase 4 (`update-knowledge`, `validate_links.js`, `lint_mermaid.js`) **once at the end of the batch** (and after the master note is finalized) to avoid redundant edits to `knowledge_Y*.md`.
