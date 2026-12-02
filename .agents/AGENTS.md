# Project Rules

## Git Management
- **Strict Prohibition on `git push` & Auto-Pushing**: Never execute `git push` or attempt automated remote synchronization. The **Obsidian Git** plugin handles periodic commits and pushes automatically.
- **Do Not Interfere with Obsidian Git**: Avoid manual `git add` or `git commit` during routine editing, as concurrent Git operations cause `.git/index.lock` errors on Windows.
- **Local Read-Only Inspection Only**: Only passive, read-only Git commands (`git status`, `git diff`) are permitted when checking working tree state.

## Knowledge Base Synchronization
- **Core Courses & Field-Electives Only**: When creating or updating a **Core Course** or **Field-Elective** note, invoke `update-knowledge` to sync high-yield summaries and exact heading wikilinks (`[[path/to/note#Heading|Label]]`) into `knowledge_Y1.md` (Year 1) or `knowledge_Y2.md` (Year 2).
- **Strict Prohibition on Free Modules**: External non-CS free modules (`course_type: free module` / `free-module`, e.g., `AKW104 Accounting and Finance`) MUST NEVER be added to `knowledge_Y1.md` or `knowledge_Y2.md`. They remain strictly standalone course notes.
- **Course Classification**: Classify via YAML frontmatter `course_type` (`core`, `field-elective`, or `free-module`) when present, or by curriculum faculty/code.

## Course Material Ingestion & "Extra" Folders Protocol
- **Strict Exclusion of "Extra" Folders**: Always ignore subdirectories named `Extra`, `Extras`, `extra`, or `extras` when discovering, queueing, or processing course materials.
- **Explicit User Opt-In Only**: Never process `Extra` folder materials into master notes or knowledge bases unless the user explicitly says *"Process the files in the extra folder"*.

## Obsidian, Mermaid & Verification Guardrails
- **Clean Plain-Text Headings**: Never embed LaTeX (`$...$`) or code backticks (`` `...` ``) inside Markdown headings (`#`, `##`, `###`) so heading anchors resolve reliably.
- **Mermaid Syntax Safety**: Double-quote edge/subgraph labels containing parentheses or punctuation (`-->|"Label (Details)"|`, `subgraph ID ["Title (Details)"]`); place `classDiagram` stereotypes inside `{ <<stereotype>> }`; avoid naming sequence participants `Actor` or using raw `;` in sequence messages.
- **Automated Verification Before Concluding**: After editing notes or knowledge bases, run:
  - `node .agents/skills/obsidian-markdown/scripts/lint_mermaid.js "<path-to-note>"` on every modified note with Mermaid diagrams (including `knowledge_Y1.md` / `knowledge_Y2.md`).
  - `node .agents/skills/update-knowledge/scripts/validate_links.js` whenever wikilinks or knowledge bases are updated.
