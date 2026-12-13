---
title: CKS221 Short Notes (Lectures 10-14)
course_code: CKS221
course_name: Software Architecture and Design
course_type: core
semester: Y2S1
tags:
  - software-architecture
  - software-design
  - quality-analysis
  - humanising-hci
  - software-metrics
  - design-notations
  - short-notes
  - exam-prep
  - y2s1
aliases:
  - CKS221 Short Notes Lectures 10-14
  - CKS221 Short Notes L10-L14
---

> [!note] Revision Cheat Sheet (Lectures 10–14: Topic 4 & Topic 5)
> High-yield exam & revision summary extracted from [[CKS221 Software Architecture and Design]]. Covers **Topic 4: Software Quality Analysis and Evaluation** (Lectures 10–12) and **Topic 5: Software Design Notations** (Lectures 13–14).

---

# Lecture 10: Software Quality Attributes, Models, and Evaluation Techniques

> [!abstract] Source Section
> Full notes & case studies: [[CKS221 Software Architecture and Design#Topic 4: Software Quality Analysis and Evaluation|Topic 4 Full Notes (Sections 4.1–4.5)]]

## 10.1 Quality Attributes vs. Quality Requirements

- **Quality Attribute (WHAT?):** A **measurable or testable property** indicating how well a system satisfies stakeholder needs (e.g., *Maintainability*, *Portability*, *Reliability*, *Usability*). Must be **objective** and specified in sufficient detail.
- **Quality Requirement (HOW?):** Specification of the **acceptable values** of a quality attribute that the system must satisfy.

> [!warning] Omission Hazard
> Leaving a quality attribute out of a requirements specification implies to developers that it is **unimportant**—even if omitted only due to lack of understanding.

## 10.2 Quality Models

| Quality Model | Core Organization / Characteristics |
| :--- | :--- |
| **McCall Quality Model** | **Product Revision**, **Product Operations**, **Product Transition**. |
| **Boehm Quality Model** | Shares common factors with McCall + additional hierarchical quality attributes. |
| **ISO/IEC 9126-1:2001** | Six canonical characteristics: **Functionality**, **Reliability**, **Usability**, **Efficiency**, **Maintainability**, **Portability**. |
| **Moore's Quality Model** | Classifies attributes into **3 categories** based on runtime observability and structural locus. |

### Moore's Three Categories (with X-Rent CRS Examples)

| Category | Attributes | X-Rent CRS Examples |
| :--- | :--- | :--- |
| **1. Observable during execution** | **Functionality, Performance, Reliability, Usability** | Concurrent user load (*Performance*); immediate payment charge on confirmation (*Reliability*); review booking before paying (*Usability*). |
| **2. Not observable during execution** | **Modifiability, Portability, Reusability, Testability** | Runs on Windows & Linux (*Portability*); reuse `Rental` class (*Reusability*); form data-entry tests (*Testability*). |
| **3. Intrinsic to architecture or design** | **Traceability, Consistency, Completeness** | Trace change in `Rental` across dependent classes (*Traceability*); left-aligned navigation menu on all pages (*Consistency*); every requirement modeled in UML (*Completeness*). |

## 10.3 Three Quality Evaluation Technique Categories

```mermaid
flowchart LR
    Tech["Quality Evaluation Techniques"]
    A["A: Software Design Reviews (Static, Manual)<br/>Inspection, Technical Review, Walkthrough, Informal, Management"]
    B["B: Static Analysis (Static, Automated)<br/>Compilers, Spell-checkers, Linters, SAST/SCA tools"]
    C["C: Simulation and Prototyping (Dynamic)<br/>Runtime behavior & UX validation"]
    Tech --> A
    Tech --> B
    Tech --> C
```

## 10.4 Technique A: Software Design Reviews (SDR)

Reviews apply at **any SDLC stage** to catch defects early when they are cheapest to fix.

| SDR Type | Formality | Primary Purpose | Structure & Leader |
| :--- | :---: | :--- | :--- |
| **Inspection** | **Highest** | Finding defects rigorously | Checklist-driven peer examination led by a **moderator**; limited scope per inspector; logs **metrics & defects**. |
| **Technical Review** | High | Discussing, deciding, finding defects, spec/regulatory conformity | Structured peer examination led by a **moderator** with documented outcomes. |
| **Walkthrough** | Medium | Learning, shared understanding, finding defects | Step-by-step presentation led by the **author** (Types: *Requirements, Design, Code, Test Plan*). |
| **Informal Review** | **Lowest** | Inexpensive feedback & learning | No formal process/guidelines (e.g., **XP peer review**). |
| **Management Review** | Formal | Progress, schedule, resource governance | Evaluates alignment against management plans. |

- **Two Inspection Artifact Classes:** **Document Inspection** (project plans, quality instructions, compliance) and **Code Inspection** (models, source files, test scenarios, comments, design compliance).
- **6-Stage Inspection Process:** `1. Planning` $\to$ `2. Overview Meeting` *(optional bypass)* $\to$ `3. Preparation` $\to$ `4. Inspection Meeting` *(+ Third Hour for open issues)* $\to$ `5. Rework` $\to$ `6. Follow-Up` *(verify fixes; loop to Rework or Planning if major defects remain)*.

## 10.5 Technique B: Static Analysis

- Inspects artifacts **without executing** the software (e.g., **Compiler**, **Spell-Checker**, **ESLint**, **SonarQube**, **Pylint**, **Checkmarx / Snyk Code**).
- **SCA Pipeline:** `Write Code` $\to$ `Intermediary Model (language-agnostic + rules)` $\to$ `Run Analyzers (AST, dataflow, structural, semantic, config)` $\to$ `Report Vulnerabilities`.
- **What Static Analysis CANNOT Find:** Runtime/dynamic behaviors—race conditions under multi-threaded load, actual latency/throughput bottlenecks, live network/hardware failures, environment-specific integration faults, subjective UX issues.
- **Best Practice Sequence:** Run **Static Analysis first** (removes mechanical syntax/style/pattern noise), then conduct **Design Review second** (human reviewers focus on architecture & business logic).

## 10.6 Technique C: Simulation and Prototyping (Dynamic)

| Dimension | Simulation | Prototyping |
| :--- | :--- | :--- |
| **Focus** | System behavior & performance under rules, timings, loads | User interaction & core UI/functional concepts |
| **When Used** | **Critical systems** (flight simulators, disaster training) | Non-critical business systems (e.g., X-Rent MIS) |
| **Fidelity & Cost** | Abstract or detailed behavioral model; costlier to build | Resembles final look & feel; faster and cheaper |

- **Prototype Evolution:** $\text{Sketch} \longrightarrow \text{Paper Prototype} \longrightarrow \text{Digital Mockup} \longrightarrow \text{Working Prototype}$ (tools: Figma, Adobe XD, InVision, Sketch, Proto.io).
- **Two Prototyping Approaches:**
  - **Evolutionary Prototyping:** Iteratively refined into the final production system (use when users **are sure** of what they want).
  - **Throw-Away Prototyping:** Discarded once requirements are clarified (use when users **are not sure** of what they want).
- **Pressman (2005) Prototyping Stages:** `1. Communication` $\to$ `2. Quick Plan & Design Model` *(SQA checks design)* $\to$ `3. Build Prototype` $\to$ `4. Deploy, Deliver, Feedback` *(iterate)*.

---

# Lecture 11: Humanising Interfaces in Design (HCI)

> [!abstract] Source Section
> Full notes & Malaysian industry examples: [[CKS221 Software Architecture and Design#4.6 Humanising Interfaces in Design (Social Cues, Culture, and Care)|Section 4.6 Full Notes]]

**Humanising** = designing interactions using **social cues**, **cultural signals**, and **care practices** (moving *from clicks to connection*) for **Trust & Safety**, **Clarity**, **Inclusion**, and **Retention**.

## 11.1 Pillar 1: Social Cues in User Interfaces

- **Theoretical Progression:**
  - **CASA (Computers as Social Actors)** *(Nass et al., 1994)*: Humans subconsciously apply social rules to computers and websites.
  - **MASA (Media as Social Actors)** *(Lombard & Xu, 2021)*: Extends social-actor responses to modern media via **voice, facial expressions, and gestures** (conversational AI, social robots).
- **Four Social Cue Categories:**
  1. **Anthropomorphic Design:** Human names/personas/expectations (e.g., **AirAsia "Ask Bo"**).
  2. **Conversational Language:** Plain local terms over jargon (e.g., **Maybank MAE**: *Tabung*, *Split Bill*, *Secure2u*).
  3. **Emotional Design:** Playfulness & warmth (e.g., **ZUS Coffee "ZUS Catch"** mini-game).
  4. **Empathy & Feedback:** Transparent live status, ETAs, human escalation (e.g., **GrabFood** live rider map + support).
- **Micro-Behaviours $\to$ Nielsen Heuristic Mapping:**
  - **Tone of voice in microcopy** $\to$ *Match between system and real world* (empathetic delivery alerts vs. intrusive popups).
  - **Timing, pacing & acknowledgement** $\to$ *Visibility of system status* (`Ordered → Paid → Shipped → Delivered` timestamps).
  - **Repair paths** $\to$ *User control and freedom* (helpful inline validation vs. dead-end `500` error pages).

## 11.2 Pillar 2: Culture in Interaction

- **Hall's Theory of Communication:**
  - **Low-Context (e.g., LinkedIn):** Direct, explicit instructions, step-by-step onboarding, minimal assumed knowledge.
  - **High-Context (e.g., Shopee Malaysia):** Contextual/implicit communication, familiar cultural symbols, seasonal campaigns (*Ramadan*).
- **Hofstede's 6 Cultural Dimensions:** *Power Distance*, *Individualism vs. Collectivism*, *Masculinity vs. Femininity*, *Uncertainty Avoidance (UAI)*, *Long vs. Short Term Orientation*, *Indulgence vs. Restraint*.
  - **High Power Distance Mitigation:** Anonymous Q&A (**Mentimeter**) and private chat/reactions/raise-hand (**Zoom**) reduce hierarchy intimidation.
  - **UAI Layout Spectrum:** **Minimalism** (Apple Store: spacious, fewer choices, progressive disclosure) vs. **Maximalism** (Taobao: dense offers, prominent ratings, social proof).
- **Rituals, Seasonality & Honorifics:** Seasonal campaigns (*12.12*, *Merdeka*, *Ramadan*), language toggles (`Bahasa`/`English`), and formal honorifics (`YM. Dato'/Dr./Tuan/Puan`).

## 11.3 Pillar 3: Care in Design (APS and Nielsen's 10 Heuristics)

| Care Pillar (APS) | Core Question | Mapped Nielsen Usability Heuristics |
| :--- | :--- | :--- |
| **Accessibility** | *Can everyone use it?* | Visibility of system status; Consistency and standards; Recognition rather than recall; Flexibility and efficiency of use; Aesthetic and minimalist design. |
| **Privacy** | *Can users control their information?* | Match between system and the real world; User control and freedom; Error prevention. |
| **Safety** | *Are users protected from harm?* | User control and freedom; Help users recognize, diagnose, and recover from errors; Help and documentation. |

---

# Lecture 12: Software Design Measures and Metrics

> [!abstract] Source Section
> Full worked examples & tables: [[CKS221 Software Architecture and Design#4.7 Software Design Measures and Metrics Foundations|Sections 4.7–4.10 Full Notes]]

*"You can't control what you can't measure."* — **Tom DeMarco**

## 12.1 Measurement Objectives and Metric Types

- **4 Objectives:** (1) Indicate product quality, (2) Assess producer productivity, (3) Form a baseline for estimation, (4) Assess new methods and tools.
- **3 Metric Types:**
  - **Product Metrics:** Measure the software artifact at any stage (size: LOC/FP; complexity: CC/OO).
  - **Process Metrics:** Measure the SDLC for **long-term process improvement** (dev time, tester productivity, defect removal efficiency).
  - **Project Metrics:** Measure an active project to **monitor and control** execution (completion time, man-hours, budget burn).
- **4 Metric Categories:** **Size-Related** *(focus)*, **Complexity** *(focus)*, **Halstead Metrics** (vocabulary, length, volume), **Quality Metrics** (defects, reliability, maintainability).

## 12.2 Size Metrics: Lines of Code (LOC)

| Variant | Counting Rule |
| :--- | :--- |
| **Size (Bytes)** | Physical file size on disk. |
| **Lines** | Every line in the source file (including blanks, comments, standalone braces). |
| **LOC (Physical LOC)** | Excludes **comments** (`/* */`, `//`) and **blank lines** (Pezzè & Young, 2008). |
| **eLOC (Effective LOC)** | Excludes comments, blank lines, and **standalone braces/parentheses** (`{`, `}`). |
| **LLOC (Logical LOC)** | Executable **logical statements** counted via separators (`;`, control statements). |

- **Exam Trap:** `for (i = 0; i < 100; i++) printf("hello"); /* comment */` $\to$ **1 physical LOC**, **2 LLOC** (`for` + `printf`), **1 comment**.
- **Limitation of LOC:** Exact LOC can **only** be measured *after* code is written—cannot estimate cost/effort at design time!

## 12.3 Size Metrics: Function Points (FP) — Allan Albrecht (1981)

Measures software size by **functionality** before coding begins (derived from **system documents** and **prototypes**). Managed/weighted by **experienced Software Managers or Project Leaders**.

### The 5 FP Components & Complexity Factors (Longstreet, 2008)

| Component | Description | Ranked By | Low / Avg / High Weights |
| :--- | :--- | :---: | :---: |
| **EI** (External Input) | Inputs creating/updating internal data | **FUR & DET** | `3 / 4 / 6` |
| **EO** (External Output) | Outputs/reports generated from system | **FUR & DET** | `4 / 5 / 7` |
| **EQ** (External Inquiry) | Interactive I/O retrieving data | **FUR & DET** | `3 / 4 / 6` |
| **ILF** (Internal Logical File) | Logical tables maintained inside System X | **RET & DET** | `7 / 10 / 15` |
| **EIF** (External Interface File) | Logical tables read from external System Y | **RET & DET** | `5 / 7 / 10` |

- **Factors:** **DET** (unique non-recursive user fields), **RET** (record subsets within ILF/EIF), **FUR** (total ILFs + EIFs referenced/updated by a transaction).
- **Rating Cutoffs:**
  - **EI/EO/EQ (FUR $\times$ DET):** DET `1–4`, `5–15`, `>15` vs. FUR `0–1`, `2`, `>=3`.
  - **ILF/EIF (RET $\times$ DET):** DET `1–19`, `20–50`, `>50` vs. RET `1`, `2–5`, `>5`.

### Function Point Formulas

$$\text{UFP} = \text{EI} + \text{EO} + \text{EQ} + \text{ILF} + \text{EIF}$$

$$\text{VAF} = 0.65 + \left[\frac{\sum_{i=1}^{14} C_i}{100}\right], \quad C_i \in \{0..5\} \implies \text{VAF} \in [0.65, 1.35]$$

$$\text{FP} = \text{UFP} \times \text{VAF}$$

- **X-Rent Quick Benchmark:** 16 fields (`DET=16`), 1 table (`FUR=1, RET=1`) $\to$ `EI=4, EO=5, EQ=4` (Average), `ILF=7, EIF=5` (Low) $\to$ $\text{UFP}=25$; with $\sum C_i = 40 \implies \text{VAF}=1.05 \implies \text{FP}=26.25$. At $8\text{ hr/day}$, $\text{Time} = \frac{8}{100}\times 26.25 = 2.1\text{ hr}$.
- **Industry Note:** **IFPUG** is the *de facto* industry standard; drag-and-drop IDEs reduce GUI effort and affect characteristic ratings.

## 12.4 Complexity Metrics: Cyclomatic Complexity (CC & ECC)

### McCabe's Cyclomatic Complexity (1976)

Quantifies **linearly independent paths** in a Control Flow Graph $G = (V, E)$ (also equals the **minimum number of test cases** for full path coverage):

$$V(G) = e - n + 2$$

*(where $e$ = edges, $n$ = nodes in a single connected component $p = 1$).*

### Extended Cyclomatic Complexity (ECC) — Glenford Myers (1977)

Accounts for **compound Boolean conditions** (`AND`, `OR`) inside predicates:

$$eV(G) = P_e + 1$$

*(where $P_e$ counts each atomic condition inside compound predicates; e.g., `if X and Y or Z` adds weight $3$, not $1$).*

### Complexity Benchmarks

| Pezzè & Young (2008) | Risk Evaluation | Testability & Effort |
| :--- | :--- | :--- |
| **$CC < 20$:** Low–moderate (simple) | **$1$–$10$:** Simple, low risk | **$1$–$10$:** High testability; low cost & effort |
| **$20 \le CC \le 50$:** High (complex) | **$11$–$20$:** Moderate risk | **$11$–$20$:** Medium testability; medium effort |
| **$CC > 50$:** Very high (hard to test) | **$21$–$50$:** High risk / **$51+$:** Untestable | **$21$–$40$:** Low testability / **$>40$:** Not testable |

## 12.5 Object-Oriented Complexity Metrics (Chidamber & Kemerer)

| Acronym | Metric Name | Meaning |
| :--- | :--- | :--- |
| **WMC** | Weighted Methods per Class | Sum of method complexities across classes / number of classes. |
| **DIT** | Depth of Inheritance Tree | Max inheritance path length from a class to root superclass. |
| **NOC** | Number of Children | Number of direct subclasses inheriting from a class. |
| **RFC** | Response for a Class | Number of methods that can execute in response to a message sent to the class. |
| **CBO** | Coupling Between Object Classes | Number of external classes coupled to a class. |
| **LCOM** | Lack of Cohesion in Methods | Number of method pairs sharing no accessed instance variables (low cohesion). |

---

# Lecture 13: Software Design Notations — Structural (Static) Views

> [!abstract] Source Section
> Full examples & Mermaid blueprints: [[CKS221 Software Architecture and Design#Topic 5: Software Design Notations|Topic 5 Static Views (Sections 5.1–5.6)]]

## 13.1 Models and Documentation Framing

- **Three Documentation Questions:** **What?** (content), **So what?** (notations), **Now what?** (how written for downstream work).
- **Model:** An abstract representation of an existing reality or a reality to be created (e.g., KL street map vs. public transit map), specified via graphical **modeling languages** and **textual descriptions** along a **formal-to-informal spectrum**.
- **Audience Scoping:** End users see **analysis-stage** diagrams only; detailed design diagrams target designers and programmers.
- **Static vs. Dynamic:** **Static (Structural) Views** show objects, attributes, operations, and static relationships (*no working flow*); **Dynamic (Behavioural) Views** show runtime working flows, collaborations, and state changes.

## 13.2 Class Diagrams and Object Diagrams (UML, OOP)

- **Class Anatomy:** Class Name $\mid$ Attributes (*what objects know*) $\mid$ Operations (*what objects can do*).
- **Visibility Modifiers:**
  - **`+` Public:** Visible to Same Class, Derived Classes, Any Other Class.
  - **`-` Private:** Visible to **Same Class only**.
  - **`#` Protected:** Visible to **Same Class** and **Derived Classes**.

### Five UML Class Relationships

| Relationship | Semantics & Lifecycle | UML Arrow |
| :--- | :--- | :--- |
| **Inheritance (Generalization)** | **"is-a"** specialization | Solid line + hollow triangle pointing to superclass (`<|--`) |
| **Simple Association** | Peer structural link | Solid line (`--`) |
| **Aggregation** | **"part-of"**; child **can exist independently** | Hollow diamond on whole (`o--`) |
| **Composition** | Strict **"part-of"**; child **destroyed with whole** | Filled black diamond on whole (`*--`) |
| **Dependency** | Changes in supplier (`Class2`) affect client (`Class1`) | Dashed line + open arrow (`..>`) |

- **Class vs. Object Diagrams:** Class diagrams define the general **design blueprint**; **Object diagrams** (`objectName : ClassName`, underlined) show a **concrete runtime snapshot** at a specific moment and act as **test cases** to verify class diagrams.

## 13.3 Component and Deployment Diagrams (UML, OOP, Design Stage)

- **Component Diagram:** Shows logical executable modules (compiled classes), **ports** (small rectangles on component edge), **provided/required interfaces**, and **`«manifest»`** dashed open-arrow links from artifacts (`CRSclient.jar`) to components (`CRS Client`).
- **Deployment Diagram:** Maps compiled **`«artifact»`** executables onto physical **Nodes** (3D cuboids like `:Client`, `:Server`, `DatabaseServer`).

## 13.4 CRC Cards (Non-UML, Structured & OO, Analysis & Design)

- **Format:** `15 cm x 8 cm` brainstorming index card with **Class** (*"what am I?"*), **Responsibilities** (*know / do / decide*), and **Collaborators** (*who I interact with*).
- **5-Step Workshop:** `1. Brainstorm classes` $\to$ `2. Filter classes` $\to$ `3. Define data` $\to$ `4. Assign classes to participants (role-play)` $\to$ `5. Run scenarios`. Feeds directly into **sequence diagrams**.

## 13.5 Entity-Relationship Diagrams — ERD (Non-UML, Structured, Analysis & Design)

- Models **persistent data** for **structured languages** (e.g., C); UML class diagrams play the equivalent role in OOP.
- **Entities** = rectangles labeled with **nouns** (`Customer`, `Car`, `Rental`); **Relationships** = labeled with **verbs** (`rents`).
- **Multiplicity Bounds:** e.g., `1..*` (at least 1, unlimited upper bound) or `1..5` (capped at 5).
- **4 Strategic Benefits of Static Views:** (1) Clarity in design, (2) Stakeholder/team communication, (3) Early detection of structural issues, (4) Modularization.

---

# Lecture 14: Software Design Notations — Behavioural (Dynamic) Views

> [!abstract] Source Section
> Full worked diagrams & Lemonade Stall DFD: [[CKS221 Software Architecture and Design#5.7 Activity Diagrams|Topic 5 Dynamic Views (Sections 5.7–5.13)]]

## 14.1 Dynamic UML Diagrams (OOP)

| Notation | Core Focus & Rules | Key Constructs & SDLC Stage |
| :--- | :--- | :--- |
| **Activity Diagram** | **Control flow** between activities; ideal for loops & conditionals; aids object calling in code | Initial/End nodes, activities, decisions, **Fork / Join** parallel bars (`A, D`) |
| **Collaboration (Communication) Diagram** | Object interactions emphasizing **structural links & navigability** | Numbered messages (`1.`, `2.1 [not found]`), iteration (`3.* [more cars]`) (`A, D`) |
| **Sequence Diagram** | **Time-ordered** messaging along vertical axis | **Lifeline**, **Activation bar**, guards (`[found]`), iteration (`*`); **Analysis** = Actor $\leftrightarrow$ System only; **Design** = all objects (`A, D`) |
| **State Transition / State-Chart Diagram** | **Control flow & state changes** in a state machine | States, transitions, events, activities; **omits** activities that do **not** change object state (`D` only) |

> [!tip] Activity vs. State-Chart Exam Distinction
> **Activity diagrams** include *all* related workflow activities; **State-Chart diagrams** *exclude* any activity that does not cause a state change in the object.

## 14.2 Data Flow Diagrams — DFD (Non-UML, Structured Languages e.g. C)

Models **inputs, outputs, processes, and data stores** (use **Sequence Diagrams** instead for OO systems).

- **Three Abstraction Levels:**
  1. **Context Diagram (`0.0`):** Whole system as 1 process + external agents.
  2. **DFD Level 0:** Major sub-processes (`1.0`, `2.0`, `3.0`, `4.0`) and primary flows.
  3. **DFD Level 1:** Decomposes Level 0 processes (`1.1`, `1.2`, ...) exposing internal **data stores**.

> [!warning] Fundamental DFD Rule (Never Break!)
> **Every data flow MUST begin or end at a Process** (data cannot transform on its own):
> - **Invalid:** `Entity -> Entity`, `Entity -> DataStore`, `DataStore -> Entity`, `DataStore -> DataStore`.
> - **Valid:** Always route through a `Process` (`Source -> Process -> Destination`).

## 14.3 Decision Tables (Non-UML, Structured & OO, Analysis & Design)

Represents complex **condition–action** combinations cleanly alongside activity and collaboration diagrams.
- **Layout:** **Conditions & Actions** in **rows**; **Rules ($1..n$)** in **columns**.
- **Symbols:** Conditions = **`Y`** / **`N`** (or `—` if don't-care); Actions = **`X`** (triggered) / **`-`** (inactive). Binary conditions yield $2^k$ combinations.

## 14.4 Master Classification Matrix (All 11 Notations)

| View | Notation | Paradigm | UML 2.0 | SDLC Stage |
| :--- | :--- | :---: | :---: | :---: |
| **Static** | Class and object diagrams | `O` | `Y` | `A, D` |
| **Static** | Component diagrams | `O` | `Y` | `D` |
| **Static** | Deployment diagrams | `O` | `Y` | `D` |
| **Static** | CRC Cards | `S, O` | `N` | `A, D` |
| **Static** | Entity-Relationship Diagrams (ERD) | `S` | `N` | `A, D` |
| **Dynamic** | Activity diagrams | `O` | `Y` | `A, D` |
| **Dynamic** | Collaboration diagrams | `O` | `Y` | `A, D` |
| **Dynamic** | Sequence diagrams | `O` | `Y` | `A, D` |
| **Dynamic** | State transition and state-chart diagrams | `O` | `Y` | `D` |
| **Dynamic** | Data flow diagrams (DFD) | `S` | `N` | `A, D` |
| **Dynamic** | Decision tables and diagrams | `S, O` | `N` | `A, D` |

*(Legend: `S` = Structured, `O` = Object-oriented; `Y` = Yes, `N` = No; `A` = Analysis, `D` = Design.)*
