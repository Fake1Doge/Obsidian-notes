---
title: CKS221 Objective Test Prep (Lectures 10-14)
course_code: CKS221
course_name: Software Architecture and Design
course_type: core
semester: Y2S1
tags:
  - software-architecture
  - software-design
  - objective-test
  - mcq-prep
  - exam-prep
  - y2s1
aliases:
  - CKS221 Objective Test Notes (L10-L14)
  - CKS221 MCQ Prep L10-L14
---

> [!note] Objective Test (MCQ / True-False) Mastery Guide — Lectures 10–14
> Built specifically for **objective questions** (MCQs, True/False, matching, symbol identification, and quick calculations).
> Full master note: [[CKS221 Software Architecture and Design]]

---

# Part 1: High-Yield Memory Shortcuts and Exception Rules

Objective tests heavily target **exceptions, exact memberships, and boundary rules**. Memorize these shortcuts first!

## 1.1 The 11 Design Notations Shortcut (Lecture 13 and 14 Goldmine)

Instead of memorizing 44 cells in the Slide 40 table, memorize these **four tiny exception lists**:

| Exam Question Pattern | Exact Answer (Memorize the Short List!) | Everything Else |
| :--- | :--- | :--- |
| **NOT UML 2.0 (`N`)** | Only **4**: **CRC Cards**, **ERD**, **DFD**, **Decision Tables** | All other **7** are UML 2.0 (`Y`) |
| **Structured ONLY (`S`)** | Only **2**: **ERD** (Static) and **DFD** (Dynamic) | — |
| **Both Structured and OO (`S, O`)** | Only **2**: **CRC Cards** (Static) and **Decision Tables** (Dynamic) | All other **7** are OO only (`O`) |
| **Design Stage ONLY (`D`)** | Only **3**: **Component**, **Deployment**, **State Transition / State-Chart** | All other **8** are Analysis & Design (`A, D`) |
| **Static (Structural) Views** | **5**: Class & Object, Component, Deployment, CRC Cards, ERD | **6** Dynamic: Activity, Collaboration, Sequence, State-Chart, DFD, Decision Tables |

> [!tip] Instant Pattern Check
> Notice the exact symmetry: **All 7 UML 2.0 notations are OO-only (`O`)**, and **all 4 Non-UML notations** are either Structured-only (`ERD`, `DFD`) or Both (`CRC Cards`, `Decision Tables`)!

## 1.2 Moore's 3 Quality Attribute Categories (Lecture 10)

| Category | Exact Attributes to Memorize | Memory Hook |
| :--- | :--- | :--- |
| **1. Observable during execution** | **Functionality, Performance, Reliability, Usability** | **F-P-R-U** — you can *see/feel* it while running the app |
| **2. Not observable during execution** | **Modifiability, Portability, Reusability, Testability** | **M-P-R-T** — all end in **-ility**, judged in code/maintenance |
| **3. Intrinsic to architecture or design** | **Traceability, Consistency, Completeness** | **T-C-C** — built into the design blueprint itself |

> [!warning] Classic MCQ Trap: ISO/IEC 9126-1:2001 vs. Moore's Model
> - **ISO/IEC 9126-1:2001** has **6** characteristics: **Functionality, Reliability, Usability, Efficiency, Maintainability, Portability** (*F-R-U-E-M-P*).
> - **McCall** groups by **3 uses**: **Product Revision**, **Product Operations**, **Product Transition**.

## 1.3 Authors, Years, and Standards Attribution Table

