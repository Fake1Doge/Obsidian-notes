---
name: pdf-extractor
description: Extracts structured Markdown notes from documents (PDF, PPTX, DOCX) and splits large PDFs or specific visual pages automatically. Use when processing course materials, converting lecture slides, or chunking oversized PDFs.
---

# Document & PDF Extractor

Automated CLI tools for extracting slide-by-slide Markdown from course materials (PDF, PPTX, DOCX, etc.) and isolating oversized or visual-heavy PDF pages.

---

## Workflows

### 1. Pre-Flight Inspection (First Step)
Ensure the target file is in the course root (never inside `Extra/` or `Extras/` unless explicitly instructed):
```bash
node .agents/skills/pdf-extractor/scripts/extract_document.js "<path-to-file>" --analyze
```
- Audits page/slide count, text coverage, **embedded raster images**, vector drawings, and diagram keywords.
- Lists exact slide numbers requiring multimodal visual inspection and recommends chunking if $> 45$ pages.

### 2. Document Extraction
```bash
node .agents/skills/pdf-extractor/scripts/extract_document.js "<path-to-file>" [options]
```
**Options**:
- `--mode auto` *(Default)*: Slide-by-slide verbatim `pdf2json` layout with `### 📄 Slide X` delimiters and visual/hybrid flags; automatically falls back to `@firecrawl/anydoc` only if `pdf2json` yields sparse text (avoiding duplicate content bloat).
- `--mode text`: Force `pdf2json` slide-by-slide extraction only.
- `--mode anydoc`: Force `@firecrawl/anydoc` conversion (used automatically for `.docx`, `.pptx`, `.xlsx`, etc.).
- `-o, --out <output.md>`: Output Markdown path (recommended: `<scratch-dir>/<stem>_extracted.md`). If omitted, writes to `os.tmpdir()`.

### 3. Splitting Large PDFs or Isolating Visual Slides
```bash
# Split into 20-page chunks (for PDFs > 45 pages):
node .agents/skills/pdf-extractor/scripts/split_pdf.js "<path-to-pdf>" --chunk 20 -o "<scratch-dir>"

# Extract a contiguous page range (e.g., pages 21 to 40):
node .agents/skills/pdf-extractor/scripts/split_pdf.js "<path-to-pdf>" 21 40 -o "<scratch-dir>"

# Extract specific flagged visual/hybrid pages into one compact PDF for read_file:
node .agents/skills/pdf-extractor/scripts/split_pdf.js "<path-to-pdf>" --pages 4,9,15,22 -o "<scratch-dir>"
```

### 4. Handling Flagged Slides
- `> [!warning] Visual / Low-Text Slide`: Page has `< 40` chars of text (scanned/diagram-only).
- `> [!note] Hybrid Visual Slide`: Page contains text alongside embedded raster images (`/Image` XObjects), vector drawings, or diagram keywords.
- Extract the flagged slide numbers with `split_pdf.js --pages ...` and inspect via `read_file` to transcribe diagrams into Mermaid or formulas into LaTeX.

---

## Included Scripts
- `extract_document.js`: Pre-flight analyzer (`--analyze`), slide-delimited PDF extractor (`pdf2json` + `pdf-lib` image/page inspection), and Office document extractor (`@firecrawl/anydoc`).
- `split_pdf.js`: Uses `pdf-lib` to chunk PDFs (`--chunk N`), extract page ranges (`start end`), or extract sparse page lists (`--pages 1,4,9`).
- `package.json`: Dependencies (`@firecrawl/anydoc`, `pdf-lib`, `pdf2json`).
