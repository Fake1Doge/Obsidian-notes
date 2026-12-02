---
name: update-knowledge
description: Automatically summarizes newly added or updated notes into year-specific knowledge bases (knowledge_Y1.md or knowledge_Y2.md), linking directly to the original note location and updating the roadmap, concept matrix, and master glossary.
---

# Update Knowledge Base Skill

Synthesizes newly added or updated **Core Course** and **Field-Elective** notes into the year-specific master knowledge base (`knowledge_Y1.md` or `knowledge_Y2.md`) with deep Obsidian wikilinks to exact source headings.

---

## 1. Core Principles

1. **Curriculum Scope (Core & Field-Electives ONLY)**:
   - **Include**: Mandatory Computer Science / Software Engineering **Core Courses** and CS **Field-Electives** (`course_type: core` or `field-elective`).
   - **Exclude Free Modules**: External non-CS electives (`course_type: free module` / `free-module`, e.g., `AKW104 Accounting and Finance`) MUST NEVER be added to `knowledge_Y1.md`, `knowledge_Y2.md`, roadmaps, concept matrices, or glossaries.
   - *(Historical note: `knowledge_Y1.md` preserves a grandfathered `Part III: Non-Core Elective Exception` for `AKW103`; do not add new free modules.)*
2. **Year Routing**:
   - `Y1S1/`, `Y1S2/` $\to$ `knowledge_Y1.md`
   - `Y2S1/`, `Y2S2/` $\to$ `knowledge_Y2.md`
   - Never create a single monolithic `knowledge.md` at the vault root.
3. **High-Yield Synthesis & Deep Wikilinks**:
   - Summarize principles, architectures, complexities, formulas (LaTeX), and trade-offs concisely rather than copying raw lecture text.
   - Every topic, bullet, matrix cell, and glossary entry must link to an exact plain-text heading anchor:
     - `### <N>.<M> [[Path/To/Note#Exact Heading|Topic Title]]`
     - Inside Markdown tables, always escape the alias pipe (`\|`): `[[Path/To/Note#Exact Heading\|Display]]`.
4. **Preserve Established Architecture**:
   - **`knowledge_Y1.md`**: Part I (Y1S1 Core) $\to$ Part II (Y1S2 Core) $\to$ Part III (AKW103 Exception) $\to$ Part IV (Cross-Disciplinary Synthesis, Concept Matrix & Master Glossary).
   - **`knowledge_Y2.md`**: Part I / Infrastructure & Design Layers (Y2S1+ Core & Field-Electives) $\to$ Cross-Disciplinary Synthesis & Quantitative Matrix $\to$ Master Glossary.

---

## 2. Step-by-Step Workflow

### Step 1: Audit Course Classification & Extract Anchors
1. Read the added/updated note and check frontmatter `course_type` (or course code/faculty):
   - If `free-module` / `free module`: **HALT IMMEDIATELY**—do not edit `knowledge_Y*.md`.
2. Record exact course metadata, year/semester, new/updated heading anchors, formulas, and cross-course links.

### Step 2: Locate or Create Course Section
- Find the existing course heading (e.g., `## 1. ⚙️ [[Y2S1/CCA201 Operating Systems|CCA201: Operating Systems]]`) or create a new sequential `## <N>. <Emoji> [[<Path>|<Code>: <Name>]]` section, adding a 1-line scope, a Mermaid architecture diagram, and an entry in the top `> [!abstract] Overview & Navigation` callout.

### Step 3: Append Subtopic Summaries
```markdown
### <CourseNum>.<TopicNum> [[<CourseFilePath>#<ExactHeading>|<Topic Title>]]
- **<Core Concept>**: [[<CourseFilePath>#<ExactHeading>|<Concise rule, mechanism, or equation>]].
- **<Trade-off / Pattern>**: [[<CourseFilePath>#<ExactHeading>|<Comparison or design constraint>]].
```

### Step 4: Update Academic Roadmap & Concept Matrix
- Add new prerequisite or cross-course edges to the `Academic Roadmap` Mermaid diagram when relevant.
- Add cross-cutting theory-to-engineering mappings to the `Direct Conceptual Mappings` table (escaping `\|` in table wikilinks):
  ```markdown
  | **<Domain>** | [[<SourcePath>#<Heading>\|<Course (Concept)>]] | [[<DestPath>#<Heading>\|<Course (Concept)>]] | <Synthesis summary> |
  ```

### Step 5: Update the Master Glossary
- Insert new formal terms in alphabetical order:
  ```markdown
  - **<Term> (<Acronym>)**: [[<CourseFilePath>#<ExactHeading>|<One-sentence operational definition>]].
  ```

### Step 6: Validate Links & Mermaid Diagrams
Run **both** validators before concluding:
```bash
# 1. Verify all wikilinks & anchors (use --fix to auto-repair drifted heading numbers/titles)
node .agents/skills/update-knowledge/scripts/validate_links.js

# 2. Verify all Mermaid diagrams in the updated knowledge base
node .agents/skills/obsidian-markdown/scripts/lint_mermaid.js "knowledge_Y2.md"
```
(Replace `knowledge_Y2.md` with `knowledge_Y1.md` when updating Year 1.)