| Name / Standard | What They Are Famous For (Objective Trigger) | Lecture |
| :--- | :--- | :---: |
| **McCall** | Quality model: Product Revision, Operations, Transition | L10 |
| **Boehm** | Quality model sharing factors with McCall + extra hierarchical attributes | L10 |
| **ISO/IEC 9126-1:2001** | 6 quality characteristics (Functionality, Reliability, Usability, Efficiency, Maintainability, Portability) | L10 |
| **Moore (2006)** | 3 categories of quality attributes; noted ISO/IEC does not endorse one proprietary FP variant | L10, L12 |
| **Pressman (2005)** | 4-stage Prototyping Model (*Communication $\to$ Quick Plan & Design $\to$ Build $\to$ Deploy/Feedback*) | L10 |
| **Nass et al. (1994) / Nass & Moon (2000)** | **CASA** — Computers as Social Actors | L11 |
| **Lombard & Xu (2021) / Xu (2018)** | **MASA** — Media as Social Actors (*voice, facial expressions, gestures*) | L11 |
| **Hall** | **High-Context** vs. **Low-Context** communication theory | L11 |
| **Hofstede** | **6 Cultural Dimensions** (Power Distance, UAI, Individualism, etc.) | L11 |
| **Jakob Nielsen** | **10 Usability Heuristics** mapped to Care (**APS**: Accessibility, Privacy, Safety) | L11 |
| **Tom DeMarco** | Quote: *"You can't control what you can't measure."* | L12 |
| **Pezzè & Young (2008)** | Physical LOC excludes comments & blanks; CC scale (`<20`, `20–50`, `>50`); 6 OO complexity metrics | L12 |
| **Allan Albrecht (1981)** | Proposed **Function Points (FP)** at IBM | L12 |
| **Longstreet (2008)** | FP complexity factors (`RET`, `DET`, `FUR`) & **14 general system characteristics** (VAF) | L12 |
| **IFPUG** | International Function Point Users' Group — *de facto* industry standard for FP | L12 |
| **Thomas McCabe (1976)** | **Cyclomatic Complexity (CC)**: $V(G) = e - n + 2$ | L12 |
| **Glenford Myers (1977)** | **Extended Cyclomatic Complexity (ECC)**: $eV(G) = P_e + 1$ | L12 |
| **Zenebe & Miao (2001)** | Adapted 5-step **CRC Card** modeling workshop | L13 |

---

# Part 2: Confusion Pairs and MCQ Trap-Busters (Lecture by Lecture)

## 2.1 Lecture 10 Trap-Busters (Quality Evaluation)

| Confusable Pair | Exact Distinction for MCQs |
| :--- | :--- |
| **Quality Attribute** vs. **Quality Requirement** | Attribute = **WHAT?** (measurable/testable property). Requirement = **HOW?** (acceptable target values). |
| **Inspection** vs. **Walkthrough** | **Inspection** = **highest formality**, led by **moderator**, checklist-driven, logs metrics/defects. **Walkthrough** = led by **author**, step-by-step for learning/common understanding + finding defects. |
| **Technical Review** vs. **Informal Review** | **Technical Review** = moderator-led peer review for decisions & spec/regulatory conformity. **Informal Review** = **lowest formality**, no strict process (e.g., **XP peer review**). |
| **Document Inspection** vs. **Code Inspection** | **Document** = project plans, quality instructions, compliance. **Code** = models, source files, test scenarios, comments, design compliance. |
| **Static Analysis** vs. **Design Review** | Static analysis is **automated & non-executable** (compilers, ESLint, SonarQube, Pylint, Checkmarx/Snyk). **Run Static Analysis FIRST**, then Design Review second. |
| **What Static Analysis CANNOT catch** | **Runtime/dynamic bugs**: race conditions under load, actual latency/throughput bottlenecks, live hardware/network faults, subjective UX flaws. |
| **Simulation** vs. **Prototyping** | **Simulation** = critical systems (flight/disaster), models rules/timings/performance, costlier. **Prototyping** = non-critical apps (X-Rent), focuses on UI/user interaction, cheaper/faster. |
| **Evolutionary** vs. **Throw-Away Prototyping** | **Evolutionary** = refined into final system when users **ARE sure** of what they want. **Throw-Away** = discarded after clarifying requirements when users **are NOT sure**. |
| **E-Commerce Checkout Case Study** | Slide 21 self-check answer: **Test plan walkthrough**. |

## 2.2 Lecture 11 Trap-Busters (Humanising HCI)

### Rapid-Fire Keyword to Concept Mapping

| If the MCQ Mentions... | Pick This Concept / Pillar |
| :--- | :--- |
| **AirAsia "Ask Bo"** (2023, replaced AVA) | **Anthropomorphic Design** (Social Cue #1) |
| **Maybank MAE** (*Tabung, Split Bill, Secure2u*) | **Conversational Language** (Social Cue #2) |
| **ZUS Coffee "ZUS Catch"** (playful mini-game) | **Emotional Design** (Social Cue #3) |
| **GrabFood** (live map, ETA, rider/support escalation) | **Empathy and Feedback** (Social Cue #4) |
| **Tone of voice in microcopy** (Grab / Shopee vs. TikTok Shop popup) | Nielsen: **Match between system and the real world** |
| **Timing, pacing & acknowledgement** (SPX Express timestamps) | Nielsen: **Visibility of system status** |
| **Repair paths** (inline password/email fix vs. Google `500` page) | Nielsen: **User control and freedom** |
| **LinkedIn** (explicit, direct onboarding) | **Low-Context Design** (Hall) |
| **Shopee Malaysia** (implicit, cultural cues, Ramadan promos) | **High-Context Design** (Hall) |
| **Mentimeter** (anonymous Q&A) / **Zoom** (private chat, reactions) | Mitigating **High Power Distance** (Hofstede) |
| **Apple Store** (spacious, progressive disclosure) vs. **Taobao** (dense offers/ratings) | **Minimalism vs. Maximalism** (**Uncertainty Avoidance / UAI**, Hofstede) |
| **12.12, Merdeka, Ramadan** / `Bahasa`-`English` / `YM. Dato'/Dr./Tuan/Puan` | **Rituals & Seasonality** / **Language & Honorifics** |
| **Accessibility** (*Can everyone use it?*) | Visibility of status; Consistency & standards; Recognition rather than recall; Flexibility & efficiency; Aesthetic & minimalist design |
| **Privacy** (*Can users control their information?*) | Match with real world; **User control and freedom**; Error prevention |
| **Safety** (*Are users protected from harm?*) | **User control and freedom**; Recognize/diagnose/recover from errors; Help & documentation |

> [!warning] Overlap Alert!
> **User control and freedom** is the ONLY Nielsen heuristic mapped to **both Privacy AND Safety** in the Lecture 11 APS table!

## 2.3 Lecture 12 Trap-Busters (Metrics and Calculations)

### Metric Classifications

| Term | Exact Target & Purpose |
| :--- | :--- |
| **Product Metrics** | Software artifact at **any stage** (LOC, FP, CC, OO metrics) |
| **Process Metrics** | SDLC for **long-term process improvement** (overall dev time, tester productivity, defect removal efficiency) |
| **Project Metrics** | Active project to **monitor and control** execution (completion time, man-hours, budget) |
| **4 Categories** | **Size-Related**, **Complexity**, **Halstead** (vocabulary, length, volume), **Quality** (defects, reliability, maintainability) |

### LOC Variants (Must Know Differences!)

- **Lines:** Everything (including blanks, comments, standalone braces).
- **Physical LOC:** Excludes **comments** and **blank lines** (still counts standalone `{` and `}`).
- **eLOC (Effective LOC):** Excludes comments, blank lines, **and** standalone braces/parentheses.
- **LLOC (Logical LOC):** Executable logical statements separated by `;` or control statements.
- **Classic 1-Line Example:** `for (i = 0; i < 100; i++) printf("hello"); /* comment */` $\implies$ **1 Physical LOC**, **2 LLOC**, **1 Comment**.
- **Biggest Limitation of LOC:** Exact LOC is only known **after coding is complete** (cannot estimate early at design stage $\to$ use **FP** instead).

### Function Points (FP) Exact Lookup Rules

1. **Who calculates FP and determines weights?** **Experienced Software Managers or Project Leaders** (weights vary across projects).
2. **Factor Pairing Rule (VERY testable!):**
   - **EI, EO, EQ** $\longrightarrow$ ranked using **FUR** and **DET**.
   - **ILF, EIF** $\longrightarrow$ ranked using **RET** and **DET**.
3. **Definitions:**
   - **DET** = unique, non-recursive user-recognisable field (e.g., form text fields).
   - **RET** = user-recognisable data subset within an ILF or EIF (e.g., master/query tables).
   - **FUR** = combined count of ILFs + EIFs updated or referenced by a transaction.
4. **Weight Table & Cutoffs:**

| Component | Low | Average | High | Cutoff Rule |
| :--- | :---: | :---: | :---: | :--- |
| **EI** (External Input) | `3` | `4` | `6` | FUR `0–1`, `2`, `>=3` vs. DET `1–4`, `5–15`, `>15` |
| **EO** (External Output) | `4` | `5` | `7` | Same FUR $\times$ DET grid |
| **EQ** (External Inquiry) | `3` | `4` | `6` | Same FUR $\times$ DET grid |
| **ILF** (Internal Logical File) | `7` | `10` | `15` | RET `1`, `2–5`, `>5` vs. DET `1–19`, `20–50`, `>50` |
| **EIF** (External Interface File) | `5` | `7` | `10` | Same RET $\times$ DET grid |

5. **VAF Bounds:** Since there are **14** general system characteristics rated `0` to `5`:
   - Minimum $\sum C_i = 0 \implies \text{VAF}_{\min} = 0.65$
   - Maximum $\sum C_i = 70 \implies \text{VAF}_{\max} = 0.65 + 0.70 = 1.35$
6. **Table Splitting Rule:** If weights for `EI`, `EO`, and `EQ` differ, **split the values into separate tables**.

### Cyclomatic Complexity (CC), ECC, and OO Metrics

- **McCabe CC:** $V(G) = e - n + 2$ (for 1 connected component) = **number of linearly independent paths** = **minimum test cases for full path coverage**.
- **Myers ECC:** $eV(G) = P_e + 1$ (splits compound Boolean `AND`/`OR` into atomic predicates).
  - *Quick Check:* `if (A && B || C)` has weight **$3$**, so $eV(G)$ increases by $3$ (whereas simple CC treats the node as 1 decision).
- **CC Rating Thresholds:**
  - **Pezzè & Young (2008):** `< 20` (Low–moderate), `20–50` (High), `> 50` (Very high).
  - **Risk Table:** `1–10` (Simple/low risk), `11–20` (Moderate risk), `21–50` (High risk), `51+` (Untestable/very high risk).
  - **Testability Table:** `1–10` (High), `11–20` (Medium), `21–40` (Low), `> 40` (Not testable).
- **6 OO Complexity Metrics (Quick Decode):**
  - **WMC** = Weighted **Methods** per Class *(average method complexity per class)*.
  - **DIT** = **Depth** of Inheritance Tree *(max path to root)*.
  - **NOC** = Number of **Children** *(direct subclasses only)*.
  - **RFC** = **Response** for a Class *(methods potentially executed in response to a message)*.
  - **CBO** = **Coupling** Between Object Classes *(external classes coupled to this class)*.
  - **LCOM** = **Lack of Cohesion** in Methods *(method pairs with disjoint accessed instance variables)*.

## 2.4 Lecture 13 and 14 Trap-Busters (Design Notations)

### UML Class Visibility and Relationship Arrow Cheat Sheet

| Symbol | Meaning | Same Class | Derived Class | Any Other Class |
| :---: | :--- | :---: | :---: | :---: |
| **`+`** | **Public** | Yes | Yes | Yes |
| **`-`** | **Private** | Yes | No | No |
| **`#`** | **Protected** | Yes | Yes | No |

| Arrow Shape | Relationship | Key Lifecycle Rule |
| :--- | :--- | :--- |
| Solid line + **hollow triangle** | **Inheritance (Generalization)** | **"is-a"** relationship |
| Plain **solid line** | **Simple Association** | Peer structural link |
| Solid line + **hollow diamond** | **Aggregation** | **"part-of"**; part **CAN exist independently** (`Rental o-- Car`) |
| Solid line + **filled black diamond** | **Composition** | Strict **"part-of"**; part **CANNOT exist independently** (dies with whole: `Car *-- Component`) |
| **Dashed line + open arrow** | **Dependency** | One-way impact: change in supplier (`Class2`) affects client (`Class1`) |

### Crucial Notation Rules Frequently Tested in MCQs

1. **Three Documentation Questions (Lecture 13, Slide 4):** **What?** (content), **So what?** (notations), **Now what?** (how written for downstream work).
2. **End-User Audience Rule:** End users are only shown **analysis-stage** diagrams (not detailed implementation diagrams).
3. **Class vs. Object Diagram:** Object diagrams use **underlined** `objectName : ClassName` and act as **test cases** to verify class diagrams.
4. **Component vs. Deployment:**
   - **Component:** Logical executable module; **ports** = small rectangles on edge; artifact-to-component link is dashed open arrow labeled **`«manifest»`**.
   - **Deployment:** Physical **Nodes** (3D cuboids) hosting compiled **`«artifact»`** executables (or `«deploy»` dashed arrow).
5. **CRC Card Size & Purpose:** `15 cm x 8 cm` low-tech brainstorming card; maps directly to **Sequence Diagrams** later.
6. **ERD Conventions:** Entities = **nouns** (rectangles); Relationships = **verbs**; `1..*` = at least 1, unlimited max; `1..5` = at least 1, max 5.
7. **Sequence Diagram Scoping:**
   - **Analysis stage:** Messages between **actors and the system ONLY**.
   - **Design stage:** **All objects** involved in the scenario.
8. **Activity vs. State-Chart:** State-Chart **omits activities that do NOT change state**; Activity includes all workflow activities.
9. **DFD Fundamental Rule (4 Illegal Flows):** Every data flow **MUST start or end at a Process**:
   - **ILLEGAL:** `Entity -> Entity` | `Entity -> DataStore` | `DataStore -> Entity` | `DataStore -> DataStore`.
   - **Paradigm Rule:** DFD is for **structured languages (e.g., C)** — for **OOP**, use **Sequence Diagrams** instead.
10. **Decision Tables:** **Conditions and Actions** = **rows**; **Rules** = **columns**. Conditions marked `Y`/`N`; Actions marked `X`/`-`.

---

# Part 3: Practice Objective Test (25 MCQs + 10 True/False)

> [!info] How to Use This Drill
> Attempt each question before clicking the folded **Answer** callout!

## 3.1 Multiple-Choice Questions (MCQs)

### Topic 4: Quality Attributes, Evaluation, HCI, and Metrics (Q1–Q14)

**Q1.** According to Lecture 10, what is the difference between a *quality attribute* and a *quality requirement*?
- A. A quality attribute specifies acceptable values (HOW?), whereas a quality requirement is a measurable property (WHAT?).
- B. A quality attribute is a measurable/testable property (WHAT?), whereas a quality requirement specifies its acceptable values (HOW?).
- C. Both refer exclusively to runtime execution speed and throughput.
- D. Quality attributes are informal guesses, whereas quality requirements are always mathematical proofs.

> [!success]- Answer Q1
> **B.** Quality Attribute = **WHAT?** (measurable/testable property); Quality Requirement = **HOW?** (specification of acceptable values).

---

**Q2.** Under **Moore's Quality Model**, which group of quality attributes is **intrinsic to the architecture or design**?
- A. Performance, Reliability, Usability
- B. Modifiability, Portability, Reusability, Testability
- C. Traceability, Consistency, Completeness
- D. Functionality, Efficiency, Maintainability

> [!success]- Answer Q2
> **C.** **Traceability, Consistency, Completeness** (`T-C-C`) are intrinsic to architecture/design. (A = observable during execution; B = not observable during execution; D = ISO/IEC 9126 subset.)

---

**Q3.** In the X-Rent CRS case study, ensuring that *"all navigation menus appear on the left side across every webpage"* illustrates which quality attribute?
- A. Traceability
- B. Consistency
- C. Completeness
- D. Portability

> [!success]- Answer Q3
> **B.** **Consistency** (adherence to standardized design conventions; intrinsic to architecture/design).

---

**Q4.** Which Software Design Review (SDR) has the **highest formality**, relies on checklists, is led by a moderator, and records quantitative metrics and defect logs?
- A. Walkthrough
- B. Informal Review
- C. Technical Review
- D. Inspection

> [!success]- Answer Q4
> **D.** **Inspection** is the most formal SDR (moderator-led, checklists, limited scope per inspector, metrics & logged defects).

---

**Q5.** Which SDR is led step-by-step by the **author** primarily to build common understanding, learn, and catch defects?
- A. Inspection
- B. Walkthrough
- C. Management Review
- D. Static Analysis

> [!success]- Answer Q5
> **B.** **Walkthrough** is author-led. (Recall: E-Commerce Checkout case study = *Test plan walkthrough*.)

---

**Q6.** Which defect is **static analysis** LEAST able to uncover reliably?
- A. Syntax violations in C source code
- B. Hardcoded security secrets in source files
- C. Race conditions and response-time bottlenecks under heavy multi-threaded runtime load
- D. Style guide violations such as PEP8 formatting in Python

> [!success]- Answer Q6
> **C.** Static analysis does **not execute** the software, so it cannot reliably detect live runtime concurrency races, latency bottlenecks, or dynamic UX flaws.

---

**Q7.** When combining **Static Analysis** and **Design Reviews**, what is the recommended order?
- A. Design Review first, then Static Analysis
- B. Static Analysis first, then Design Review
- C. Run both only after system deployment
- D. Replace Design Reviews completely with Static Analysis

> [!success]- Answer Q7
> **B.** Run **Static Analysis first** to eliminate mechanical syntax/style/pattern defects, freeing human reviewers to focus on architectural intent and business logic.

---

**Q8.** A client is **unsure of what they want** from a new software system. Which prototyping approach is most suitable?
- A. Evolutionary prototyping
- B. Throw-away prototyping
- C. Flight simulation
- D. Waterfall static inspection

> [!success]- Answer Q8
> **B.** **Throw-away prototyping** clarifies uncertain requirements and is discarded afterward. (**Evolutionary prototyping** is used when users *are sure* of what they want.)

---

**Q9.** Which theoretical framework extends social-actor responses to modern media technologies by emphasizing **voice, facial expressions, and gestures**?
- A. CASA (Nass et al., 1994)
- B. MASA (Lombard & Xu, 2021)
- C. Hall's Low-Context Theory
- D. McCall's Quality Model

> [!success]- Answer Q9
> **B.** **MASA (Media as Social Actors)** extends CASA to modern interactive media using voice, facial expressions, and gestures.

---

**Q10.** Using **Mentimeter** (anonymous Q&A) and **Zoom** (private messaging/emoji reactions) in Malaysian classrooms specifically helps mitigate which Hofstede cultural dimension?
- A. Uncertainty Avoidance (UAI)
- B. Long vs. Short Term Orientation
- C. Power Distance
- D. Indulgence vs. Restraint

> [!success]- Answer Q10
> **C.** **Power Distance** (respect for hierarchy that can inhibit open disagreement toward authority figures). *(Note: Minimalism vs. Maximalism—Apple vs. Taobao—maps to **Uncertainty Avoidance / UAI**.)*

---

**Q11.** In Lecture 11's **Care (APS)** framework, which Nielsen usability heuristic appears under **both Privacy and Safety**?
- A. Aesthetic and minimalist design
- B. User control and freedom
- C. Recognition rather than recall
- D. Consistency and standards

> [!success]- Answer Q11
> **B.** **User control and freedom** is mapped to both **Privacy** and **Safety**.

---

**Q12.** Consider the C statement:
`for (i = 0; i < 100; i++) printf("hello"); /* loop */`
What are its Physical LOC and Logical LOC (LLOC)?
- A. Physical LOC = 1, LLOC = 1
- B. Physical LOC = 2, LLOC = 1
- C. Physical LOC = 1, LLOC = 2
- D. Physical LOC = 2, LLOC = 2

> [!success]- Answer Q12
> **C.** **1 physical LOC** (one line), **2 LLOC** (`for` statement and `printf` statement), and 1 inline comment.

---

**Q13.** In Function Point (FP) calculation, which complexity factors are used to determine the Low/Average/High ratings of **ILF and EIF**, and what is the valid range of **VAF**?
- A. FUR & DET; VAF in `[0.65, 1.35]`
- B. RET & DET; VAF in `[0.65, 1.35]`
- C. RET & FUR; VAF in `[0.00, 1.00]`
- D. RET & DET; VAF in `[0.50, 1.50]`

> [!success]- Answer Q13
> **B.** **ILF and EIF** use **RET and DET** (`EI/EO/EQ` use `FUR` and `DET`). With 14 characteristics rated `0..5`, $\text{VAF} = 0.65 + \frac{\sum C_i}{100} \in [0.65, 1.35]$.

---

**Q14.** A Control Flow Graph (single connected component) has **9 edges** and **8 nodes**. What is McCabe's Cyclomatic Complexity $V(G)$, and what does it indicate for testing?
- A. $V(G) = 1$; at least 1 test case required
- B. $V(G) = 3$; minimum 3 test cases required for full path coverage
- C. $V(G) = 19$; high-risk complex code
- D. $V(G) = 17$; moderate risk

> [!success]- Answer Q14
> **B.** $V(G) = e - n + 2 = 9 - 8 + 2 = 3$. It gives the **minimum number of test cases** for full path coverage (and $3 \le 10$ = simple, low risk).

---

**Q15.** A method has a single `if (a > 0 && b < 5 || c == 1)` decision statement and no other loops or branches. What is its **Extended Cyclomatic Complexity (ECC)** according to Myers (1977)?
- A. `2`
- B. `3`
- C. `4`
- D. `5`

> [!success]- Answer Q15
> **C.** The compound predicate has **3 atomic conditions** (`a > 0`, `b < 5`, `c == 1`), so $P_e = 3$ and $eV(G) = P_e + 1 = 3 + 1 = 4$.

---

**Q16.** Which Chidamber & Kemerer OO metric measures the **number of method pairs that do not share accessed instance variables**?
- A. CBO
- B. RFC
- C. WMC
- D. LCOM

> [!success]- Answer Q16
> **D.** **LCOM** (*Lack of Cohesion in Methods*).

---

### Topic 5: Software Design Notations — Static and Dynamic Views (Q17–Q25)

**Q17.** In a UML Class Diagram, which access scope does the **`#` (protected)** visibility symbol permit?
- A. Same class only
- B. Same class and derived classes (subclasses), but not other classes
- C. Any class in the entire system
- D. Derived classes only, not the defining class

> [!success]- Answer Q17
> **B.** `#` (Protected) is accessible in the **Same Class** and **Derived Classes**, NOT any other class.

---

**Q18.** In the Car Rental System (CRS), `Component` objects **cannot exist independently** if their parent `Car` object is destroyed, whereas `Car` objects **can exist independently** of a `Rental`. Which UML notations correctly represent these two relationships?
- A. `Car` $\diamond$— `Component` (Aggregation) and `Rental` $\blacklozenge$— `Car` (Composition)
- B. `Car` $\blacklozenge$— `Component` (Composition) and `Rental` $\diamond$— `Car` (Aggregation)
- C. `Car` $\cdots>$ `Component` (Dependency) and `Rental` $\triangleleft$— `Car` (Inheritance)
- D. Both use plain solid association lines

> [!success]- Answer Q18
> **B.** **Composition** (filled black diamond `*--`) = strict lifecycle dependency (`Car` owns `Component`). **Aggregation** (hollow diamond `o--`) = independent lifecycle (`Rental` references `Car`).

---

**Q19.** How is a **manifestation** relationship drawn between an artifact (e.g., `CRSclient.jar`) and a component (e.g., `CRS Client`) in a UML Component Diagram?
- A. Solid line with filled diamond labeled `«compose»`
- B. Dashed line with open arrowhead from artifact to component labeled `«manifest»`
- C. Solid line with hollow triangle from component to artifact
- D. 3D cuboid enclosing both symbols

> [!success]- Answer Q19
> **B.** Dashed line with open arrowhead pointing **from the artifact to the component**, labeled **`«manifest»`**.

---

**Q20.** Which set contains ONLY **Design-stage (`D` only)** notations according to Lecture 14's master summary table?
- A. Class & Object, Sequence, Activity
- B. Component, Deployment, State Transition / State-Chart
- C. ERD, DFD, CRC Cards
- D. Deployment, Decision Tables, Collaboration

> [!success]- Answer Q20
> **B.** Only **Component**, **Deployment**, and **State Transition / State-Chart** are `D` only. All other 8 notations are `A, D`.

---

**Q21.** Which pair of notations is suited **exclusively for Structured (`S`)** programming languages (like C) and is **NOT** part of UML 2.0?
- A. CRC Cards and Decision Tables
- B. ERD and DFD
- C. Class Diagrams and Sequence Diagrams
- D. Component Diagrams and Deployment Diagrams

> [!success]- Answer Q21
> **B.** **ERD** (Static) and **DFD** (Dynamic) are the only two Structured-only (`S`) notations, and both are Non-UML (`N`).

---

**Q22.** What is the key difference between a **Sequence Diagram** drawn at the **Analysis stage** versus the **Design stage**?
- A. Analysis shows messages between **actors and the system only**; Design shows **all objects** involved in the scenario.
- B. Analysis shows all database tables; Design hides all objects.
- C. Analysis uses horizontal time; Design uses vertical time.
- D. Sequence diagrams cannot be used in the Analysis stage.

> [!success]- Answer Q22
> **A.** Analysis = actor $\leftrightarrow$ system only; Design = all participating objects.

---

**Q23.** What is the critical difference between a **UML State-Chart Diagram** and a **UML Activity Diagram**?
- A. Activity diagrams are static views; State-Chart diagrams are dynamic views.
- B. State-Chart diagrams **exclude activities that do not cause a state change**, whereas Activity diagrams include all related activities.
- C. State-Chart diagrams are only for structured C programs.
- D. Activity diagrams cannot depict loops or conditional branches.

> [!success]- Answer Q23
> **B.** State-Chart diagrams omit activities that do not involve state changes.

---

**Q24.** Which of the following data flows is **VALID** in a Data Flow Diagram (DFD)?
- A. `Customer (External Entity) -> Rental (Data Store)`
- B. `Customer (External Entity) -> Staff (External Entity)`
- C. `Car (Data Store) -> Rental (Data Store)`
- D. `Customer (External Entity) -> 4: Rent car (Process) -> Rental (Data Store)`

> [!success]- Answer Q24
> **D.** Fundamental DFD rule: **every flow must begin or end at a Process** (data cannot transform on its own). A, B, and C are all illegal DFD flows!

---

**Q25.** In a **Decision Table**, how are components arranged and marked?
- A. Rules in rows; conditions and actions in columns
- B. Conditions and actions in rows (`Y`/`N` for conditions, `X`/`-` for actions); rules in columns
- C. Only actions are shown; conditions are omitted
- D. It is a UML 2.0 static diagram restricted to OOP

> [!success]- Answer Q25
> **B.** Conditions & actions in **rows**, rules in **columns**; conditions use `Y`/`N`, actions use `X`/`-`. Decision tables are **Dynamic**, **Non-UML (`N`)**, and support **both Structured and OO (`S, O`)**.

---

## 3.2 Rapid-Fire True / False Drill (TF1–TF10)

1. **TF1:** Omitting a quality attribute from a requirements specification has no negative effect because developers automatically assume all quality attributes are equally important.
   > [!success]- Answer TF1
   > **FALSE.** Omitting a quality attribute implies to developers that it is **unimportant**.

2. **TF2:** In the 6-stage Software Inspection process, the *Overview Meeting* can optionally be bypassed directly from Planning to Preparation.
   > [!success]- Answer TF2
   > **TRUE.** The inspection workflow diagram explicitly shows an optional bypass from Planning directly to Preparation.

3. **TF3:** GrabFood's real-time rider tracking map and clear ETAs are an example of *Anthropomorphic Design* in Lecture 11.
   > [!success]- Answer TF3
   > **FALSE.** GrabFood exemplifies **Empathy and Feedback** (AirAsia "Ask Bo" is *Anthropomorphic Design*).

4. **TF4:** Process metrics measure the software development process with the intent of long-term process improvement, whereas project metrics monitor and control an active project.
   > [!success]- Answer TF4
   > **TRUE.**

5. **TF5:** In Function Point estimation, `EI`, `EO`, and `EQ` complexity levels are looked up using `RET` and `DET`.
   > [!success]- Answer TF5
   > **FALSE.** `EI`, `EO`, and `EQ` use **FUR and DET**; `ILF` and `EIF` use **RET and DET**.

6. **TF6:** Object diagrams can serve as test cases during analysis to verify the accuracy and completeness of a class diagram.
   > [!success]- Answer TF6
   > **TRUE.**

7. **TF7:** A Deployment diagram depicts physical computing nodes (3D cuboids) and compiled executable artifacts.
   > [!success]- Answer TF7
   > **TRUE.**

8. **TF8:** CRC Cards are part of the official UML 2.0 specification.
   > [!success]- Answer TF8
   > **FALSE.** CRC Cards are **Non-UML (`N`)** (though they correspond well to UML sequence diagrams).

9. **TF9:** Data Flow Diagrams (DFDs) are preferred over Sequence Diagrams when designing an Object-Oriented (OO) system.
   > [!success]- Answer TF9
   > **FALSE.** DFDs are for **structured** languages (like C); **Sequence Diagrams** are preferred for OO systems.

10. **TF10:** Two binary conditions in a Decision Table produce $2^2 = 4$ possible rule combinations.
    > [!success]- Answer TF10
    > **TRUE.**
