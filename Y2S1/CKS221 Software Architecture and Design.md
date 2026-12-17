---
title: CKS221 Software Architecture and Design
course_code: CKS221
course_name: Software Architecture and Design
course_type: core
semester: Y2S1
tags:
  - software-architecture
  - software-design
  - architectural-views
  - quality-attributes
  - 4-plus-1-model
  - comp-sci
aliases:
  - CKS221
  - Software Architecture and Design
---

# Topic 1: Software Architecture

> [!abstract] Learning Outcomes (Topic 1)
> By the end of this topic, students should be able to:
> 1. Understand software architecture, its characteristics, and key terminology.
> 2. Explain why software architecture is critically important.
> 3. Describe software architecture across different system contexts.
> 4. Explain different architectural views and architectural styles.

## 1.1 The Discipline and Foundations of Software Architecture

The study of **software architecture** is the study of how complex software systems are conceived, structured, partitioned, and assembled.

### 1.1.1 The Building Architecture Analogy
To understand software architecture, engineering disciplines draw a direct analogy to civil engineering and building construction:

```mermaid
flowchart TD
    subgraph BuildingConstruction["Civil Engineering: Building Construction"]
        direction TB
        B1["1. Requirements Gathering<br/>(Client needs, zoning laws, site constraints)"]
        B2["2. Architectural Blueprint<br/>(High-level aesthetic & structural design)"]
        B3["3. Detailed Engineering Specs<br/>(HVAC, electrical, plumbing, load calculations)"]
        B4["4. Physical Construction<br/>(Pouring concrete, framing, masonry)"]
        B5["5. Occupancy & Maintenance<br/>(Tenant operations, structural inspections)"]
        B1 --> B2 --> B3 --> B4 --> B5
    end

    subgraph SoftwareConstruction["Software Engineering: System Development"]
        direction TB
        S1["1. Requirements Specification<br/>(Stakeholder user stories & quality constraints)"]
        S2["2. Software Architecture<br/>(Component decomposition, styles, interfaces)"]
        S3["3. Detailed Design & Algorithms<br/>(Class schemas, method signatures, logic)"]
        S4["4. Code Implementation & Assembly<br/>(Source authoring, compilation, CI testing)"]
        S5["5. Deployment & Evolution<br/>(Production rollout, monitoring, refactoring)"]
        S1 --> S2 --> S3 --> S4 --> S5
    end

    BuildingConstruction <===>|Conceptual Equivalence| SoftwareConstruction
```

In the building domain, an architect does not begin by laying bricks; they first model spatial layouts, load-bearing frames, and utility conduits to satisfy client requirements and safety codes. Similarly, software architects do not write low-level code immediately; they establish high-level structural blueprints that govern all downstream development.

### 1.1.2 Formal Definition of Software Architecture
Software architecture forms the foundational element of software design.

> [!info] Definition: Software Architecture (Bass, Clements, Kazman, 2024)
> The **software architecture** of a computing system is the set of software structures needed to reason about the system, which comprise software elements, relations among them, and properties of both.
> 
> It involves understanding and organizing a system, all of its components, their interactions, the operational environment, and the fundamental design principles that govern its evolution.

### 1.1.3 The Four Foundational Tenets
The definition is anchored in four crucial insights:

```mermaid
flowchart TD
    subgraph Tenets["The Four Tenets of Software Architecture"]
        direction TB
        T1["1. Architecture is a Set of Structures<br/>A system is composed of multiple concurrent structures<br/>(modules, runtime processes, deployment nodes)."]
        T2["2. Architecture is an Abstraction<br/>Focuses on public interfaces and relations;<br/>deliberately suppresses private implementation details."]
        T3["3. Every System Has an Architecture<br/>Every executing software system can be shown to comprise<br/>elements and relations, whether intentionally designed or accidental."]
        T4["4. Not All Architectures are Good<br/>The definition is descriptive, not prescriptive;<br/>a system may possess a rigid, vulnerable, or unmaintainable architecture."]
    end
```

1. **Architecture is a Set of Structures:** Modern systems cannot be captured in a single diagram. They comprise static compile-time structures, runtime interaction structures, and hardware allocation structures.
2. **Architecture is an Abstraction:** Architectural modeling selects high-impact structural details and deliberately suppresses private implementation details (e.g., local variables, internal algorithms, private helper methods). The public interface is architectural; the private method body is not.
3. **Every System Has an Architecture:** Regardless of whether an engineering team drafted formal documentation, any running software system inherently consists of components and relations.
4. **Not All Architectures Are Good Architectures:** An architecture can be poorly conceived, highly coupled, unscalable, or incapable of meeting user needs, yet it remains the architecture of that system.

---

## 1.2 Functions of Software Architecture (Lecture 1, Slide 12)

According to Lecture 1 (Slide 12), software architecture fulfills four primary functions:
1. **Visualisation & Quality Analysis:** Helps stakeholders to visualise, understand, and analyse a system’s qualities.
2. **Focus on Structure:** Focuses on the system's high-level structure (rather than implementation).
3. **Anticipating Expensive Choices:** Can be used to anticipate expensive choices in a project before they are made.
4. **Basis for Core Decisions:** Used as the foundational basis for making core decisions to ensure high-quality work.

---

## 1.3 Architectural Structures vs. Architectural Views

A common source of confusion in software design is the distinction between a **structure** and a **view**:

> [!info] Structure vs. View
> - **Structure:** A structure is simply a set of elements held together by a relation — the actual physical or logical elements as they exist in software or hardware in reality.
> - **View:** A documented representation of a coherent set of architectural elements and relations, authored by and presented to system stakeholders.
> 
> *Core Principle: "Architects design structures. They document views of those structures."* Documenting an architecture is a matter of documenting the relevant views and then adding **cross-view documentation** that applies to more than one view.

```mermaid
flowchart TD
    subgraph Reality["The Real System (Structures)"]
        RealSys["The Actual Software System<br/>(Source modules, running threads, physical servers)"]
    end

    subgraph Views["Documented Architectural Views"]
        V1["Module View (For Developers & Maintainers)"]
        V2["Component & Connector View (For Performance & Security Engineers)"]
        V3["Allocation View (For DevOps & Systems Engineers)"]
    end

    RealSys -->|Documented as| V1
    RealSys -->|Documented as| V2
    RealSys -->|Documented as| V3
```

### 1.3.1 The Human Body Analogy
Consider the human body as an anatomical architecture (Lecture 1, Slide 13):
- A **skeletal view** reveals the structural framework of bones and joints.
- A **vascular view** visualizes the circulatory network of arteries, veins, and blood flow.
- An **X-ray view** exposes internal density structures non-invasively for diagnostic inspection.

Each view looks completely different, serves a distinct diagnostic purpose, and suppresses irrelevant organs, yet all describe the **same unified biological entity**. Similarly, Lecture 2 (Slide 14) illustrates how a single house requires four distinct engineering blueprints:
1. **Sections View:** Structural framing, roof rafters, and cross-sectional elevation.
2. **Floor Plan:** Room dimensions, doors, and spatial layout.
3. **Plumbing View:** Natural gas lines, water supply plumbing, and drain-waste-vent (DWV) systems.
4. **Electrical View:** Light switches, smoke detectors, 110V receptacles, telephone jacks, and cable TV outlets.

To communicate meaningfully about software architecture, engineers must always make clear which specific structure and view they are discussing.

### 1.3.2 One System, Multiple Structures: Decomposition View vs. Client-Server View
Slide 23 of Lecture 1 demonstrates that a single software system inevitably possesses multiple distinct, orthogonal structures simultaneously. Consider a standard networked client-server application:

```mermaid
flowchart TD
    subgraph DecompView["1. Module Structure: Decomposition View (Static Code Units)"]
        direction LR
        Mod_Sys["System Implementation Codebase"]
        Mod_Client["Client Module<br/>(UI, Local Validation)"]
        Mod_Server["Server Module<br/>(Business Rules, Data Access)"]
        Mod_Sys --> Mod_Client
        Mod_Sys --> Mod_Server
    end

    subgraph CCView["2. Component-and-Connector (C&C) Structure: Client-Server View (Runtime Dynamics)"]
        direction TB
        subgraph Clients["10 Concurrent Client Components"]
            C1["Client 1"]
            C2["Client 2"]
            C3["Client 3"]
            CDots["..."]
            C10["Client 10"]
        end
        
        Conn["Request-Reply Connector<br/>(TCP/IP Sockets / HTTP / TLS)"]
        S1["Server Component S1<br/>(Single Active Server Process)"]
        
        C1 <==>|Port-to-Role| Conn
        C2 <==>|Port-to-Role| Conn
        C3 <==>|Port-to-Role| Conn
        CDots <==>|Port-to-Role| Conn
        C10 <==>|Port-to-Role| Conn
        Conn <==>|Role-to-Port| S1
    end
```

| Structural Dimension | Decomposition View (Module Structure) | Client-Server View (C&C Structure) |
| :--- | :--- | :--- |
| **Nature of Elements** | Static software units of implementation (modules, source files, packages). | Dynamic runtime entities (executing processes, threads, server daemons). |
| **Element Count** | **2 static modules:** The Client module and the Server module. | **11 runtime components:** 10 active client processes + 1 server daemon ($S1$). |
| **Relations** | `is-part-of` decomposition hierarchy. | Runtime attachment between component **ports** and connector **roles**. |
| **Primary Audience** | Programmers, build release engineers, configuration managers. | Network architects, performance engineers, capacity planners. |
| **Architectural Insight** | Informs how source code is organized, compiled, and modularized. | Analyzes network throughput, server bottleneck saturation, and concurrency. |

### 1.3.3 Architecture Representations of the World Wide Web (WWW)
Lectures 1 (Slides 24–27) demonstrates how the **World Wide Web** itself can be represented through three completely different architectural views depending on the stakeholder's focus:

1. **Information / Hypertext View ("This is the web"):** A collection of interrelated hypertext documents ($A$–$G$) navigated via a web browser (e.g., Chrome) governed by **HTTP**, **URI**, **MIME**, and **HTML** standards.
2. **Network Topology View ("So is this"):** A collection of physical computers interconnected across the **Internet**, partitioned into client **User Agents** (`user agent 1–3`) and **Origin Servers** (`origin server 1–3`).
3. **Runtime HTTP Interaction View ("and this"):** Traces live request-response exchanges (`GET A` $\to$ `Representation of A` with hyperlink `<a href=D>`, followed by `GET D` $\to$ `Representation of D`) across specific host machines (`machine.uci.edu`, `machine.usc.edu`, `machine.ucl.ac.uk`).

```mermaid
flowchart TD
    subgraph WWW_Views["Three Architectural Representations of the World Wide Web"]
        direction TB
        subgraph View1["1. Hypertext Document Graph (HTTP, URI, MIME, HTML)"]
            direction LR
            DocA["Doc A"] --> DocB["Doc B"]
            DocA --> DocC["Doc C"]
            DocA --> DocD["Doc D"]
            DocE["Doc E"] --> DocB
            DocF["Doc F"] --> DocC
            DocF --> DocG["Doc G"]
        end

        subgraph View2["2. Interconnected Computers View"]
            direction LR
            UA1["User Agent 1"] <--> Net["Internet"]
            UA2["User Agent 2"] <--> Net
            UA3["User Agent 3"] <--> Net
            Net <--> OS1["Origin Server 1"]
            Net <--> OS2["Origin Server 2"]
            Net <--> OS3["Origin Server 3"]
        end

        subgraph View3["3. Runtime HTTP Trace Across Origin Servers"]
            direction LR
            C_UA1["User Agent 1"] -->|"1: GET A"| S_UCI["Origin Server 1 (machine.uci.edu)<br/>Docs: A (href=D), B, C"]
            S_UCI -->|"2: Representation of A"| C_UA1
            C_UA1 -->|"3: GET D"| S_USC["Origin Server 2 (machine.usc.edu)<br/>Docs: D (image), E"]
            S_USC -->|"4: Representation of D"| C_UA1
            C_UA3["User Agent 3"] -->|"5: GET D"| S_USC
            S_USC -->|"6: Representation of D"| C_UA3
            C_UA2["User Agent 2 (Idle)"]
            S_UCL["Origin Server 3 (machine.ucl.ac.uk)<br/>Docs: F, G"]
        end
    end
```

---

## 1.4 The Three Primary Categories of Architectural Structures

Architectural structures are classified into three major orthogonal categories:

```mermaid
flowchart LR
    subgraph ThreeStructures["The Three Primary Architectural Structures"]
        direction TB
        Mod["1. Module Structures<br/>(Static implementation units)"]
        CC["2. Component-and-Connector (C&C)<br/>(Runtime execution elements)"]
        Alloc["3. Allocation Structures<br/>(Software mapped to environment)"]
    end
```

### 1.4.1 1. Module Structures (Static Code Units)
- **Nature:** Static, compile-time partitioning of the software codebase into implementation units (packages, classes, libraries, source files).
- **Core Questions Answered:**
  - *What is the primary functional responsibility assigned to each module?*
  - *What other software elements is a module allowed to use?*
  - *What other software does it actually use and depend on?*
  - *What modules are related to other modules by generalization/inheritance (`is-a`) or composition (`is-part-of`)?*
  - Enables architects to answer questions about the **impact on the system when the responsibilities assigned to each module change**.
- **Key Relationships:** `is-part-of` (part/whole), `depends-on` (dependency), `is-a` (generalization/specialization), and **Layered** (aggregation of modules into layers).
- **Primary Quality Attribute:** **Modifiability**. Module structures allow engineers to isolate changes, preventing ripple effects across the codebase.
- **UML Notations:** UML Package Diagrams, Class Diagrams (e.g., `CommonDialog` abstract class in italics, `UIElement` implementing `IAnimatable` via a lollipop interface, and `System.IO.Log` packages).

#### Module View Example: Climate Control System in Vehicles (Slide 18)
```mermaid
classDiagram
    class ReferenceModel {
        -setRequiredTemperature
    }
    class Display {
        +display()
    }
    class TemperatureSensor {
        -senseData
    }
    class Controller {
        +start()
        +stop()
    }
    class Actuator {
        +on()
        +off()
    }
    class Cooler
    class Heater
    class Fan {
        -speed
    }

    Controller --> ReferenceModel : checks
    Controller --> Display : updates
    TemperatureSensor --> Controller : calls
    Controller --> Actuator : calls
    Actuator <|-- Cooler
    Actuator <|-- Heater
    Actuator <|-- Fan
```

### 1.4.2 2. Component-and-Connector (C&C) Structures (Runtime Dynamics)
- **Nature:** Dynamic runtime execution elements that possess active runtime behavior (components) and pathways of interaction (connectors).
- **Constituents:**
  - **Components:** Encapsulated, replaceable computational entities that execute at runtime (e.g., active server processes, database connection pools, clients, filters, GUI managers). Components expose **ports** with associated connector roles and interfaces.
  - **Connectors:** Pathways of interaction mediating communication between components (e.g., Remote Procedure Calls [RPC], message queues, TCP/IP sockets, Unix pipes, shared memory buffers).
- **Relations (in UML Notation):**
  - Components have **ports** with associated connector **roles** and **interfaces**.
  - Relations are represented as a **graph of components and connector attachments** (e.g., client-server `invoke-services` role).
  - **Interface Delegation:** Component ports may be associated with one or more **"internal" ports** inside a composite component (e.g., `Web Store` delegating `ICustomers` between `:Authentication`, `:Orders`, and `:Customers`).
- **Core Questions Answered (Slide 19):**
  - *What are the major executing components and how do they interact at runtime?*
  - *What are the major shared data stores?*
  - *Which parts of the system are replicated?*
  - *How does data progress through the system?*
  - *What protocols of communication are used?*
  - *Can the system's structure change as it executes and, if so, how?*
- **Primary Quality Attributes:** **Performance**, **Security**, **Availability**, and **Concurrency**.
- **UML Notations:** UML Component Diagrams, Composite Structure Diagrams, Communication Diagrams.

#### C&C UML Notation & Order System Example (Slide 20)
```mermaid
flowchart LR
    subgraph UML_CC_Key["Component and Connector UML Notation"]
        direction LR
        Prov(("Provided Interface")) ---|"Port"| Comp["«component»<br/>Component"]
        Comp ---|"Port"| Req["Required Interface (Socket)"]
    end

    subgraph OrderExample["Order / Customer / Inventory C&C Example"]
        direction TB
        OS["«component»<br/>Order System"]
        CR["«component»<br/>Customer Repository"]
        IS["«component»<br/>Inventory System"]
        OS -->|"Required: CustomerLookup"| CR
        OS -->|"Required: ProductAccessor"| IS
    end
```

### 1.4.3 3. Allocation Structures (Software-to-Environment Mappings)
- **Nature:** Maps software elements (from Module and C&C structures) to the external non-software environment (hardware, file systems, organizational teams).
- **Core Questions Answered (Slide 21):**
  - *What processor does each software element execute on?*
  - *In which directories or files is each element stored during development, testing, and system building?*
  - *What is the assignment of each software element to development teams?*
- **Three Core Allocation Substructures:**

```mermaid
flowchart TD
    subgraph AllocationSubstructures["The Three Core Allocation Structures"]
        direction TB
        Dep["Deployment Structure<br/>Shows how software is assigned to hardware processing<br/>and communication elements."]
        Impl["Implementation Structure<br/>Shows how software elements (modules) are mapped to the file<br/>structures in the system's development, integration, test, or<br/>configuration control environments."]
        Work["Work Assignment Structure<br/>Assigns responsibility for implementing and integrating<br/>the modules to the teams who will carry out the tasks."]
    end
```

#### Allocation View Example: Book Club Web Application (Slide 22)
```mermaid
flowchart LR
    subgraph SunX4150["«device» Sun Fire X4150 Server"]
        subgraph Tomcat7["«JSP server» Tomcat 7"]
            subgraph Catalina["«executionEnvironment» Catalina Servlet Container"]
                WAR["«artifact» book_club_app.war"]
                JAR1["«artifact» user_services.jar"]
                LIB["web-tools-lib.jar"]
                WEBXML["«deployment spec» web.xml"]
                COMP["«component» OnlineOrders"]
                WAR -.->|"«manifest»"| COMP
                WEBXML --- COMP
            end
        end
    end

    subgraph SunSPARC["«device» Sun SPARC Server"]
        subgraph Oracle["«database system» Oracle 10g"]
            U_Schema["«schema» Users"]
            O_Schema["«schema» Orders"]
            I_Schema["«schema» Inventory"]
        end
    end

    SunX4150 <==>|"«protocol» TCP/IP (Communication Path)"| SunSPARC
```

---

## 1.5 Architecture Design Activities: The CS-One-Stop Portal Case Study

Architecture design is an iterative synthesis activity that transforms business and quality drivers into concrete architectural structures.

### 1.5.1 The Architecture Design Activity Framework
Slide 28 of Lecture 1 formalizes the architectural design lifecycle. The software architect operates as the central synthesiser bridging drivers and structures:

```mermaid
flowchart LR
    subgraph Drivers["Architectural Drivers"]
        direction TB
        D1["Design Purpose"]
        D2["Primary Functionality"]
        D3["Quality Attributes"]
        D4["Constraints"]
        D5["Architectural Concerns"]
    end

    subgraph Architect["The Architect"]
        SA["<b>Candidate Design Decisions</b><br/>Evaluates trade-offs & selects architectural structures"]
    end

    subgraph Concepts["Design Concepts"]
        direction TB
        C1["Reference Architectures"]
        C2["Externally Developed Components"]
        C3["Tactics"]
        C4["Patterns"]
    end

    subgraph Structures["Structures"]
        direction TB
        S1["<b>Module:</b> Uses, Decomposition, Layered, Class/Generalization"]
        S2["<b>Component-and-Connector:</b> Client-Server, Concurrency, Process, Shared Data"]
        S3["<b>Allocation:</b> Work Assignment, Deployment, Implementation"]
    end

    Drivers -.->|"«gathers»"| SA
    Concepts -.->|"«selects and instanciates»"| SA
    SA -.->|"«produces»"| Structures
```

### 1.5.2 Enterprise Case Study: The CS-One-Stop Portal System
Slides 29–31 of Lecture 1 present the architectural blueprint of the **CS-One-Stop Portal** represented across the three primary architectural views:

#### 1.5.2.1 CS-One-Stop Module View (Example 1 — Package Hierarchy)
The static code structure organizes system capabilities across `User`, `Presentation Layer`, and `Business Login Layer` (slide label):

```mermaid
flowchart TD
    subgraph CS_Portal_Modules["CS-One-Stop Portal: Module View (Slide 29)"]
        direction TB
        ActorUser["«package» User"]

        subgraph PresLayer["Presentation Layer"]
            direction TB
            M_Login["Login"]
            M_SignUp["Sign Up"]
            M_StuView["Student View"]
            M_LecView["Lecturer View"]
            M_AdminView["Admin View"]
            M_Dash["Dashboard"]
            M_SignUp -.-> M_Login
            M_SignUp -.->|"«need»"| M_Dash
            M_StuView -.->|"«merge»"| M_Dash
            M_LecView -.->|"«merge»"| M_Dash
            M_AdminView -.->|"«merge»"| M_Dash
        end

        subgraph BizLayer["Business Login Layer"]
            direction TB
            subgraph ModEvent["Event & Scheduling"]
                direction TB
                E1["Event Creation & Management"]
                E2["RSVP Creation"]
                E3["Calendar Integration"]
            end
            subgraph ModUser["User management module"]
                direction TB
                U1["User Registration"]
                U2["User Authentication"]
                U3["Role Assignment"]
            end
            subgraph ModFiles["File Sharing & Resources"]
                direction TB
                F1["File Download Access"]
                F2["File Version Control"]
                F3["File Upload & Management"]
            end
            subgraph ModAnnounce["Announcement"]
                A1["Create & Edit Announcement"]
            end
            subgraph ModEmail["Email"]
                Em1["Email notification"]
                Em2["Chatbot Assistant"]
            end
            subgraph ModCollab["Collaboration & Discussion"]
                Co1["Discussion Forum"]
                Co2["Group Chat"]
            end

            ModUser -.->|"«import»"| ModEvent
            ModUser -.->|"«import»"| ModFiles
            ModUser -.->|"«import»"| ModEmail
            ModUser -.->|"«import»"| ModCollab
            ModEvent -.->|"«import»"| ModAnnounce
        end

        ActorUser -.->|"«access»"| PresLayer
        PresLayer -.->|"«access»"| BizLayer
    end
```

#### 1.5.2.2 CS-One-Stop C&C View (Example 2 — 5-Tier Runtime Network Architecture)
The runtime view visualizes concurrent client browsers, internet boundary, web server, middle-tier cloud APIs, and the persistent data tier:

```mermaid
flowchart LR
    subgraph ClientTier["Client Tier"]
        direction TB
        C_Desk["Desktop Client (Browser)"]
        C_Lap["Laptop Client (Browser)"]
        C_Mob["Mobile Client (Browser)"]
    end

    subgraph InternetTier["Internet"]
        Net["Internet Cloud"]
    end

    subgraph ServerTier["Server Tier"]
        WebSrv["Web Server"]
    end

    subgraph MiddleTier["Middle Tier"]
        direction TB
        Clerk["Clerk Auth"]
        Neon["Neon Services"]
        OpenAI["OpenAI API"]
    end

    subgraph DataTier["Data Tier"]
        DB[("CS One Stop Portal Database")]
    end

    ClientTier <--> InternetTier
    InternetTier --> WebSrv
    WebSrv <--> Clerk
    WebSrv <--> Neon
    WebSrv <--> OpenAI
    Neon --> DB
```

#### 1.5.2.3 CS-One-Stop Allocation View (Example 3 — Deployment Architecture)
The allocation view maps software components to physical/cloud deployment nodes:

```mermaid
flowchart LR
    subgraph UserDevice["User's Device"]
        UD_Web["«component» Web Application"]
    end

    subgraph NetlifyApp["Netlify App"]
        NA_Web["«component» Web Application"]
        NA_DB["«component» API database connection"]
        NA_Auth["«component» API user Auth connection"]
        NA_Web --- NA_DB --- NA_Auth
    end

    subgraph ClerkNode["Clerk Auth Services"]
        C_Auth["«component» Google Account Authentication"]
    end

    subgraph NeonNode["Neon Services"]
        N_PG["«component» PostgreSQL Data Report"]
    end

    UserDevice -.->|"«http over internet»"| NetlifyApp
    NA_Auth -.->|"«authentication connection»"| ClerkNode
    NA_DB -.->|"«database connection»"| NeonNode
```


## 1.6 The Strategic Importance of Software Architecture

```mermaid
flowchart TD
    subgraph WhyArchImportant["Why Software Architecture is Critically Important"]
        direction TB
        R1["Reasoning & Evolution<br/>Allows architects to govern and manage changes as the system grows."]
        R2["Early Quality Prediction<br/>Enables quantitative analysis of performance, security, and modifiability before coding."]
        R3["Stakeholder Communication<br/>Provides a common visual language across developers, managers, and clients."]
        R4["Downstream Constraints<br/>Defines inviolable boundaries and patterns that guide implementation teams."]
        R5["Cost & Schedule Forecasting<br/>Provides project managers with work breakdown structures for reliable estimation."]
        R6["Component Assembly Focus<br/>Focuses engineering on assembling robust components rather than ad-hoc coding."]
        R7["Transferable & Reusable Model<br/>Forms the reusable heart of a software product line across related systems."]
    end
```

---

## 1.7 Quality Attributes (Non-Functional Requirements)

A software system may execute its core functions correctly, but if it is painfully slow, easily hacked, or impossible to modify, it is a catastrophic engineering failure.

> [!important] Architecture Determines Quality Attributes
> **Architecture is largely about the achievement of quality attributes.** While individual algorithms determine localized correctness, the overall system architecture substantially determines non-functional qualities such as throughput, latency, fault tolerance, security, and maintainability. Consequently, the architect must document enough information so that the architecture can be **analysed** to verify whether a system derived from it will possess the necessary quality attributes (Lecture 2, Slide 5).

```mermaid
flowchart TD
    subgraph QualityAttributes["Core Architectural Quality Attributes"]
        direction TB
        Perf["Performance<br/>• Time-based behavior of elements<br/>• Latency, throughput, execution deadlines<br/>• Managing shared resource contention & communication volume"]
        Sec["Security<br/>• Guarding against unauthorized intrusion & data leakage<br/>• Authentication, authorization, and cryptographic integrity<br/>• Audit trails, recovery mechanisms, and attack surface minimization"]
        Mod["Modifiability<br/>• Limiting interaction coupling between modules<br/>• Ensuring changes affect only a single, localized element<br/>• Information hiding, interface encapsulation, and modular decoupling"]
        Scal["Scalability<br/>• Ability to handle increased transaction load gracefully<br/>• Avoiding hardcoded resource assumptions and limits<br/>• Horizontal scale-out vs vertical scale-up capability"]
    end
```

---

## 1.8 The Rationale and Practice of Architecture Documentation

Documenting a software architecture is an indispensable engineering obligation:

> [!quote] The Britt Principle of Documentation
> *"Designing an architecture without documenting it is like winking at a girl in the dark. You know what you're doing, but nobody else does."*
> — Steuart Henderson Britt

Documentation represents the physical or electronic crystallization of an architectural design into formal artifacts (whiteboard snapshots, architecture description documents, interactive models, and living wiki repositories).

### 1.8.1 The Three Fundamental Uses of Architecture Documentation
Architecture documentation serves three vital organizational functions:

```mermaid
flowchart LR
    Doc["Architecture Documentation"] --> U1["1. Means of Education<br/>• Onboards new engineers and architects<br/>• Explains solution to customers & funding sponsors"]
    Doc --> U2["2. Stakeholder Communication<br/>• Facilitates consensus across diverse roles<br/>• Provides a framework for systematic attack on designing the architecture<br/>• Benchmarks progress and remaining work"]
    Doc --> U3["3. Basis for Construction & Analysis<br/>• Blueprints tell developers what to implement<br/>• Supplies metrics to evaluate quality attributes"]
```

1. **Means of Education:** Introduces new team members, external security auditors, incoming architects, and client sponsors to the system topology, accelerating onboarding and regulatory approvals.
2. **Primary Vehicle for Stakeholder Communication:** Serves as the central negotiation artifact, reconciling conflicting priorities (e.g., product management desiring immediate features vs. security teams demanding strict authentication) and providing a **framework for systematic attack** on designing the architecture.
3. **Basis for System Construction and Analysis:** Dictates contracts, interfaces, and constraints to construction teams, while providing evaluators with the architectural data needed to assess performance and security models.

#### Project Manager & Project Stakeholders (Lecture 2, Slide 10)
```mermaid
flowchart TD
    subgraph External["External Stakeholders"]
        OC["Oversight Committee"]
        Client["Client"]
        Users1["User (External)"]
        Users2["User (External)"]
        OC --- Client
    end

    PM["Project Manager"]

    subgraph Internal["Internal Stakeholders"]
        Sub["Subcontractor"]
        TL1["Team Leader 1"]
        TL2["Team Leader 2"]
        Mem["Team Members"]
        TL1 --- Mem
        TL2 --- Mem
    end

    Client <--> PM
    Users1 <--> PM
    Users2 <--> PM
    PM <--> Sub
    PM <--> TL1
    PM <--> TL2
    Users1 <--> TL1
    Users2 <--> TL2
```

---

## 1.9 Philippe Kruchten's "4+1" Architectural View Model

Published in 1995 by **Philippe Kruchten** (Rational Software / IEEE Software), the **"4+1" View Model** addresses the fundamental reality that **no single visual diagram can satisfy all stakeholders simultaneously**. Lecture 2 (Slide 16) frames architecture documentation around two foundational questions:
1. *What views are useful when designing and documenting a system's architecture?*
2. *What notations should be used for describing architectural models?* (depending on the level of complexity of a diagram).

Its overarching purpose is **to ensure that architects have considered and documented all the important aspects of software-intensive systems** (Slide 17).

> [!note] Theoretical Extension: Hofmeister, Nord & Soni (2000)
> Slide 15 of Lecture 2 notes that alongside Kruchten's 4+1 Model, software architecture literature includes the four-view model proposed by **Hofmeister, Nord, and Soni (2000)**:
> 1. **Conceptual View:** Characterizes domain entities and relationships purely at the problem level, independent of implementation platforms.
> 2. **Module View:** Structures the codebase into subsystems, modules, and layers.
> 3. **Execution View:** Depicts runtime dynamic processes, threads, and interprocess communication.
> 4. **Code Architecture View:** Organizes source files, binaries, build libraries, and physical packaging.

```mermaid
flowchart TD
    subgraph FourPlusOne["Philippe Kruchten's 4+1 Architectural View Model (1995)"]
        direction TB
        
        subgraph TopViews["Static & Conceptual Views"]
            direction LR
            LV["Logical View<br/>Stakeholder: End-user<br/>Concern: Functionality<br/>(Classes, Objects, State, Sequence, Communication)"]
            DV["Development View<br/>Stakeholder: Programmers<br/>Concern: Software Management<br/>(Packages, Modules, Subsystems)"]
            LV --> DV
        end
        
        UC["+1: Use Case / Scenario View<br/>(Scenarios & Use Cases)<br/>Binds and Validates All 4 Views"]
        
        subgraph BottomViews["Runtime & Physical Views"]
            direction LR
            PV["Process View<br/>Stakeholder: Integrators<br/>Concerns: Performance, Scalability<br/>(Concurrency, Threads, Tasks, Sync)"]
            PhV["Physical View<br/>Stakeholder: System Engineers<br/>Concerns: Topology, Communications<br/>(Hardware Nodes, Networks, Deployment)"]
            PV --> PhV
        end
        
        LV --> PV
        DV --> PhV
        LV --- UC
        DV --- UC
        UC --- PV
        UC --- PhV
    end
```

---

### 1.9.1 1. The Logical View
- **Focus:** Captures the vocabulary, entities, and conceptual services of the problem domain.
- **Constituents:** Classes, objects, interfaces, operations, and relationships (`generalization`, `association`, `dependency`).
- **Primary Audience:** System architects, designers, business analysts, and domain experts.
- **Concrete Slide Example (Slide 19 of Lecture 2):** A **UML Sequence Diagram** tracing dynamic message exchange between an actor (`Clerk`) and the automated system (`:System`):

```mermaid
sequenceDiagram
    autonumber
    actor Clerk as Clerk
    participant Sys as :System
    
    Note over Clerk,Sys: Inquiry Interaction Workflow
    Clerk ->> Sys: inquireOnItem (catalogID, prodID, size)
    activate Sys
    Sys -->> Clerk: item information
    Note right of Sys: item information - description, price, quantity
    deactivate Sys
```

---

### 1.9.2 2. The Process View
- **Focus:** Addresses the runtime concurrency, execution threads, communication mechanisms, and synchronization of the running system.
- **Constituents:** Independent processes, execution threads, synchronization semaphores, deadlock avoidance, and event queues.
- **Primary Audience:** Systems integrators, performance analysts, and concurrency engineers.
- **Concrete Slide Example (Slide 20 of Lecture 2):** A **UML Activity Diagram** formalizing the execution workflow of `Rental::setRental` (checking customer existence, registering if missing, adding rented cars in a loop, and finalizing payment):

```mermaid
flowchart TD
    StartNode((Initial)) -->|"Rental::setRental"| A_GetCust["getCust (Customer::)"]
    A_GetCust --> Dec1{"Customer Found?"}
    Dec1 -->|"[not found]"| A_SetCust["setCust (Customer::)"]
    Dec1 -->|"[found]"| A_SetCar["setCar (Car::)"]
    A_SetCust --> A_SetCar
    A_SetCar --> A_TotalPay["totalPay (Payment::)"]
    A_TotalPay --> Dec2{"More Cars?"}
    Dec2 -->|"[more cars]"| A_SetCar
    Dec2 -->|"[no more cars]"| A_SetPay["setPay (Payment::)"]
    A_SetPay --> EndNode(((End)))
```

---

### 1.9.3 3. The Development View (Implementation View)
- **Focus:** Organizes the actual software codebase, compilation packages, and physical artifact manifests.
- **Constituents:** Software modules, JAR/WAR/EAR packages, source directories, libraries, and third-party frameworks.
- **Primary Audience:** Software engineers, programmers, build managers, and configuration controllers.
- **Concrete Slide Example (Slide 21 of Lecture 2):** A **UML Manifestation Diagram** showing `CRSClient.jar` (`«artifact»`) manifesting the `CRS Client` (`«component»`), which exposes a required interface socket for `CRS Service`:

```mermaid
flowchart TD
    subgraph DevViewManifest["Development View: UML Artifact Manifestation"]
        direction LR
        JarArtifact["«artifact»<br/><b>CRSClient.jar</b>"]
        Comp["«component»<br/><b>CRS Client</b>"]
        ReqSvc["Required Interface:<br/><b>CRS Service</b>"]
        
        JarArtifact -.->|"«manifest»"| Comp
        Comp --- ReqSvc
    end
```

---

### 1.9.4 4. The Physical View (Deployment View)
- **Focus:** Maps the software elements onto the physical hardware infrastructure, computing nodes, and execution networks.
- **Constituents:** Physical servers, network routers, communication links (TCP/IP, HTTP), virtual machines, and cloud containers.
- **Primary Audience:** Deployment engineers, infrastructure architects, cloud/DevOps specialists, and network administrators.
- **Concrete Slide Example (Slide 22 of Lecture 2):** A **UML Deployment Diagram** illustrating multi-tier hardware hosting across `:Client`, `:Server`, and external `«component» DatabaseSystem`:

```mermaid
flowchart LR
    subgraph ClientNode["«device» :Client"]
        BrowserProc["«artifact» Browser"]
    end

    subgraph ServerNode["«device» :Server"]
        direction LR
        IntServer["«artifact» Internet Server"]
        AppServer["«artifact» Application Server"]
    end

    DBSystem["«component» DatabaseSystem"]

    ClientNode --- ServerNode
    ServerNode --- DBSystem
```

---

### 1.9.5 +1. The Use Case View (Scenario View)
- **Focus:** Bridges, harmonizes, and validates the four architectural views using concrete user requirements, scenarios, and operational workflows.
- **Constituents:** Actors, use cases, scenarios, and preconditions.
- **The Central "+1" Function:**
  - Serves as the unifying core that binds the four orthogonal views together.
  - Used during architectural reviews to validate whether the structures defined in the Logical, Process, Development, and Physical views correctly realize stakeholder functional and non-functional requirements.
- **Concrete Slide Example (Slide 23 of Lecture 2):** A **UML Use Case Diagram** of a `Library System`:

```mermaid
flowchart LR
    User["«actor» Library user"]
    Lib["«actor» Librarian"]

    subgraph LibraryBoundary["Library System"]
        UC1(["Register book loan"])
        UC2(["Register book return"])
        UC3(["Query book availability"])
        UC4(["Add new book"])
    end

    User --- UC1
    User --- UC2
    User --- UC3
    Lib --- UC1
    Lib --- UC2
    Lib --- UC3
    Lib --- UC4
```

---

## 1.10 Summary Comparison of Kruchten's 4+1 Views

| View Name | Primary Perspective | Core Artifacts & Elements | Primary Stakeholder Audience | Standard UML Diagrams |
| :--- | :--- | :--- | :--- | :--- |
| **Logical View** | Domain functionality & abstractions | Classes, objects, domain entities | System Designers, Business Analysts (End-user functionality) | Class, Object, State, Sequence, Communication Diagrams |
| **Process View** | Runtime concurrency & communication | Threads, processes, sync, IPC | Integrators, Performance Engineers | Activity, Control/Data Flow Charts |
| **Development View** | Codebase architecture & packaging | Packages, modules, COTS libraries | Programmers, Release Engineers | Package, Component Diagrams |
| **Physical View** | Hardware topography & hosting | Servers, VMs, networks, cloud nodes | DevOps, Infrastructure Specialists | Deployment Diagrams |
| **Use Case (+1) View**| User requirements validation | System use cases, actors, scenarios | End Users, Customers, Evaluators | Use Case Diagrams, Scenarios |


## 1.11 Foundations of Architectural Styles

> [!quote] G.K. Chesterton
> *"There is at the back of every artist’s mind, a pattern or type of architecture."*

As software engineers have constructed thousands of systems across diverse application domains, they have observed that certain structural design choices regularly produce solutions with superior, predictable properties. These recurring architectural patterns are formalized as **Architectural Styles**.

### 1.11.1 Formal Definition of an Architectural Style
An **architectural style** is a specialization of element and relation types, together with a set of constraints on how they can be configured and combined.

```mermaid
flowchart TD
    subgraph ArchStyleAnatomy["Anatomy of an Architectural Style"]
        direction TB
        C1["<b>1. Components:</b><br/>A set of computational or storage elements (e.g., databases, microservices, filters, computational modules) that perform specific functional duties."]
        C2["<b>2. Connectors:</b><br/>A set of interaction mechanisms (e.g., function calls, RPC, message queues, event buses, pipes) that enable communication, coordination, and data transfer."]
        C3["<b>3. Topological Constraints:</b><br/>A set of rules defining legal geometric topologies, allowed connections, layering hierarchies, and visibility restrictions."]
        C4["<b>4. Semantic Models:</b><br/>Underlying execution and mathematical models that permit architects to reason about the overall emergent behavior, quality attributes, and performance."]
    end
    C1 --- C2
    C2 --- C3
    C3 --- C4
```

---

## 1.12 Survey of Nine Foundational Architectural Styles

### 1.12.1 1. Client-Server Architecture
The **Client-Server** style partitions a distributed system into two primary cooperating entities: service requestors (**Clients**) and service providers (**Servers**), communicating across a network protocol.

```mermaid
flowchart LR
    subgraph ClientServer["Client-Server Architectural Style"]
        direction TB
        subgraph Clients["Client Tier (User Interface & Presentation)"]
            C1["Desktop App / Thick Client"]
            C2["Mobile App / Native Client"]
            C3["Web Browser / Thin Client"]
        end
        subgraph Server["Server Tier (Services & Data Storage)"]
            S1["Application / Web Server"]
            DB[("Central Database")]
            S1 <--> DB
        end
        Clients <==>|"Network Protocols (HTTP/REST, gRPC, TCP/IP)"| Server
    end
```

- **Topological Variants:**
  - *2-Tier:* Client directly communicates with the database server or application host.
  - *3-Tier:* Presentation Layer $\leftrightarrow$ Business Application Logic Layer $\leftrightarrow$ Database Storage Layer.
  - *N-Tier & Cloud Computing:* Scalable micro-tier topologies distributed across auto-scaling clusters, load balancers, and cloud data stores.
- **Architectural Benefits:**
  - **Centralized Data Management & Security:** Critical business rules and data stores reside in secure server environments.
  - **Separation of Concerns:** User interface evolution is decoupled from back-end transactional processing.
  - **Scalability:** Servers and clients can be scaled independently to accommodate growing workloads.
  - **Flexibility in Client Types:** Multiple heterogeneous clients (web, iOS, Android, IoT) consume identical back-end API contracts.
- **Representative Applications:** Distributed systems, e-commerce portals, core banking transaction engines, multiplayer network games.

---

### 1.12.2 2. Peer-to-Peer (P2P) Architecture
In contrast to the centralized hierarchy of client-server systems, the **Peer-to-Peer (P2P)** style structures a network where every participating node (**peer**) possesses symmetrical capabilities and responsibilities.

```mermaid
flowchart TD
    subgraph P2PTopology["Peer-to-Peer (P2P) Architectural Style"]
        direction LR
        P1["Peer Node 1<br/>(Client + Server)"] <-->|Direct Communication| P2["Peer Node 2<br/>(Client + Server)"]
        P2 <-->|Direct Communication| P3["Peer Node 3<br/>(Client + Server)"]
        P3 <-->|Direct Communication| P4["Peer Node 4<br/>(Client + Server)"]
        P4 <-->|Direct Communication| P1
        P1 <-->|Direct Communication| P3
    end
```

- **Core Architectural Mechanism:** Every computer functions concurrently as a *servent* (server + client), consuming services from others while actively contributing bandwidth, computational power, or storage to the network.
- **Architectural Benefits:**
  - **Extreme Decentralization:** Eliminates single points of failure; the network persists even if numerous nodes disconnect.
  - **High Fault Tolerance & Resilience:** Dynamic routing around unavailable nodes.
  - **Scalable Distributed Processing:** Total network bandwidth and processing capacity scale linearly with each joining peer.
- **Representative Applications:** Distributed file sharing (BitTorrent, IPFS), decentralized ledgers (Blockchain/Bitcoin), peer-to-peer real-time communication (WebRTC).

#### Client-Server vs. Peer-to-Peer Comparison
| Dimension | Client-Server Architecture | Peer-to-Peer Architecture |
| :--- | :--- | :--- |
| **Control & Governance** | Centralized authority on server hosts | Completely decentralized among autonomous nodes |
| **Node Roles** | Asymmetric (Clients request, Servers serve) | Symmetrical (Every peer is both consumer and provider) |
| **Bottlenecks** | Server and database capacity define limits | Bandwidth is distributed across all participating peers |
| **Cost & Infrastructure**| High server hosting and maintenance expenses | Infrastructure costs distributed across end-users |

---

### 1.12.3 3. Data-Centered Architecture (Repository / Blackboard)
The **Data-Centered** (or Repository) architectural style belongs to the Component-and-Connector (C&C) category. It positions a centralized persistent data store at the core of the system, accessed continuously by autonomous client components.

```mermaid
flowchart TD
    subgraph DataCentered["Data-Centered Architectural Style"]
        direction TB
        Store[("Centralized Data Store<br/>(Blackboard / Database / Repository)")]
        C1["Component 1<br/>(Data Ingestion / Sensor)"] -->|Write / Update| Store
        C2["Component 2<br/>(Analytics Engine)"] <-->|Read / Query / Mutate| Store
        C3["Component 3<br/>(Reporting Service)"] -->|Read / Poll| Store
        C4["Component 4<br/>(Alerting System)"] <-->|Notification / Trigger| Store
    end
```

- **Core Architectural Mechanism:** Components communicate indirectly by mutating the shared data store rather than directly calling each other's APIs.
- **Architectural Benefits:**
  - **High Integrability:** New client components can be added to the ecosystem without modifying or notifying existing components.
  - **Data Independence:** Storage representations and consistency schemes are managed uniformly at the central store.
- **Representative Applications:** Compiler symbol-table architectures, Integrated Development Environments (IDEs sharing syntax trees), blackboard systems for artificial intelligence speech recognition.

---

### 1.12.4 4. Event-Driven Architecture (EDA)
**Event-Driven Architecture (EDA)** centers around the detection, production, transmission, and reaction to state changes termed **Events**. Components communicate asynchronously by emitting and consuming events rather than through synchronous, blocking request-response cycles.

```mermaid
flowchart LR
    subgraph EDATopology["Event-Driven Architecture (EDA): Streams & Overlapping Roles (Slide 8)"]
        direction LR
        subgraph Producers["Event Producers (May write to multiple streams)"]
            P1["Producer 1"]
            P2["Producer 2"]
        end
        subgraph Streams["Streams (Channels for conveying events)"]
            direction TB
            St1[("Stream 1")]
            St2[("Stream 2")]
            St3[("Stream 3")]
        end
        subgraph Consumers["Event Consumers (May read from multiple streams)"]
            C1["Consumer 1"]
            C2["Consumer 2"]
            CP["Consumer | Producer<br/>(Overlapping Role in Same App)"]
        end
        P1 -->|Produce Event| St1
        P2 -->|Produce Event| St1
        P2 -->|Produce Event| St2
        St1 -->|Consume Event| C1
        St1 -->|Consume Event| CP
        St2 -->|Consume Event| CP
        St2 -->|Consume Event| C2
        CP -->|Produce Event| St3
    end
```

- **Stream & Topic Routing Nuances (Lecture 3, Slides 8–9):**
  - **Streams** act as persistent channels for conveying events; producers may write to multiple streams, consumers may read from multiple streams, and a single application may act simultaneously as both **Consumer and Producer**.
  - Inside an **Event Broker**, events are partitioned into **Topics** (`TOPIC 01`, `TOPIC 02`, ...); consumers explicitly send `SUBSCRIBE TOPIC` registrations to receive only relevant event streams.
- **Domain Applications (Slide 8):** E-commerce, IoT, financial services, logistics and supply chain, social media, and healthcare.

#### The Four Core Components of EDA
1. **Event:** A significant, time-stamped record of a state change or historical occurrence (e.g., `OrderPlaced`, `TemperatureExceededThreshold`).
2. **Event Producer:** The component that detects a domain occurrence, serializes it into an event message, and publishes it to the infrastructure (e.g., UI, sensor).
3. **Event Broker:** The intermediary message-oriented middleware (MOM) that ingests, persists, filters, and routes events to subscribers (e.g., Apache Kafka, RabbitMQ, AWS Lambda).
4. **Event Consumer:** The service, function, or worker that subscribes to specific event channels, parses incoming messages, and executes business logic.

#### Retail and E-Commerce Case Study (Event Mesh, Slide 10)
In a modern retail ecosystem, decoupled event producers emit domain events into a **Network of Event Brokers (Event Mesh)**, which ingests, filters, and routes them to subscribing consumers that react in real time and may emit subsequent events:

```mermaid
flowchart TD
    subgraph Producers["Event Producers (Purchases, Inquiries, Actions)"]
        direction LR
        Mob["Mobile Application<br/>(Stock Inquiry, New Order)"]
        POS["Point-of-Sale System<br/>(Return, New Order)"]
        Web["eCommerce Website<br/>(Shipping Inquiry, New Order)"]
    end

    Mesh["<b>Network of Event Brokers (Event Mesh)</b><br/>Ingests, filters, and routes events to subscribing consumers"]

    subgraph Consumers["Event Consumers (Subscribe to Relevant Events)"]
        direction LR
        Fin["Finance<br/>(Subscribes: New Order, Return)"]
        Wh["Warehouse Database<br/>(Subscribes: New Order, Stock Inquiry)"]
        CS["Customer Service<br/>(Subscribes: Stock Inquiry, Shipping Inquiry)"]
    end

    Mob -->|"Stock Inquiry / New Order"| Mesh
    POS -->|"Return / New Order"| Mesh
    Web -->|"Shipping Inquiry / New Order"| Mesh
    Mesh -->|"New Order / Return"| Fin
    Mesh -->|"New Order / Stock Inquiry"| Wh
    Mesh -->|"Stock Inquiry / Shipping Inquiry"| CS
```

---

### 1.12.5 5. Layered Pattern Architecture
The **Layered Architecture** belongs to the Module type pattern family. It partitions system modules into stacked horizontal layers, where each layer provides a cohesive set of services through a well-defined public interface.

```mermaid
flowchart TD
    subgraph LayeredPattern["Strict Layered Architecture Pattern"]
        direction TB
        L1["Presentation Layer<br/>(UI Views, Web Forms, CLI Controllers)"]
        L2["Application / Functional Service Layer<br/>(Workflow orchestration, Screen navigation)"]
        L3["Business Logic / Domain Rules Layer<br/>(Domain models, validation algorithms, policy enforcement)"]
        L4["Application Core Layer<br/>(Core algorithms, customization hooks, execution engine)"]
        L5["Database / Persistence Layer<br/>(ORM, SQL repositories, connection pools, indexes)"]
        L1 ==>|Calls / Uses| L2
        L2 ==>|Calls / Uses| L3
        L3 ==>|Calls / Uses| L4
        L4 ==>|Calls / Uses| L5
    end
```

- **Benefits (Slide 11):** Separation of concerns, modularity, and maintainability.
- **Standard Web Application Example:** Presentation layer (UI), business logic layer, and data access layer (also frequently drawn as concentric layered rings: *User interface layer* [outermost] $\to$ *Application layer* $\to$ *Utility layer* $\to$ *Core layer* [innermost]).
- **Governing Constraint:** A layer is only allowed to access services provided by the layer immediately below it (in *strict* layering) or any lower layer (in *relaxed* layering). Higher layers never depend on implementation details of lower layers.
- **Enterprise Resource Planning (ERP) Case Study:**
  - *User Interaction Layer:* Screens, forms, dynamic menus, accounting reports.
  - *Functionality Layer:* Module navigation, screen sequencing, data input capture.
  - *Business Rules Layer:* Domain policies (e.g., *"If an employee is registered into HR and Payroll, inject an introductory safety course into their training dashboard"*).
  - *Application Core Layer:* Core framework code, extension hooks, custom plugin interfaces.
  - *Database Layer:* Relational tables, transaction logs, indexes.

---

### 1.12.6 6. Service-Oriented Architecture (SOA)
**Service-Oriented Architecture (SOA)** is an enterprise Component-and-Connector (C&C) style where business capabilities are encapsulated as discrete, self-contained, loosely coupled software components called **Services**.

```mermaid
flowchart TD
    subgraph SOATopology["Enterprise Service-Oriented Architecture (SOA)"]
        direction TB
        ESB["Enterprise Service Bus (ESB) / Integration Backbone"]
        S_Order["Order Management Service"] <-->|SOAP / WSDL / XML| ESB
        S_Inv["Inventory Service"] <-->|SOAP / WSDL / XML| ESB
        S_Pay["Payment Gateway Service"] <-->|SOAP / WSDL / XML| ESB
        S_CRM["Legacy CRM System"] <-->|Adapter| ESB
    end
```

- **Core Architectural Mechanism:** Services communicate over a centralized communication platform termed the **Enterprise Service Bus (ESB)**, which performs protocol translation, message transformation, and routing.
- **Architectural Benefits:** High service reusability across disparate enterprise applications, allowing heterogeneous legacy systems to interface seamlessly.

#### Enterprise Architectural Transformation: Before SOA vs. After SOA
Slide 14 of Lecture 3 demonstrates the structural revolution brought by SOA across enterprise IT landscapes:

```mermaid
flowchart TD
    subgraph BeforeSOA["Before SOA: Closed - Monolithic - Brittle"]
        direction TB
        subgraph MonolithApps["Application-Dependent Business Functions"]
            direction LR
            AF1["<b>Service Scheduling</b><br/>• Check Customer Status<br/>• Determine Availability"]
            AF2["<b>Order Processing</b><br/>• Check Customer Status<br/>• Determine Product Availability<br/>• Verify Customer Credit<br/>• Order Status Tracking"]
            AF3["<b>Account Management</b><br/>• Calculate Shipping Charges<br/>• Order Status Tracking<br/>• Check Credit"]
        end
        
        subgraph DataSilos["Siloed Data Repositories"]
            direction LR
            D_Mkt["Marketing"]
            D_Sales["Sales"]
            D_CRM["CRM"]
            D_Fin["Finance"]
            D_DW["Data Warehouse"]
            D_Ext["External Partner"]
        end

        AF1 -.->|Tangled Point-to-Point Links| DataSilos
        AF2 -.->|Tangled Point-to-Point Links| DataSilos
        AF3 -.->|Tangled Point-to-Point Links| DataSilos
    end
```

```mermaid
flowchart TD
    subgraph AfterSOA["After SOA: Shared Services - Collaborative - Interoperable - Integrated"]
        direction TB
        
        subgraph CompositeApps["Composite Applications (Composed Business Processes)"]
            direction LR
            CA_Order["Order Processing Workflow"]
            CA_Acct["Account Management Portal"]
            CA_Sched["Service Scheduling System"]
        end

        subgraph ReusableServices["Reusable Business Services Layer"]
            direction LR
            S_Inv["Create Invoice"]
            S_Cust["Check Customer Status"]
            S_Ord["Check Order Status"]
            S_Cred["Check Credit"]
            S_Stock["Check Inventory"]
            S_Gen["Shared Utility Services"]
        end

        subgraph SharedData["Unified Enterprise Data Repositories"]
            direction LR
            R_Mkt["Marketing"]
            R_Sales["Sales"]
            R_CRM["CRM"]
            R_Fin["Finance"]
            R_DW["Data Warehouse"]
            R_Ext["External Partner"]
        end

        CompositeApps ==>|Service Orchestration| ReusableServices
        ReusableServices ==>|Standard Data Access Connectors| SharedData
    end
```

---

### 1.12.7 7. Microservice Architecture
**Microservice Architecture** refines and evolves SOA by decomposing an application into a suite of small, autonomous, independently deployable services organized strictly around business capabilities that interact via APIs.

```mermaid
flowchart LR
    subgraph MicroserviceTopology["Microservice Architecture for eCommerce App (Slide 15)"]
        direction LR
        subgraph Clients["Client Apps"]
            Mob["Mobile"]
            Sys["System (Web)"]
        end
        subgraph Entry["Routing & Storefront"]
            API_GW["API Gateway"]
            SF["Storefront Web App"]
        end
        subgraph Services["Autonomous Business Services"]
            AccSvc["Account Service"]
            InvSvc["Inventory Service"]
            ShipSvc["Shipping Service"]
        end
        subgraph Databases["Database-per-Service"]
            AccDB[("Account Database")]
            InvDB[("Inventory Database")]
            ShipDB[("Shipping Database")]
        end

        Mob --> API_GW
        Sys --> SF
        API_GW --> AccSvc
        API_GW --> InvSvc
        SF --> AccSvc
        SF --> InvSvc
        SF --> ShipSvc
        AccSvc --> AccDB
        InvSvc --> InvDB
        ShipSvc --> ShipDB
    end
```

- **Key Differentiator:** Unlike monolithic systems or traditional SOA with shared databases, each microservice owns its private database (**Database-per-Service** pattern), preventing shared database coupling.
- **Architectural Properties (Slide 15):**
  - **Loosely Coupled & Highly Maintainable:** Changes to one service's internal logic or schema do not break peer services.
  - **Highly Testable:** Small, bounded service contracts enable isolated automated unit and contract testing.
  - **Independently Deployable:** Services can be upgraded, deployed, or rolled back independently without touching the rest of the application.
  - **Organized Around Business Capabilities & Polyglot Engineering:** Each microservice can be authored in the programming language, framework, and data store best suited to its domain problem.

#### Architectural Evolution: Monolithic vs. Service-Oriented vs. Microservices
Slide 16 of Lecture 3 illustrates the historical progression across the three primary application architectures:

```mermaid
flowchart LR
    subgraph Mono["1. Monolithic Architecture"]
        direction TB
        M_UI["User Interface"]
        M_AC["Access Control"]
        M_BL["Business Logic"]
        M_DL["Data Layer"]
        M_DB[("Single Central Database")]
        M_UI --> M_AC --> M_BL --> M_DL --> M_DB
    end

    subgraph SOA_Arch["2. Service-Oriented Architecture"]
        direction TB
        SOA_UI["Clients<br/>(Web / Mobile / App)"]
        subgraph ESB_Bus["Enterprise Service Bus (ESB)"]
            ESB_Msg["Messaging & Transport"]
            ESB_Sec["Security & Transform"]
        end
        SOA_S1["Order Service"]
        SOA_S2["Payment Service"]
        SOA_DB[("Shared DB Cluster")]
        SOA_UI --> ESB_Bus
        ESB_Bus --> SOA_S1
        ESB_Bus --> SOA_S2
        SOA_S1 --> SOA_DB
        SOA_S2 --> SOA_DB
    end

    subgraph Micro_Arch["3. Microservice Architecture"]
        direction TB
        MS_UI["Client Applications"]
        MS_GW["API Gateway"]
        subgraph MS_Cluster["Autonomous Microservices"]
            direction LR
            subgraph uS1["μS 1"]
                S1_C["Logic"]
                S1_D[("DB 1")]
                S1_C --- S1_D
            end
            subgraph uS2["μS 2"]
                S2_C["Logic"]
                S2_D[("DB 2")]
                S2_C --- S2_D
            end
            subgraph uS3["μS 3"]
                S3_C["Logic"]
                S3_D[("DB 3")]
                S3_C --- S3_D
            end
        end
        MS_UI --> MS_GW
        MS_GW --> uS1
        MS_GW --> uS2
        MS_GW --> uS3
    end

    Mono ==>|Evolution| SOA_Arch ==>|Evolution| Micro_Arch
```

#### Comparative Analysis: Layered Pattern vs. SOA vs. Microservices
| Dimension | Layered Pattern | Service-Oriented Architecture (SOA) | Microservice Architecture |
| :--- | :--- | :--- | :--- |
| **Architecture Scope** | Single application / Monolith | Enterprise-wide multi-system integration | Fine-grained single application decomposition |
| **Data Storage** | Centralized single database | Shared database or legacy repositories | **Database-per-Service** (strict isolation) |
| **Communication** | In-memory function/method calls | Enterprise Service Bus (ESB), SOAP/XML | Lightweight APIs (HTTP/REST, gRPC), Kafka |
| **Deployment Unit** | Single monolithic build package | Coarse-grained enterprise services | Independently deployable microservices |

---

### 1.12.8 8. Data Flow Architecture (Pipe-and-Filter)
In the **Data Flow** architectural style, the system treats processing as a progressive transformation of a data stream through a sequence of discrete computational components.

```mermaid
flowchart LR
    subgraph PipeAndFilter["Pipe-and-Filter Architectural Style (Parallel Branches & Feedback, Slide 17)"]
        direction LR
        InStream((Input)) --> F1["Filter 1"]
        F1 -->|Pipe| F2["Filter 2"]
        F2 -->|Pipe| F3A["Filter 3A"]
        F2 -->|Pipe| F3B["Filter 3B"]
        F2 -->|Pipe| F3C["Filter 3C"]
        F3A -->|Pipe| F4A["Filter 4A"]
        F3C -->|Pipe| F4C["Filter 4C"]
        F4A -->|Pipe| F5_Top["Filter 5 (Merge Output)"]
        F3B -->|Pipe| F5_Top
        F4C -->|Pipe| F5_Top
        F4C -->|Pipe| F5_Bot["Filter 6 (Secondary Output)"]
        F4C -->|"Feedback Pipe"| F_FB["Feedback Filter"]
        F_FB -->|"Loop Pipe"| F3C
        F5_Top --> Out1((Output 1))
        F5_Bot --> Out2((Output 2))
    end
```

- **Filters:** Independent processing components that consume input data streams, perform mathematical or string manipulations, and emit transformed output data streams. Filters share no state with other filters.
- **Pipes:** Unidirectional conduits that buffer and transmit data streams from the output port of one filter to the input port of the next.
- **Representative Applications:** UNIX command line pipelines (`cat log.txt | grep ERROR | awk '{print $2}' | sort | uniq -c`), media transcoding engines, big data ETL (Extract-Transform-Load) pipelines.

---

### 1.12.9 9. Main Program and Subprogram Architecture
The **Main Program and Subprogram** style is the classical, hierarchical call-and-return structure that dominated early procedural software development.

```mermaid
flowchart TD
    subgraph CallAndReturn["Main Program / Subprogram Architecture (Slide 18)"]
        direction TB
        Main["Main program"]
        C1["Controller subprogram 1"]
        C2["Controller subprogram 2"]
        C3["Controller subprogram 3"]
        A1["Application subprogram 1"]
        A2["Application subprogram 2"]
        A3["Application subprogram 3"]
        A4["Application subprogram 4"]
        A5["Application subprogram 5"]
        A6["Application subprogram 6"]
        A7["Application subprogram 7"]

        Main --- C1
        Main --- C2
        Main --- C3
        C1 --- A1
        C1 --- A2
        C2 --- A3
        C2 --- A4
        C3 --- A5
        C3 --- A6
        A5 --- A7
        A6 --- A7
    end
```

- **Control Hierarchy:** A single root program ("Main") orchestrates execution by sequentially invoking subprograms, passing data through parameters, and receiving returned values upon completion. Subprograms in turn call lower-level subroutines.

---

## 1.13 Synthesis: Structures, Views, and Styles

```mermaid
flowchart TD
    subgraph ArchSummary["The Triad of Architectural Concepts"]
        direction TB
        S["<b>Structure</b><br/>The actual software/hardware elements as they exist in reality."]
        V["<b>View</b><br/>A documented representation of a structure for stakeholders."]
        ST["<b>Style</b><br/>A recurring pattern of elements, relations, and constraints."]
        S <==>|Documented As| V
        ST ==>|Provides Templates For| S
    end
```

1. **Architects Design Structures:** The tangible software architecture consists of concrete code units, executing processes, and network topologies.
2. **Architects Document Views:** Because no single diagram can represent all facets of a system, architects create specialized views (e.g., Kruchten's 4+1) targeting specific stakeholder questions.
3. **Architectural Styles Provide Proven Templates:** When designing structures, architects apply established styles (Client-Server, Layered, EDA, Microservices) to systematically achieve desired quality attributes.

> [!important] Practical Summary of Architecture Views (Lecture 3, Slide 21)
> - **Different views address different concerns** (static modifiability vs. runtime performance vs. hardware topology).
> - **Not all views are necessary** for every project; select only the views that answer critical stakeholder questions.
> - **Significant effort is needed to maintain concurrent views**, especially as the software system evolves over time.

---

# Topic 2: Software Architecture Styles

> [!abstract] Learning Outcomes (Topic 2)
> By the end of this topic, students should be able to:
> 1. Understand modules as the basis of standard architectural views.
> 2. Outline the information required for documenting module views.
> 3. Explain common architectural styles in the module, component-and-connector, and allocation categories.

## 2.1 Foundations of Module Views

### 2.1.1 Overview and Elements of Module Views
In software architecture documentation, it is virtually impossible to complete the architectural description of any non-trivial system without at least one **Module View**. Recall two foundational definitions (Lecture 4, Slide 5):
- **Architectural Style:** A specialization of element and relation types, together with a set of constraints on how they can be used.
- **View:** A representation of a structure.

> [!info] Definition: Module, Responsibility, and Properties
> - **Module:** An implementation unit of software that provides a coherent set of responsibilities (e.g., a package, class, source file, namespace, or subsystem).
> - **Responsibility:** A general statement about an architecture element and what it is expected to contribute to the architecture.
> - **Properties:** Important information associated with each module and the relationships among the modules plus constraints (e.g., responsibilities, visibility, interfaces, revision histories).
> - **Style Examples:** Decomposition, Uses, and Layered styles.

> [!note] Style-Specific Aggregation & Decomposition Criteria (Slide 8)
> Modules can be aggregated and decomposed according to criteria specific to the chosen style—for example, the **Layered style** aggregates modules via the `allowed-to-use` relation, whereas the **Generalization style** aggregates modules based on shared commonality.

```mermaid
flowchart TD
    subgraph ModuleViewAnatomy["The Four Pillars of Module Views"]
        direction TB
        M1["<b>Elements:</b><br/>Modules and Subsystems exhibiting coherent responsibilities."]
        M2["<b>Properties:</b><br/>Documented attributes: responsibilities, visibility, interfaces, revision histories."]
        M3["<b>Relations:</b><br/>Static associations: <i>is-part-of</i>, <i>depends-on</i>, <i>is-a</i>, <i>allowed-to-use</i>."]
        M4["<b>Constraints:</b><br/>Topological and structural rules: acyclic graphs, single-parent rules, layer boundaries."]
    end
```

#### Modules vs. Subsystems
When documenting module structures, architects distinguish between standard modules and larger aggregated units termed **Subsystems**:
- **A Subsystem:**
  1. Carries out a functionally cohesive subset of the overall system's mission.
  2. Possesses the architectural capability to be executed independently.
  3. Can be developed, tested, and deployed incrementally by a dedicated team.

> [!tip] Case Study: The Mars Exploratory Robot (Slide 21)
> In the architecture of a **Mars Exploratory Robot**:
> - **Navigation, Motion, Power Management, Communication, and Monitoring** are classified as **Subsystems** because they perform autonomous, cohesive missions essential to the robot's overall exploration purpose.
> - **Utility libraries** (along with *interprocess communication* and *device drivers*) are an aggregation of modules with coherent functionality, but they are **not** classified as a subsystem because they lack the ability to operate independently to do work recognizably part of the overall system's purpose.
>
> ```mermaid
> flowchart TD
>     subgraph MarsRobot["Mars Exploratory Robot: Subsystems vs. Shared Libraries"]
>         direction TB
>         subgraph Subsystems["Subsystems (Mission-Cohesive & Independently Executable)"]
>             direction LR
>             Nav["Navigation"]
>             Mot["Motion"]
>             Pow["Power Management"]
>             Com["Communication"]
>             Mon["Monitoring"]
>         end
>         Util["utility libraries"]
>         IPC["interprocess communication"]
>         Drv["device drivers"]
>         Subsystems --> Util --> IPC --> Drv
>     end
> ```

---

### 2.1.2 Relations in Module Views
Module views depict three foundational static relations:

```mermaid
flowchart TD
    subgraph ModuleRelations["The Three Foundational Module Relations"]
        direction TB
        R1["<b>1. Is-Part-Of:</b><br/>Defines a part-whole relationship between a submodule (the part) and an aggregate module (the whole). In its most general form, simply indicates aggregation.<br/><i>Primary relation in the Decomposition Style.</i>"]
        R2["<b>2. Depends-On:</b><br/>Defines a dependency where Module A requires Module B; logical associations between classes (e.g., in UML class diagrams) also depict a dependency.<br/><i>Primary relation in the Uses and Layered Styles.</i>"]
        R3["<b>3. Is-A:</b><br/>Defines a generalization/specialization relationship where a child module specializes a general parent module (inheritance is a special case).<br/><i>Primary relation in the Generalization Style.</i>"]
    end
```

#### Module Interface Encapsulation and Visibility Constraints
Slide 10 of Lecture 4 illustrates **Figure 1.1**, formalizing the two primary mechanisms by which an aggregate parent module controls interface exposure and information hiding:

```mermaid
flowchart TD
    subgraph Figure1_1["Figure 1.1: Module Interface Encapsulation Mechanisms"]
        direction LR
        
        subgraph Opaque["(a) Opaque Interface Encapsulation"]
            direction TB
            Int_C1["Interface C.1 (Public)"]
            Int_C2["Interface C.2 (Public)"]
            subgraph ModC_A["Aggregate Module C"]
                direction LR
                subgraph ModA["Submodule A"]
                    Int_A1["Interface A.1 (Hidden)"]
                    Int_A2["Interface A.2 (Hidden)"]
                end
                subgraph ModB["Submodule B"]
                    Int_B1["Interface B.1 (Hidden)"]
                    Int_B2["Interface B.2 (Hidden)"]
                    Int_B3["Interface B.3 (Hidden)"]
                end
            end
            Int_C1 --- ModC_A
            Int_C2 --- ModC_A
        end

        subgraph Transparent["(b) Interface Pass-Through / Delegation"]
            direction TB
            subgraph ModC_B["Aggregate Module C"]
                direction LR
                subgraph ModA_T["Submodule A"]
                    Int_A_Exposed["Interface A.1 (Exposed to Parent)"]
                end
                subgraph ModB_T["Submodule B"]
                    Int_B_Exposed["Interface B.1 (Exposed to Parent)"]
                    Int_B_Hidden["Interface B.2 (Hidden)"]
                end
            end
            Int_PubA["Exposed Public Interface (from A)"] --- Int_A_Exposed
            Int_PubB["Exposed Public Interface (from B)"] --- Int_B_Exposed
        end
    end
```

- **Pattern (a) - Opaque Interface Encapsulation:** Aggregate Module $C$ exposes its own distinct public interface contracts, completely concealing the internal interfaces of submodules $A$ and $B$. Callers interact purely with $C$, achieving complete information hiding.
- **Pattern (b) - Interface Pass-Through (Delegation):** Aggregate Module $C$ selectively promotes and exposes a subset of the internal interfaces of submodules $A$ and $B$ as its own public interface, allowing external callers direct access to specified submodule services while keeping others encapsulated.

---

### 2.1.3 Usages of Module Views
Module views serve six critical engineering functions across the system lifecycle (Lecture 4, Slide 11):
1. **Blueprint for Source Code Construction:** Provides programmers with the direct organizational blueprint for codebases, directories, and package structures.
2. **Planning Incremental Development:** Identifies dependency subsets so teams can deliver working increments step-by-step.
3. **Work Assignment, Implementation Schedules, and Budget:** Serves as the primary unit of work breakdown, allowing managers to assign modules to squads and estimate schedules and budgets.
4. **Impact and Change Analysis:** Enables architects to trace ripple effects when an interface or responsibility undergoes modification.
5. **Requirements Traceability:** Maps functional requirements directly to implementing code packages.
6. **Explaining System Functionality & Architecture:** Accelerates onboarding of new engineers by explaining both the codebase structure and the functionality of the system.

> [!warning] The Critical Limitation of Module Views (Slide 14)
> Module views **CANNOT** be used to evaluate runtime quality attributes such as **performance**, **reliability**, latency, throughput, concurrency, or hardware deadlock. Because module views are static partitions of code, reasoning about runtime behavior requires mapping module views onto **Component-and-Connector (C&C)** and **Allocation** views.

---

### 2.1.4 Notations for Documenting Module Views
Module views are documented using three standard notations:
- **Informal Box Notations:** Boxes depicting modules nested inside larger boxes, or connected with labeled association arrows.
- **Unified Modeling Language (UML):** Representing modules as UML Packages (`ModuleA`, `ModuleB`), Classes (`Class1`–`Class4`, `SuperClass`), or Components, with dependency arrows (`<<use>>`), composition diamonds (`is-part-of`), associations (`0..1`, `1`), and generalization arrows (`is-a`).
- **Dependency Structure Matrix (DSM):** A square matrix whose rows and columns represent modules; a non-empty cell $(i, j)$ signifies that Module $i$ depends on Module $j$, enabling algorithmic detection of cyclic dependencies.

#### Example: UML Notations for Module Views (Lecture 4, Slide 13)
```mermaid
flowchart LR
    subgraph ModA["«package» ModuleA"]
        direction TB
        subgraph ModA1["«package» ModuleA1"]
            C1["Class1<br/>-classVariable, -variable<br/>+classMethod(), +method()"]
        end
        ModA2["«package» ModuleA2"]
    end

    subgraph ModB["«package» ModuleB"]
        direction TB
        subgraph ModB1["«package» ModuleB1"]
            C2["Class2<br/>+classVariable, +variable, +constantVariable<br/>+method(), +classMethod()"]
        end
        subgraph ModB2["«package» ModuleB2"]
            C3["Class3<br/>+classVariable, +variable, +constantVariable<br/>+classMethod(), +method()"]
            C4["Class4<br/>+variable<br/>+method()"]
            Sup["SuperClass<br/>+variableSuper<br/>+methodSuper()"]
            C3 -->|"0..1 +class4 (1)"| C4
            C3 -->|is-a| Sup
        end
    end

    ModA1 -.-> ModB1
    ModA2 -.-> ModB2
    C1 -->|"+class2 (0..1)"| C2
    C2 -->|"+class3 (0..1)"| C3
    C2 -->|is-a| Sup
```

---

## 2.2 The Six Important Module Styles

Software architecture formalizes six distinct styles within the module category:

```mermaid
flowchart TD
    subgraph SixModuleStyles["The Six Module Architectural Styles"]
        direction TB
        MS1["1. Decomposition Style (is-part-of)"]
        MS2["2. Uses Style (depends-on / uses)"]
        MS3["3. Generalization Style (is-a / inheritance)"]
        MS4["4. Layered Style (allowed-to-use)"]
        MS5["5. Aspects Style (cross-cutting concerns)"]
        MS6["6. Data Model Style (static entity schemas)"]
    end
```

---

### 2.2.1 1. The Decomposition Style
The **Decomposition Style** partitions a software system into hierarchical units of implementation, detailing how overall system responsibilities are divided among submodules.

| Element | Specification |
| :--- | :--- |
| **Elements** | Modules and Submodules. |
| **Relations** | **Decomposition Relation** (a strict form of the `is-part-of` relation). The documentation should specify the criteria used to define the decomposition. |
| **Constraints** | 1. **Strictly Acyclic:** No loops or circular decompositions permitted.<br/>2. **Single-Parent Rule:** Every submodule belongs to exactly one parent module. |
| **Notations (Slide 17)** | • **Informal Notations:** Named boxes containing other named boxes.<br/>• **UML:** Nested module decomposition shown by nesting, with the aggregate module shown as a **package**. |
| **Usage** | Reasoning about code organization, planning team work assignments, and localizing modifications. |

#### Exercise: E-Learning System Decomposition (Slide 19)
- **Prompt:** An e-learning system allows students to access courses, view lessons, and take quizzes. It contains five core modules:
  1. **Course management** – manages the list of available courses and the details.
  2. **Lesson delivery** – provides the content of each lesson including videos, documents, or slides.
  3. **Quiz** – offers quizzes to assess students' understanding of each course.
  4. **User management** – handles profiles, logins, and roles (e.g., student, instructor).
  5. **Progress tracking** – tracks each student's progress through courses and lessons.
- **Instructions:** *(1)* Draw the system architectural diagram (Decomposition style); *(2)* Further decompose e-learning modules.

```mermaid
flowchart TD
    subgraph DecompStyle["Decomposition Style: E-Learning System Hierarchy"]
        direction TB
        EL["E-Learning System (Root Package)"]
        CM["Course Management Subsystem"]
        LD["Lesson Delivery Subsystem"]
        QZ["Quiz Subsystem"]
        UM["User Management Subsystem"]
        PT["Progress Tracking Subsystem"]

        EL --> CM
        EL --> LD
        EL --> QZ
        EL --> UM
        EL --> PT

        CM --> CM1["Course Catalog"]
        CM --> CM2["Enrollment Manager"]
        LD --> LD1["Video Streaming Engine"]
        LD --> LD2["Document/Slide Viewer"]
        QZ --> QZ1["Quiz Evaluation Engine"]
        QZ --> QZ2["Question Bank Repository"]
        UM --> UM1["Profile & Identity Manager"]
        UM --> UM2["Role & Access Controller"]
        PT --> PT1["Gradebook Analytics"]
        PT --> PT2["Milestone Tracker"]
    end
```

#### Case Study: The ATIA-M System Decomposition View
Slide 18 of Lecture 4 documents the enterprise decomposition hierarchy of the US Army Training Information Architecture - Migrated (ATIA-M) system (**Figures 2.2 & 2.3**):

```mermaid
flowchart TD
    subgraph ATIA_Top["Figure 2.2: Top-Level ATIA-M Decomposition View"]
        direction TB
        ATIA["«package»<br/><b>ATIA-M System</b>"]
        
        subgraph WinApps["«package» Windows apps (Thick Clients)"]
            direction LR
            CommonCode["Common code for thick clients"]
            TDDC["TDDC Windows app"]
            UTMC["UTMC Windows app"]
        end
        
        WebMods["«package»<br/>ATIA server-side Web modules"]
        JavaMods["«package»<br/>ATIA server-side Java modules"]
        
        ATIA --> WinApps
        ATIA --> WebMods
        ATIA --> JavaMods
    end
```

```mermaid
flowchart TD
    subgraph ATIA_Refined["Figure 2.3: Refinement of ATIA Server-Side Java Modules"]
        direction TB
        
        subgraph Subsystems["Core Enterprise Subsystems"]
            direction LR
            S_ADLSC["«subsystem»<br/>adlsc"]
            S_ITC["«subsystem»<br/>itc"]
            S_TDC["«subsystem»<br/>tdc"]
            S_CCS["«subsystem»<br/>CCS"]
        end

        subgraph JavaPackages["Functional Java Implementation Packages"]
            direction LR
            P_Ctrl["controller"]
            P_Biz["business"]
            P_Serv["servlet"]
            P_Util["utils"]
            P_Client["client"]
            P_Fac["facades"]
            P_Ent["entity"]
            P_Obj["objects"]
            P_Test["test"]
            P_Tag["taglibs"]
        end

        subgraph CCSSubmodules["Refinement of Subsystem CCS"]
            direction LR
            CCS_WS["webservice"]
            CCS_Port["portal"]
            CCS_Sec["security"]
            CCS_Com["common"]
        end

        S_CCS --> CCSSubmodules
    end
```

---

### 2.2.2 2. The Uses Style
The **Uses Style** models functional dependencies between modules, tracking which modules require the correct operation of other modules.

> [!info] The "Uses" Relation
> Module $A$ **uses** Module $B$ if and only if the correct functioning of $A$ depends on the presence of a correct implementation of $B$ to satisfy its specified requirements.

| Dimension | Specification (Lecture 4, Slide 23) |
| :--- | :--- |
| **Elements** | Modules (units of implementation). |
| **Relations** | **`uses`** (a specialization of `depends-on`). |
| **Constraints** | No hard topological limits; however, cyclic dependencies ($A \text{ uses } B \text{ uses } A$), broad fan-out, or long dependency chains severely degrade incremental delivery and test isolation. |
| **What It's For** | 1. **Planning incremental development** (identifying minimal buildable subsets).<br/>2. **Debugging and testing** (isolating faulty dependencies).<br/>3. **Gauging the effect of changes** (impact analysis across dependent modules). |

```mermaid
flowchart TD
    subgraph UsesTopology["The Uses Style: Incremental Subset Planning"]
        direction TB
        subgraph Subset0["Subset 0 (Base Kernel)"]
            M_Kernel["Security & Logging Kernel"]
        end
        subgraph Subset1["Subset 1 (Core Utilities)"]
            M_Data["Data Storage Accessor"]
        end
        subgraph Subset2["Subset 2 (Business Logic)"]
            M_Biz["Transaction Engine"]
        end
        M_Biz ==>|«use»| M_Data
        M_Data ==>|«use»| M_Kernel
    end
```

#### Notations for Documenting the Uses Style (Figure 2.7)
Slide 24 of Lecture 4 illustrates **Figure 2.7**, showing the progression from coarse-grained to fine-grained UML representations of uses relations:

```mermaid
flowchart TD
    subgraph Fig2_7["Figure 2.7: UML Representation Levels for the Uses Style"]
        direction LR
        
        subgraph LevelA["(a) Aggregate Package Uses"]
            direction LR
            Pkg_UI["User Interface"]
            Pkg_DA["Data Access"]
            Pkg_UI -.->|«use»| Pkg_DA
        end

        subgraph LevelB["(b) Submodule Internal Dependency"]
            direction LR
            subgraph Pkg_UI_B["User Interface"]
                SubA["Submodule A"]
                SubB["Submodule B"]
                SubC["Submodule C"]
                SubB -.->|«use»| SubC
            end
            Pkg_DA_B["Data Access"]
            SubB -.->|«use»| Pkg_DA_B
        end

        subgraph LevelC["(c) Explicit Interface Socket Binding"]
            direction LR
            subgraph Pkg_UI_C["User Interface"]
                C_ModB["Submodule B"]
                C_ModC["Submodule C"]
            end
            subgraph Pkg_DA_C["Data Access Module"]
                direction TB
                Int_Queries(("data queries"))
                Int_Admin(("admin"))
            end
            C_ModC -.->|«use»| Int_Queries
            C_ModB -.->|«use»| Int_Admin
        end
    end
```

#### The Dependency Structure Matrix (DSM)
Alongside UML, architects employ a square **Dependency Structure Matrix (DSM)** to rigorously analyze dependency structures and detect circular loops. A value of `1` in row $i$, column $j$ indicates that the module in column $j$ **uses** the module in row $i$:

| Used Module (Row) \ Using Module (Col) | `client` | `ejb` | `cc` | `god` | `restart` | `common` | `vo` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`client`** | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| **`ejb`** | **1** | 0 | 0 | **1** | 0 | 0 | 0 |
| **`cc`** | 0 | **1** | 0 | 0 | 0 | 0 | 0 |
| **`god`** | **1** | 0 | 0 | 0 | 0 | 0 | 0 |
| **`restart`** | 0 | 0 | 0 | **1** | 0 | 0 | 0 |
| **`common`** | **1** | **1** | 0 | 0 | 0 | 0 | 0 |
| **`vo`** | **1** | **1** | **1** | 0 | 0 | **1** | 0 |

> [!tip] DSM Architectural Analysis
> - Column `client` has `1`s in rows `ejb`, `god`, `common`, and `vo`, indicating that the client module depends directly on all four.
> - Row `vo` (Value Objects) is used by `client`, `ejb`, `cc`, and `common`, demonstrating that `vo` is a foundational shared data module at the base of the dependency tree.

#### Enterprise Case Study: ATIA-M Uses View (Figure 2.10)
Slide 25 of Lecture 4 presents **Figure 2.10**, showing the top-level uses dependencies of **ATIA-M**—a large Web-based, Java EE application that supports training in the U.S. Army, where C# thick clients communicate with server-side Java EE components using **Web services technology**:

```mermaid
flowchart TD
    subgraph ATIA_Uses["Figure 2.10: ATIA-M Top-Level Uses View"]
        direction TB
        
        subgraph WinAppsBox["Windows apps (C# Thick Clients)"]
            direction TB
            CommonThick["Common code for thick clients"]
            TDDCApp["TDDC Windows app"]
            UTMCApp["UTMC Windows app"]
            TDDCApp -.->|«use»| CommonThick
            UTMCApp -.->|«use»| CommonThick
        end

        WebMod["ATIA server-side Web modules"]
        JavaMod["ATIA server-side Java modules"]

        WinAppsBox -.->|«use»| WebMod
        WinAppsBox -.->|«use»| JavaMod
        WebMod -.->|«use»| JavaMod
    end
```

#### Incremental Development Planning Using the Uses View (Figure 2.6)
Slide 26 of Lecture 4 illustrates **Figure 2.6**, demonstrating how the Uses style enables engineering leaders to calculate the exact subset of code required for an incremental release:

```mermaid
flowchart TD
    subgraph IncrementalPlan["Figure 2.6: Incremental Release Planning for admin.client"]
        direction TB
        
        AdminClient["<b>admin.client</b><br/>(Target Release Module)"]
        
        subgraph RequiredSubset["Required Prerequisite Modules (Must Be Present & Verified)"]
            direction LR
            AdminCore["admin.core"]
            DAO["dao"]
            Util["util"]
        end

        subgraph OtherModules["Other Unrelated System Modules"]
            direction LR
            EStoreWeb["estore.webapp"]
            EStoreCore["estore.core"]
            WebShared["web::shared"]
            WebAccess["web::accessControl"]
        end

        AdminClient ==>|«use»| AdminCore
        AdminClient ==>|«use»| WebAccess
        AdminCore ==>|«use»| DAO
        AdminCore ==>|«use»| Util
        DAO ==>|«use»| Util

        EStoreWeb -.->|«use»| EStoreCore
        EStoreWeb -.->|«use»| WebShared
    end
```

> [!important] Release Rule Derived from Figure 2.6
> If the incremental project plan calls for delivering **`admin.client`** in the next sprint, the diagram proves that the deployment package **MUST** include:
> 1. `admin.client`
> 2. `admin.core` (directly used by `admin.client`)
> 3. `web::accessControl` (directly used by `admin.client`)
> 4. `dao` (used by `admin.core`)
> 5. `util` (used by `admin.core` and `dao`)
> 
> Modules `estore.webapp`, `estore.core`, and `web::shared` are completely omitted from the build, dramatically reducing verification scope and testing overhead.

---

### 2.2.3 3. The Generalization Style
The **Generalization Style** organizes modules according to their shared commonalities and domain variations using the `is-a` relationship.

| Dimension | Specification (Lecture 4, Slide 28) |
| :--- | :--- |
| **Elements** | Modules, with an optional **`abstract`** property indicating a module does not contain a complete implementation. |
| **Relations** | Specialization of `is-a`: **class inheritance**, **interface inheritance**, or **inheritance realization**. |
| **Constraints** | Multiple parents are allowed (*multiple inheritance*, although it is often considered a dangerous design approach). |
| **What It's For** | 1. Expressing inheritance in Object-Oriented Design (OOD).<br/>2. Incrementally describing evolution and extension.<br/>3. Supporting software reuse. |

#### UML Notations for the Generalization Style (Figures 2.12 & 2.13)
Slide 29 of Lecture 4 formalizes the two standard UML notations:
1. **Class Inheritance (Figure 2.12):** Depicted as a solid line with a closed, hollow arrowhead pointing toward the general parent. UML allows an ellipsis (`...`) in place of a submodule to indicate that a module has additional specialized descendants not shown.
2. **Interface Realization (Figure 2.13):** Depicted either as:
   - A dashed line with a closed hollow arrowhead directed from the implementing module to the `«interface»`.
   - A lollipop (ball-and-socket) symbol connected to the implementing module.

```mermaid
classDiagram
    class Shape {
        <<Abstract>>
        +draw()
        +getArea()
    }
    class Polygon {
        +int numberOfSides
    }
    class Circle {
        +float radius
    }
    class Spline {
        +Point controlPoints
    }
    Shape <|-- Polygon
    Shape <|-- Circle
    Shape <|-- Spline

    class Printable {
        <<Interface>>
        +printDocument()
    }
    class OrderConfirmation {
        +String orderId
        +printDocument()
    }
    Printable <|.. OrderConfirmation : realizes
```

#### Enterprise Case Study: The PetStore Application Generalization View (Figure 2.15)
Slide 30 of Lecture 4 presents **Figure 2.15**, illustrating how the PetStore enterprise web application organizes web controller events:

```mermaid
classDiagram
    class EventSupport {
        <<Package: waf::event>>
        +processEvent()
        +dispatch()
    }
    class EventResponse {
        <<Interface>>
        +getResponseStatus()
    }
    
    class CartEvent {
        +addItem()
        +removeItem()
    }
    class SignOnEvent {
        +username
        +credentials
    }
    class CustomerEvent {
        +customerId
    }
    class CreateUserEvent {
        +email
        +password
    }
    class OrderEvent {
        +orderTotal
    }
    class OrderEventResponse {
        +confirmationNumber
        +getResponseStatus()
    }

    EventSupport <|-- CartEvent
    EventSupport <|-- SignOnEvent
    EventSupport <|-- CustomerEvent
    EventSupport <|-- CreateUserEvent
    EventSupport <|-- OrderEvent
    EventResponse <|.. OrderEventResponse : realizes
```

#### Generalization Refactoring Exercise: LinenRegistrationForm (Slide 31)
Slide 31 of Lecture 4 presents an architectural exercise refactoring duplicate domain models into a clean Generalization hierarchy:

```mermaid
classDiagram
    note "BEFORE REFACTORING: Duplicate Attributes & High Coupling"
    class LinenRegistrationForm {
        +registerItems()
    }
    class BadInvoice {
        +UniqueID
        +Price
        +IssueDate
        +PaymentDate
        +Create()
        +Issue()
        +Pay()
    }
    class BadReceipt {
        +UniqueID
        +DueDate
        +Price
        -Weight
        +IssueDate
        +Create()
        +Issue()
        +ProvideToClerk()
    }
    class OrdersList {
        +orderRecords
    }

    LinenRegistrationForm --> BadInvoice
    LinenRegistrationForm --> BadReceipt
    BadReceipt --> OrdersList
```

```mermaid
classDiagram
    note "AFTER REFACTORING: Factored Document Superclass (Generalization Style)"
    class Document {
        <<Generalization Parent>>
        +UniqueID
        +Price
        +IssueDate
        +Create()
        +Issue()
    }
    class Invoice {
        +PaymentDate
        +Pay()
    }
    class Receipt {
        +DueDate
        -Weight
        +ProvideToClerk()
    }
    class LinenRegistrationForm {
        +registerItems()
    }
    class OrdersList {
        +orderRecords
    }

    Document <|-- Invoice : is-a
    Document <|-- Receipt : is-a
    LinenRegistrationForm --> Document : topological relation
    Receipt --> OrdersList : topological relation
```

> [!tip] Refactoring Analysis
> Attributes `UniqueID`, `Price`, `IssueDate` and operations `Create()`, `Issue()` are shared identically across `Invoice` and `Receipt`. Factoring them into the general `Document` superclass eliminates redundancy, isolates changes, and allows `LinenRegistrationForm` to bind generically to `Document`.

---

### 2.2.4 4. The Layered Style
The **Layered Style** is one of the most widely adopted module patterns in software engineering. Modules are grouped into a set of ordered layers, where each layer exposes a cohesive public interface.

> [!note] Partitioning Alone Is Not Layering (Lecture 4, Slide 33)
> Dividing software into arbitrary pie slices, parallel columns, or isolated clusters (Figure 2.16) does **not** constitute a layering. Layers must interact according to a **strict ordering relation**:
> - **Elements:** Layers—the description of each layer should define what modules the layer contains.
> - **Relations:** **`allowed-to-use`** (a specialization of generic `depends-on`); the design must define the layer usage rules (e.g., *a layer is allowed to use any lower layer*) and any **allowable exceptions**.
> - **What It's For (Slide 35):** Managing complexity and facilitating the communication of the code structure to developers.

```mermaid
flowchart TD
    subgraph LayeredConstraints["The Layered Style: Strict Allowed-to-Use Rules"]
        direction TB
        L4["Layer 4: Application User Interface"]
        L3["Layer 3: Business Workflow Services"]
        L2["Layer 2: Core Domain Logic"]
        L1["Layer 1: Platform & OS Abstraction"]

        L4 ==>|allowed-to-use| L3
        L3 ==>|allowed-to-use| L2
        L2 ==>|allowed-to-use| L1
    end
```

#### Fundamental Constraints of the Layered Style
1. **Complete Partitioning:** Every single piece of software in the system is assigned to exactly one layer.
2. **Minimum Layers:** The architecture must contain at least two layers.
3. **Unidirectional `Allowed-to-Use` Relation:** A layer may only use services in lower layers; **circular dependencies are strictly prohibited** (a lower layer can never call or depend upon a higher layer).

#### Architectural Benefits
- **Modifiability & Portability:** Swapping or refactoring an internal layer (e.g., replacing a SQL database with a NoSQL store in Layer 1) does not impact upper application layers as long as the public interface contract remains invariant.
- **Separation of Concerns:** Developers specialize within distinct layers (UI specialists in Layer 4, database engineers in Layer 1).

#### Case Study: Layer Structure of the UNIX System V Operating System
Slide 34 of Lecture 4 documents the classic two-realm layered architecture of **UNIX System V**:

```mermaid
flowchart TD
    subgraph UnixLayerArch["UNIX System V Layered Architecture"]
        direction TB
        
        subgraph UserLevel["User-Level Layer"]
            UserProg["User Programs"]
            Libraries["Standard System Libraries (libc)"]
            UserProg --> Libraries
        end

        subgraph SysCallBoundary["System Call Interface Layer"]
            SysCall["System Call Interface (open, read, fork, exec)"]
        end

        subgraph KernelLevel["Kernel-Level Layer"]
            direction LR
            
            subgraph FileSubsys["File Subsystem"]
                Buffer["Buffering Mechanism"]
                CharDev["Character Device Drivers"]
                BlockDev["Block I/O Device Drivers"]
                Buffer --> BlockDev
                Buffer --> CharDev
            end
            
            subgraph ProcSubsys["Process Control Subsystem"]
                IPC["Interprocess Communication (IPC)"]
                Sched["Scheduler"]
                MemMgmt["Memory Management"]
            end
        end

        subgraph HardwareLevel["Hardware Control Layer"]
            HW["Hardware Control & CPU Execution"]
        end

        UserProg ==> SysCall
        Libraries ==> SysCall
        SysCall ==> FileSubsys
        SysCall ==> ProcSubsys
        ProcSubsys <-->|Synchronization & Page Swapping| FileSubsys
        FileSubsys ==> HW
        ProcSubsys ==> HW
    end
```

#### UML Stereotyped Packages for Layered Designs (Figure 2.24)
Slide 36 of Lecture 4 presents **Figure 2.24**, illustrating how UML documents segmented layers:

```mermaid
flowchart TD
    subgraph Fig2_24["Figure 2.24: Documenting Segmented Layers in UML"]
        direction TB
        
        subgraph LayerA["«layer» A"]
            ModA_Dummy["Submodules of A"]
        end

        subgraph LayerB["«layer» B"]
            direction LR
            B1["«segment» B1"]
            B2["«segment» B2"]
            B3["«segment» B3"]
            B2 -.->|«allowed to use»| B3
        end

        subgraph LayerC["«layer» C"]
            ModC_Dummy["Submodules of C"]
        end

        LayerA -.->|«allowed to use»| LayerB
        LayerB -.->|«allowed to use»| LayerC
    end
```

> [!important] Segment Usage Rules
> In segmented layers, modules in Layer $A$ are allowed to use Layer $B$. Within Layer $B$, segment $B2$ is explicitly allowed to use segment $B3$, while segments $B1$ and $B2$ are prohibited from using each other unless explicitly declared in the architecture key.

---

### 2.2.5 Notational Variations and Geometry in Layered Architecture
Architects utilize five visual paradigms to convey distinct topological nuances in layered views:

```mermaid
flowchart LR
    subgraph LayeredNotations["Five Notational Variations for Layered Views"]
        direction TB
        N1["<b>1. Stack:</b> Standard horizontal boxes stacked vertically; downward geometric adjacency implies allowed-to-use."]
        N2["<b>2. Segmented Layers:</b> Horizontal layers subdivided into segments; clarifies whether sub-modules within the same layer can access each other."]
        N3["<b>3. Concentric Rings:</b> Innermost circle represents the lowest layer (Kernel); outermost ring represents the highest layer (UI/Clients)."]
        N4["<b>4. Layers with a Sidecar:</b> Specialized vertical box alongside the stack representing cross-cutting platform utilities (OS, Logging) accessible by all layers."]
        N5["<b>5. Size and Color:</b> Box dimensions convey relative code volume; colors identify team ownership or third-party imported dependencies."]
    end
```

#### Detailed Comparison: Stack vs. Concentric Rings vs. Sidecars (Slides 37–42)
1. **The Stack Paradigm (Figures 2.18 & 2.19):** Simplest and most common representation. Read strictly from top to bottom via geometric adjacency, though **arrows can also be used** to explicitly depict the `allowed-to-use` relation.
2. **Segmented Layers (Figure 2.20):** Often arises when a pre-existing set of units, such as **imported modules**, share the same `allowed-to-use` relation. In Figure 2.20 (`UI` [`Web UI`, `Rich Client`, `Command Line`] $\to$ `Business Logic` $\to$ `Data Access` [`Local Data Access`, `Remote Data Access`]), segments of the top layer are **not** allowed to use each other, whereas segments of the bottom layer (`Remote Data Access` $\to$ `Local Data Access`) **are** allowed. Because this is a frequent source of ambiguity, architects must consistently differentiate intra-layer usage rules.
3. **Concentric Rings Paradigm (Figure 2.21):**
   - Innermost ring = lowest foundational layer (e.g., Operating System Kernel); outermost ring = highest application layer.
   - A ring may be subdivided into **sectors** (meaning the same thing as a segmented layer).
   - *Equivalence Rule (Slide 40):* There is **no semantic difference** between a stack of rectangles and concentric rings, **except when segmented layers have restrictions on the `allowed-to-use` relation within the layer** (e.g., Figure 2.21's stack cannot accurately show which sectors may call one another, whereas a ring diagram captures multi-way geometric adjacency naturally).
4. **Layers with a Sidecar (Figures 2.22 & 2.23):** Layers placed on the side typically represent utility libraries or platform services (e.g., **OS, runtime environment**). The designer **must specify which usage rules pertain** (e.g., whether layers $A, B, C$ can use sidecar $D$, or vice versa, via an explicit key or annotation).
5. **Size and Color:** Box sizes and colors may encode relative module size, team ownership, or third-party status; **if they carry meaning, size and color must be explained in the key accompanying the layer diagram**.

```mermaid
flowchart LR
    subgraph SegmentedEx["Segmented Layers (Slide 38)"]
        direction TB
        subgraph UI_L["UI Layer (Top: No intra-layer calls)"]
            direction LR
            S1["Web UI"]
            S2["Rich Client"]
            S3["Command Line"]
        end
        BL_L["Business Logic"]
        subgraph DA_L["Data Access (Bottom: Intra-layer allowed)"]
            direction LR
            RDA["Remote Data Access"] -->|allowed-to-use| LDA["Local Data Access"]
        end
        UI_L -->|allowed-to-use| BL_L -->|allowed-to-use| DA_L
    end

    subgraph SidecarEx["Layers with Sidecar (Slide 41)"]
        direction LR
        subgraph StackABC["Application Stack"]
            direction TB
            LA["Layer A"] --> LB["Layer B"] --> LC["Layer C"]
        end
        SD["Sidecar D<br/>(OS / Runtime / Utility Libraries)"]
        StackABC -.->|"Usage rules per Key"| SD
    end
```

---

### 2.2.6 5. The Aspects Style
The **Aspects Style** models modules that encapsulate **cross-cutting concerns**—system requirements and functionalities that span across standard architectural boundaries—and defines how they bind to functional modules across the codebase.

```mermaid
flowchart TD
    subgraph TangledScattered["Traditional OOP: Code Tangling & Code Scattering"]
        direction TB
        subgraph Classes["Classes with Intermixed Concerns"]
            direction LR
            C_Acc["<b>Account</b><br/>• Business Logic<br/><i>• Access Control</i><br/><i>• Logging</i><br/><i>• Transaction Mgmt</i>"]
            C_Cust["<b>Customer</b><br/>• Business Logic<br/><i>• Access Control</i><br/><i>• Logging</i>"]
            C_ATM["<b>ATM</b><br/>• Business Logic<br/><i>• Access Control</i><br/><i>• Logging</i><br/><i>• Transaction Mgmt</i>"]
        end
    end

    subgraph AOP_Architecture["Aspect-Oriented Architecture (AOP)"]
        direction TB
        subgraph PureClasses["Pure Business Logic Classes"]
            direction LR
            P_Acc["Account (Business Only)"]
            P_Cust["Customer (Business Only)"]
            P_ATM["ATM (Business Only)"]
        end
        subgraph AspectModules["Modularized Aspect Modules"]
            direction LR
            A_Sec["«aspect»<br/><b>AccessControl</b>"]
            A_Log["«aspect»<br/><b>Logging</b>"]
            A_Tx["«aspect»<br/><b>TransactionManagement</b>"]
        end
        AspectModules -.->|"Weaving Process (Compile/Load/Runtime)"| PureClasses
    end

    TangledScattered ==>|Refactored via Aspects Style| AOP_Architecture
```

#### Specification Table of the Aspects Style
| Dimension         | Specification                                                                                                                                                                                                     |
| :---------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Overview**      | Depicts aspect modules that implement cross-cutting concerns and specifies how they are bound to other modules in the software system.                                                                            |
| **Elements**      | **Aspect:** A specialized module that encapsulates the implementation of a cross-cutting concern (e.g., security, logging, caching, transaction boundaries).                                                      |
| **Relations**     | **Crosscuts:** A binding relation that links an aspect module to the target modules affected by the cross-cutting logic.                                                                                          |
| **Constraints**   | 1. An aspect can crosscut one or more regular modules as well as other aspect modules.<br/>2. An aspect that crosscuts itself may trigger **infinite recursion**, depending on the target runtime implementation. |
| **What It's For** | 1. Modeling cross-cutting concerns in Object-Oriented Design (OOD).<br/>2. Substantially enhancing **modifiability** and maintainability by isolating orthogonal policies.                                        |

#### Code Tangling vs. Code Scattering
In standard Object-Oriented Programming (OOP), modules designed to represent cohesive domain entities inevitably become contaminated by non-functional requirements:
- **Code Tangling:** Occurs when a single class or module contains code addressing multiple distinct concerns simultaneously (e.g., an `Account` class interleaves deposit/withdrawal math with database transaction rollbacks and security audit trails).
- **Code Scattering:** Occurs when the implementation of a single concern is duplicated and dispersed across numerous independent modules (e.g., access control verification checks copy-pasted across `Account`, `Customer`, and `ATM`).

**Aspect-Oriented Programming (AOP)** directly complements OOP. The cross-cutting logic is factored out of domain classes and isolated into dedicated **aspects**, placed in one or more **aspect views** that contain information to bind each aspect module to the target modules. The language compiler or runtime engine executes a **weaving process** that transparently injects the aspect's advice into the target execution join-points.

#### Documenting Aspects in UML (Figures 2.33 & 2.34)
Documenting aspects using standard UML—**especially when the target implementation platform supports AOP** (Lecture 5, Slide 6)—poses visual challenges because drawing explicit `crosscuts` dependency arrows from one aspect to dozens of target classes produces unreadable "spaghetti" diagrams. Architects resolve this using two standard conventions:
1. **Stereotyped Classes (Figure 2.33):** Aspects are modeled as UML classes adorned with the stereotype `«aspect»` (e.g., `«aspect» TransactionManagement`, `«aspect» Internationalization`).
2. **Comment-Based Binding Specifications (Figure 2.34):** Instead of connecting dependency lines to every target class, architects attach a UML note/comment box to the aspect specifying pattern-matching predicates (pointcut expressions) that characterize which modules are crosscut:
   - *Example 1:* Attached to `«aspect» TransactionManagement`: `"Crosscuts calls to any operation within an EJB that contains the @transactional annotation"`.
   - *Example 2:* Attached to `«aspect» Internationalization`: `"Crosscuts any calls to the Locale library"`.

```mermaid
flowchart TD
    subgraph AspectUML["Documenting Aspects in UML (Figures 2.33 & 2.34)"]
        direction LR
        subgraph Fig234_Tx["TransactionManagement Aspect"]
            ATx["«aspect»<br/>TransactionManagement"]
            NTx["Note: Crosscuts calls to any operation<br/>within an EJB that contains the<br/>@transactional annotation"]
            ATx -.- NTx
        end
        subgraph Fig234_I18n["Internationalization Aspect"]
            AI18n["«aspect»<br/>Internationalization"]
            NI18n["Note: Crosscuts any calls to<br/>the Locale library"]
            AI18n -.- NI18n
        end
    end
```

#### Enterprise Case Study: The IkeWiki System Architecture
**IkeWiki** is a semantic wiki application implemented in Java EE using the Spring Framework and Google Web Toolkit (GWT). Its architecture employs the Aspects style to enforce separation of concerns across four mission-critical aspects:

```mermaid
flowchart TD
    subgraph IkeWikiAspects["IkeWiki Semantic Wiki: Aspects Architecture View"]
        direction TB
        
        subgraph AspectPkg["com.ikaru.ikewiki.aspects"]
            A_Tx["«aspect»<br/><b>TransactionManagement</b><br/>+checkStatusAndCloseTransaction()"]
            A_Ex["«aspect»<br/><b>ExceptionHandling</b>"]
            A_Auth["«aspect»<br/><b>AuthorizationCheck</b>"]
            A_Enf["«aspect»<br/><b>Enforcement</b>"]
        end

        subgraph Note_Tx["Binding Rule: TransactionManagement"]
            N_Tx["Crosscuts all public methods of all classes<br/>with suffix 'ServiceImpl' AND any method<br/>annotated with @transactional"]
        end

        subgraph Note_Ex["Binding Rule: ExceptionHandling"]
            N_Ex["Crosscuts:<br/>• All public methods of classes with suffix 'ServiceImpl'<br/>• handleRequest() of Spring Controller classes<br/>• run() method of all threads"]
        end

        subgraph Note_Auth["Binding Rule: AuthorizationCheck"]
            N_Auth["Crosscuts any method annotated with<br/>@privilegedAccess"]
        end

        subgraph Note_Enf["Binding Rule: Enforcement"]
            N_Enf["Compile-time declarations to detect points in<br/>code that violate layered design or coding policies"]
        end

        subgraph Helpers["Utility & Infrastructure Dependencies"]
            H_Ex["com.ikaru.ikewiki.util<br/><b>IkewikiExceptionHandler</b><br/>+handleExceptionInService()<br/>+handleExceptionInThread()"]
            H_GWT["org.gwtwidgets.server.spring<br/><b>ServletUtils</b>"]
            E_User["com.ikaru.ikewiki.user<br/>«entity» <b>User</b>"]
        end

        A_Tx --- N_Tx
        A_Ex --- N_Ex
        A_Auth --- N_Auth
        A_Enf --- N_Enf

        A_Ex ==>|«use»| H_Ex
        A_Auth ==>|«use»| H_GWT
        A_Auth ==>|«use»| E_User
    end
```

1. **TransactionManagement:** Automatically intercepts incoming requests, verifies transaction status, commits valid operations, and initiates rollbacks upon exceptions, releasing database resources cleanly.
2. **ExceptionHandling:** Traps unhandled runtime errors across service implementations, UI controllers, and worker threads; logs incidents to persistent storage, dispatches emergency emails to operators, and delivers user-friendly error dialogs.
3. **AuthorizationCheck:** Intercepts invocations targeting methods annotated with `@privilegedAccess`, inspecting the active `User` session against access control lists via `ServletUtils`.
4. **Enforcement:** A specialized architectural aspect that does not provide runtime functional logic; rather, it performs compile-time static inspections to detect illegal imports or calls that violate strict layered boundaries.

---

### 2.2.7 6. The Data Model Style
The **Data Model Style** describes the static structure of persistent and runtime information in terms of **data entities**, their internal attributes, and the **logical relationships** that govern them.

#### Specification Table of the Data Model Style
| Dimension | Specification |
| :--- | :--- |
| **Overview** | Formalizes the organization of data entities, attributes, primary keys, and relational associations across system data stores. |
| **Elements** | **Data Entity:** An abstraction representing a persistent or business-relevant informational entity (e.g., `Customer`, `Order`, `Inventory`). Properties include Entity Name, Data Attributes, Primary Key (`id`), and Access Control Rules. |
| **Relations** | 1. **Cardinality Associations:** One-to-One ($1:1$), One-to-Many ($1:N$), and Many-to-Many ($M:N$) relationships.<br/>2. **Generalization / Specialization:** `is-a` hierarchies among data entities.<br/>3. **Aggregation:** Converts a relationship into a composite aggregate entity. |
| **Constraints** | **Elimination of Functional Dependencies:** Uncontrolled transitive dependencies must be eliminated through relational database normalization (e.g., 3NF, BCNF) to prevent update anomalies. |
| **What It's For** | 1. Defining the authoritative structure of data across applications and databases.<br/>2. Performing change-impact analysis when schemas evolve.<br/>3. Enforcing data integrity, avoiding data redundancy, and eliminating update anomalies. |

#### Notation Comparison: Crow's Foot ERD vs. UML Class Diagrams
Architects express data models using two predominant graphical notations:

```mermaid
erDiagram
    EMPLOYEE ||--o{ DEPENDENT : "has identifying"
    EMPLOYEE }|--o| DEPARTMENT : "assigned to non-identifying"
    
    EMPLOYEE {
        string emp_id PK
        string name
        string ssn
        string dept_id FK
    }
    DEPARTMENT {
        string dept_id PK
        string dept_name
    }
    DEPENDENT {
        string dependent_id PK
        string emp_id FK
        string relation
    }
```

```mermaid
classDiagram
    class Employee {
        <<entity>>
        +String empId [PK]
        +String name
        +String ssn
    }
    class Department {
        <<entity>>
        +String deptId [PK]
        +String deptName
    }
    class Dependent {
        <<entity>>
        +String dependentId [PK]
        +String relation
    }

    Employee "1..*" --> "0..1" Department : belongs to
    Employee "1" *--> "0..*" Dependent : has
```

| Dimension | Crow's Foot ERD Notation | UML Class Diagram Notation |
| :--- | :--- | :--- |
| **Entity Representation** | Rectangular boxes (standard entity); rounded boxes (weak entity). | Stereotyped class boxes (`«entity»`). |
| **Primary Keys** | Explicitly marked in the top compartment (or prefixed with `PK`). | Formatted with stereotype tags (`{id}` or `[PK]`). |
| **Cardinality Symbols** | Graphic symbols at line endpoints: `||` (Exactly 1), `o|` (Zero or 1), `>|` (One or more), `>o` (Zero or more). | Textual multiplicity bounds at association ends: `1`, `0..1`, `1..*`, `0..*`. |
| **Identifying Relations** | Solid line = Identifying (child entity is existence-dependent and shares PK); Dashed line = Non-identifying. | Composition diamond (`*--`) denotes identifying lifecycle dependence; simple association arrow denotes non-identifying. |

#### Case Studies: PetShop Application & Library Domain Model (Lecture 5, Slides 11–12)
1. **The PetShop Application Data Model (Figure 2.45):**
   - A web store that **keeps a catalogue of pets and takes purchase orders from registered web users**, where the majority of functionality consists of retrieving, creating, or updating the data elements shown in the data model.
   - Core entities & relations (`Supplier`, `Category`, `Product`, `Item`, `Inventory`, `CartItem`, `User`, `Order`, `LineItem`, `OrderStatus`):

```mermaid
erDiagram
    SUPPLIER ||--o{ ITEM : supplies
    CATEGORY ||--o{ PRODUCT : classifies
    PRODUCT ||--o{ ITEM : defines
    ITEM ||--|| INVENTORY : tracks
    ITEM ||--o{ CARTITEM : "added to"
    USER ||--o{ CARTITEM : owns
    USER ||--o{ ORDER : places
    ORDER ||--|{ LINEITEM : contains
    ITEM ||--o{ LINEITEM : "ordered in"
    ORDER ||--o{ ORDERSTATUS : "has status"
```

2. **The Library Domain Model (Slide 12):**
   - Organizes abstract `Book` descriptions (ISBN, `name`, `subject`, `overview`, `publisher`, `publicationDate`, `lang`) separate from physical circulating copies (`Book Item` with `barcode`, `tag` RFID, `isReferenceOnly`, `numberOfPages`, `format`, `borrowed`, `loanPeriod`, `dueDate`, `isOverdue`).
   - Models `Author` (`wrote`), `Account` (`borrowed` `0..12`, `reserved` `0..3`, `AccountState`: Active/Frozen/Closed), `Library` (holds `Book Item`s and `Account`s), `Catalog` (`records` `Book Item`s and uses `Search` / `Manage` interfaces), `Patron` (uses `Search`), and `Librarian` (uses `Search` and `Manage`).

```mermaid
classDiagram
    class Book {
        <<abstract>>
        +ISBN : String
        +name : String
        +subject : String
        +lang : String
    }
    class BookItem {
        <<entity>>
        +barcode : String
        +tag : RFID
        +format : Format
        +isOverdue : Boolean
    }
    class Author {
        +name : String
        +birthDate : Date
    }
    class Account {
        <<entity>>
        +number : id
        +opened : Date
        +state : AccountState
    }
    class Library {
        +name : String
        +address : Address
    }
    class Catalog
    class Patron {
        +name : FullName
        +address : Address
    }
    class Librarian {
        +name : FullName
        +position : String
    }
    class Search {
        <<interface>>
    }
    class Manage {
        <<interface>>
    }

    Book <|-- BookItem
    Book "1..*" -- "1..*" Author : wrote
    BookItem "0..12" -- Account : borrowed
    BookItem "0..3" -- Account : reserved
    Library o-- "*" BookItem
    Library "1" -- "*" Account : accounts
    Catalog "1" -- "*" BookItem : records
    Patron -- Account : account
    Patron ..> Search : uses
    Librarian ..> Search : uses
    Librarian ..> Manage : uses
    Catalog ..> Search
    Catalog ..> Manage
```

---

### 2.2.8 Architectural Critique: Flowcharts vs. Architectural Views
Slide 13 of the curriculum presents a critical diagnostic exercise: *"What is wrong with this flowchart?"*

```mermaid
flowchart TD
    Start(["Start"]) --> L1[/"Log Sources (Network devices, cloud services, applications)"/]
    L1 --> L2[/"Data Preprocessing (Logstash, AWS Lambda)"/]
    L2 --> L3[/"Input to Machine Learning"/]
    L3 --> L4[/"Threat Detection"/]
    L4 -->|Yes| L5[/"Rule-Based Validation"/]
    L5 --> L6[/"Alert Generation"/]
    L6 --> L7[/"Visualization"/]
    L4 -.->|"No (Omitted Branch)"| L7
    L7 --> L8[/"Continuous Learning"/]
    L8 --> End(["End"])
```

#### Diagnostic Breakdown of Architectural Errors:
1. **Conflating Algorithms with Architecture:** A flowchart depicts sequential procedural control flow and programmatic execution steps. It is **NOT** a software architecture view. Software architecture specifies elements, relations, public interfaces, and properties—not step-by-step conditional scripts.
2. **Misuse of Flowchart Geometric Notations:** The diagram depicts processing components (e.g., Logstash, AWS Lambda, Machine Learning models) inside **parallelograms** (which standard flowchart syntax reserves strictly for User Input / Output operations), rather than process rectangles or component nodes.
3. **Broken Decision Semantics:** The decision step `"Threat Detection"` has a `"Yes"` branch proceeding to `"Rule-Based Validation"`, but the `"No"` branch is completely omitted or merges ambiguously downstream, leaving execution semantics undefined.
4. **Failure to Depict Architectural Connectors and Views:** The diagram fails to state whether communication is synchronous RPC, asynchronous message queuing (Kafka), or shared storage; nor does it indicate whether it represents a Module, Component-and-Connector, or Allocation structure.

---

### 2.2.9 Comprehensive Summary Matrix of the Six Module Styles

The six module styles address complementary static structural concerns across software systems, collectively providing a **blueprint for the source code and the data model** (Lecture 5, Slides 14–15). In particular, the **Data Model** style is essential for improving **performance** and modifiability in **data-centric systems**, while the **Aspects** view is particularly useful when the implementation uses **AOP**:

| Module Style | Primary Element | Primary Relation | Core Topological Constraints | Primary Architectural Quality / Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Decomposition** | Modules & Submodules | **`is-part-of`** (hierarchical decomposition) | Strictly acyclic; single-parent rule (each submodule belongs to exactly one parent). | Work breakdown structures, project management, code repository organization, modifiability. |
| **Uses** | Modules | **`depends-on`** / **`uses`** (correctness dependency) | Acyclic preferred; cyclic dependencies impede subsetting and unit testing. | Incremental development subsets, high-assurance unit testing, change-impact analysis. |
| **Generalization** | Modules (Abstract & Concrete) | **`is-a`** (generalization / inheritance) | Directed acyclic graphs; single or multiple inheritance (managing diamond inheritance). | Software reuse, domain commonality exploitation, polymorphic extensibility. |
| **Layered** | Layers (groups of cohesive modules) | **`allowed-to-use`** (unidirectional downward) | Strict partitioning; minimum 2 layers; circular dependencies strictly forbidden. | Portability, modifiability, technology swapping, separation of concerns. |
| **Aspects** | Aspects & Functional Modules | **`crosscuts`** (join-point binding) | Aspects can crosscut regular and aspect modules; self-crosscutting can cause infinite loops. | Encapsulating cross-cutting concerns, eliminating code tangling and scattering, maintainability. |
| **Data Model** | Data Entities & Attributes | **Associations** ($1:1, 1:N, M:N$), **`is-a`**, **Aggregation** | Normalization required (eliminating functional dependencies and update anomalies). | Database schema design, data integrity, avoiding redundancy, data change-impact analysis. |

---


## 2.3 Foundations of Component-and-Connector (C&C) Views

### 2.3.1 Overview and Nature of C&C Views
While module views capture the static compile-time organization of code into packages and classes, they cannot represent the system in motion. A **Component-and-Connector (C&C) View** depicts the runtime execution architecture—the dynamic behavior, active components, and interaction pathways of an executing software system.

```mermaid
flowchart TD
    subgraph CC_Fundamentals["Foundations of Component-and-Connector Views"]
        direction TB
        E1["<b>1. Components:</b><br/>Principal runtime execution units & data stores.<br/>Expose <b>ports</b> to the outside world."]
        E2["<b>2. Connectors:</b><br/>Interaction pathways mediating communication & control.<br/>Expose <b>roles</b> that components fulfill."]
        R1["<b>3. The Single Relation: Attachment</b><br/>Binds a component's <b>port</b> to a connector's <b>role</b>.<br/>Defines the runtime execution topology."]
        P1["<b>4. Runtime Properties:</b><br/>Throughput, latency, concurrency, connection limits,<br/>local vs. remote protocols, cryptographic security."]
        E1 --- R1
        E2 --- R1
        R1 --- P1
    end
```

### 2.3.2 The Constituent Elements: Components and Connectors
1. **Components:**
   - Units of runtime software behavior and persistent storage.
   - A component's architectural description defines its computational responsibilities, the services it provides, and the external dependencies it requires to execute.
   - *Representative Examples:* Active OS processes, running daemon threads, client applications, web application servers, message brokers, and database engines.
   - *Interaction Boundary:* Components expose **ports**. A port represents a discrete point of interaction (an interface) through which data and control flow into and out of the component.
2. **Connectors:**
   - Architectural mechanisms that coordinate, mediate, and facilitate interaction between components.
   - Connectors govern data flow, control transfer, communication protocols, information streaming, and shared storage access.
   - *Representative Examples:* Remote Procedure Calls (RPC), synchronous REST/HTTP invocations, TCP/IP sockets, Unix pipes, asynchronous message queues (JMS, AMQP), and database connection pools (JDBC/ODBC).
   - *Interaction Boundary:* Connectors expose **roles**. A role defines the expected interface and behavioral protocol that a connected component port must fulfill (e.g., a *request* role, a *reply* role, a *data-in* role, a *listen* role).

---

### 2.3.3 The Single Foundational Relation: Attachment
In C&C views, there is **only one foundational structural relation**: the **Attachment Relation**.

> [!info] The Attachment Relation
> The **attachment relation** specifies how the **ports** of components are hooked to the **roles** of connectors.
> 
> $$\text{Component Port} \xleftrightarrow{\quad\text{Attachment}\quad} \text{Connector Role}$$
> 
> Attachment lays out the exact computational topology of the executing software system. Components never attach directly to other components; all interactions are mediated through connectors.

---

### 2.3.4 Properties of C&C Views
Every architectural element in a C&C view must be documented with explicit properties to guide **implementation and configuration** of components and connectors and to support downstream engineering analysis (Lecture 6, Slide 10):
- **Name and Quality Attribute Types:** Every component and connector should have an explicit **name** and **quality attribute type** to assist analysis.
- **Performance & Dependability Analysis Properties:** Properties required for quantitative and qualitative evaluation, including **reliability**, **performance** (latency, throughput, port capacity), **resource requirements**, **functionality**, and **security**.

---

### 2.3.5 Usages and Core Questions Answered by C&C Views
C&C views provide system architects and developers with the primary vehicle for reasoning about runtime qualities—supporting both **qualitative and quantitative analysis** of properties (such as performance, reliability, and security)—and are **normally associated with behavior documentation** (Lecture 6, Slides 8 & 11). The combination of C&C diagrams and supporting documents provides an essential vehicle for communicating the architect's design intent:

> [!tip] Core Architectural Questions Answered by C&C Views:
> 1. *What are the major executing components and how do they interact at runtime?*
> 2. *What are the major shared data stores and where do communication bottlenecks exist?*
> 3. *Which parts of the system are replicated for high availability or load balancing?*
> 4. *How does data progress through the pipeline from inputs to outputs?*
> 5. *Which components execute concurrently across independent threads or processing nodes?*
> 6. *Can the system's runtime topology change dynamically during execution, and if so, under what constraints?*

---

### 2.3.6 UML Notations for Component-and-Connector Views
Documenting C&C views in UML 2.0 relies on **UML Component Diagrams** and **Composite Structure Diagrams**:

```mermaid
flowchart LR
    subgraph UML_CC_Notation["UML 2.0 Component-and-Connector Notations"]
        direction LR
        subgraph Comp1["Component A"]
            P1["Port<br/>(Square)"]
            Prov["Provided Interface<br/>(Lollipop / Ball)"]
            P1 --- Prov
        end

        subgraph Comp2["Component B"]
            P2["Port<br/>(Square)"]
            Req["Required Interface<br/>(Socket / Cup)"]
            P2 --- Req
        end

        Prov <==>|"Assembly Connector<br/>(Ball-and-Socket)"| Req
    end
```

- **Ports:** Small square boxes drawn on the component boundary representing distinct interaction points.
- **Provided Interfaces:** Depicted as "lollipops" (balls) indicating services the component supplies to the environment.
- **Required Interfaces:** Depicted as "sockets" (half-circles/cups) indicating external services the component demands from peers.
- **Connectors:**
  - **Assembly Connectors:** Wire a provided lollipop directly into a required socket between two components at the same abstraction level.
  - **Delegation Connectors:** Directed arrows routing internal component ports up to the enclosing subsystem's external port boundary.

#### Enterprise Case Study: WebStore, Warehouses, and Accounting Subsystems (Slide 12)
Slide 12 of Lecture 6 presents a comprehensive UML Component Diagram featuring internal structure compartments, ports, delegation connectors, and ball-and-socket assembly connectors across three major subsystems:

```mermaid
flowchart TD
    subgraph WebStoreSubsys["«subsystem» WebStore"]
        direction TB
        Port_PS["Port: ProductSearch"]
        Port_OS["Port: OnlineShopping"]
        Port_US["Port: UserSession"]
        
        subgraph WS_Internal["Internal Structure Compartment"]
            C_Search[":SearchEngine"]
            C_Cart[":Shopping Cart"]
            C_Auth[":Authentication"]
        end

        Port_PS -->|Delegation Connector| C_Search
        Port_OS -->|Delegation Connector| C_Cart
        Port_US -->|Delegation Connector| C_Auth
        C_Cart <==>|Assembly Connector: UserSession| C_Auth
    end

    subgraph WarehousesSubsys["«subsystem» Warehouses"]
        direction TB
        Port_SI["Port: SearchInventory"]
        Port_MI["Port: ManageInventory"]
        
        subgraph WH_Internal["Internal Structure Compartment"]
            C_Inv[":Inventory"]
        end

        Port_SI -->|Delegation Connector| C_Inv
        Port_MI -->|Delegation Connector| C_Inv
    end

    subgraph AccountingSubsys["«subsystem» Accounting"]
        direction TB
        Port_MO["Port: ManageOrders"]
        Port_MC["Port: ManageCustomers"]
        
        subgraph AC_Internal["Internal Structure Compartment"]
            C_Orders[":Orders"]
            C_Cust[":Customers"]
        end

        Port_MO -->|Delegation Connector| C_Orders
        Port_MC -->|Delegation Connector| C_Cust
        C_Orders <==>|Assembly Connector: ManageCustomers| C_Cust
    end

    C_Search <==>|Assembly Connector: Search Inventory| Port_SI
    C_Cart <==>|Assembly Connector: Manage Orders| Port_MO
    C_Orders -.->|Required Interface Dependency| Port_MI

```

---

### 2.3.7 Primary Presentation Case Study: Banking Runtime Architecture
Slide 7 of the curriculum illustrates a classic C&C primary presentation for a high-availability banking transaction system:

```mermaid
flowchart TD
    subgraph BankingRuntime["Banking System Runtime C&C View"]
        direction TB
        
        subgraph ClientTier["Client Layer"]
            C_Teller["Client Teller 1<br/>(Windows Application)"]
        end

        subgraph ServerTier["Server Layer"]
            S_Main["Account Server - Main<br/>(FTX Server Daemon)"]
            S_Backup["Account Server - Backup<br/>(FTX Server Daemon)"]
        end

        subgraph StorageAdmin["Data & Administration"]
            DB[("Account Database<br/>(Data Store)")]
            Admin["Administrative Component<br/>(Database Application)"]
        end

        C_Teller ==>|"Client-Server Connector (Request/Reply)"| S_Main
        C_Teller -.->|"Client-Server Connector (Failover)"| S_Backup
        S_Main <==>|"Publish-Subscribe Connector (State Sync)"| S_Backup
        S_Main ==>|"Database Access Connector (Transactional Read/Write)"| DB
        S_Backup ==>|"Database Access Connector (Transactional Read/Write)"| DB
        Admin ==>|"Database Access Connector (Schema/Audit Access)"| DB
    end
```

- **Components:** `Client Teller 1`, `Account Server-Main`, `Account Server-Backup`, `Account Database`, and `Administrative Component`.
- **Three Distinct Connectors:**
  1. **Client-Server Connectors:** Mediate synchronous request/reply calls over TCP sockets, allowing concurrent teller clients to query account balances.
  2. **Publish-Subscribe Connectors:** Distribute asynchronous state changes and transaction logs between the active main server and standby backup server.
  3. **Database Access Connectors:** Enforce authenticated, ACID-compliant transactional reading, writing, and locking against the persistent relational store.

---

## 2.4 Taxonomy and The Four Major C&C Style Families

Software architecture formalizes four major style families within the Component-and-Connector category:

```mermaid
flowchart TD
    Generic["Generic C&C Style"]
    
    Generic --> CR["1. Call-Return Family"]
    Generic --> DF["2. Data Flow Family"]
    Generic --> EB["3. Event-Based Family"]
    Generic --> Rep["4. Repository Family"]

    CR --> CS["Client-Server Style"]
    CR --> P2P["Peer-to-Peer Style"]
    CR --> SOA["Service-Oriented Architecture (SOA)"]
    CS --> MultiTier["Multi-Tier Client-Server"]

    DF --> Batch["Batch Sequential"]
    DF --> PF["Pipe-and-Filter Style"]
    PF --> Pipeline["Pipeline"]
    PF --> UnixPF["UNIX Pipe-and-Filter"]

    EB --> PubSub["Publish-Subscribe Style"]
    EB --> P2P_Msg["Point-to-Point Messaging"]
    EB --> SOA

    Rep --> SharedData["Shared Data Style"]
    Rep --> Blackboard["Blackboard Style"]
```

---

## 2.5 1. Call-Return Styles

### 2.5.1 Architectural Principles of Call-Return
In the **Call-Return** family of styles:
1. Components interact through **synchronous invocation** provided by target components.
2. The invoking component passes execution control and data parameters across a connector.
3. The calling component blocks (waits) while the recipient executes; upon completion, control and return values flow back to the caller.

---

### 2.5.2 The Client-Server Style
The **Client-Server Style** is a specialized call-return style representing a computational model where server components provide services invoked by client components.

#### Specification Table of the Client-Server Style
| Dimension | Specification |
| :--- | :--- |
| **Overview** | Asymmetric computational model where clients request services and servers fulfill them. |
| **Elements** | 1. **Client Component:** Invokes services exposed by servers.<br/>2. **Server Component:** Listens for and fulfills service requests.<br/>3. **Request/Reply Connector:** Mediates interactions; possesses two distinct roles: a **request role** and a **reply role**. |
| **Relations** | **Attachment Relation:** Associates client service-request ports with the connector's request role, and server-reply ports with the connector's reply role. |
| **Constraints** | 1. Clients are connected to servers through **request/reply connectors**.<br/>2. Clients initiate communication; servers respond.<br/>3. Components are organized into tiers (2-tier, 3-tier, multi-tier). |
| **Properties** | Server port concurrency limits, maximum invocation rates, whether **clients and/or servers can be introduced dynamically**, local vs. remote transport, and TLS encryption. |
| **What It's For** | 1. Promoting **modifiability and reuse** by factoring common business logic into centralized server components.<br/>2. Improving **scalability and availability** through server replication and load balancing.<br/>3. Rigorous analysis of system dependability, throughput, and network security. |

---

### 2.5.3 Enterprise Case Study: ATM Banking Network
Slide 19 details an industrial ATM banking architecture organized according to the Client-Server style:

```mermaid
flowchart TD
    subgraph ATM_Architecture["ATM Banking System Client-Server C&C View"]
        direction TB

        subgraph Servers["Server Tier (FTX Server Daemons)"]
            S_Auth["Bank Transaction Authorizer Server"]
            S_Mon["ATM Monitoring Server"]
            S_Rec["ATM Reconfiguration Server"]
        end

        subgraph Clients["Client Tier (ATM OS/2 & Windows Processes)"]
            C_Main["ATM Main Process<br/>(OS/2 Client)"]
            C_Upd["Reconfigure & Update Process<br/>(OS/2 Client)"]
            C_Stat["Monitoring Station Program<br/>(Windows App)"]
        end

        C_Main ==>|"TCP Socket Connector (Request/Reply)"| S_Auth
        C_Main ==>|"TCP Socket Connector (Request/Reply)"| S_Mon
        C_Upd ==>|"TCP Socket Connector (Request/Reply)"| S_Mon
        C_Upd ==>|"TCP Socket Connector (Request/Reply)"| S_Rec
        C_Stat ==>|"TCP Socket Connector (Request/Reply)"| S_Mon
        C_Stat ==>|"TCP Socket Connector (Request/Reply)"| S_Rec
    end
```

- Each client process maintains distinct service-request ports attached via TCP socket connectors to specialized server daemon ports.
- Transaction authorization is separated from telemetry monitoring and remote software updates, isolating failures in monitoring from affecting cash dispensing.

---

### 2.5.4 Service-Oriented Architecture (SOA) Style
The **Service-Oriented Architecture (SOA) Style** bridges both Call-Return and Event-Based paradigms, enabling service users to discover and invoke service providers across heterogeneous networks through standardized, published interfaces.

#### Specification Table of the SOA Style
| Dimension | Specification |
| :--- | :--- |
| **Overview** | Distributed components expose coarse-grained business capabilities via standardized network contracts, enabling seamless cross-platform interoperability. |
| **Elements** | 1. **Component Types:** Service Consumers, Service Providers, and Infrastructure Components (Enterprise Service Bus [ESB], Service Registries, Orchestration Servers).<br/>2. **Connector Types:** Synchronous call-return connectors (SOAP over HTTP, REST over HTTPS) and asynchronous messaging connectors (JMS, WS-Addressing). |
| **Relations** | Attachment of a service call port to a published service endpoint role. |
| **Constraints** | **Bidirectional Roles:** A service provider may concurrently act as a service consumer toward upstream services. |
| **Properties** | Service latency, availability SLAs, transaction costs, and protocol bindings (WSDL, OpenAPI). |
| **What It's For** | Unifying distributed enterprise systems across disparate operating platforms and internet domains, enabling dynamic reconfiguration and workflow orchestration. |

---

### 2.5.5 Enterprise Case Study: The Adventure Builder Travel System
Slides 22–23 detail the **Adventure Builder** travel reservation platform, posing a key diagnostic question: *"Question: event-based or call-return?"* (Answer: **Both**—it uses synchronous SOAP call-return connectors for consumer website and partner endpoints, combined with asynchronous JMS event/message queues inside the EJB container).

```mermaid
flowchart TD
    subgraph AdventureBuilder["Adventure Builder Top-Level SOA Architecture (Slide 22)"]
        direction TB

        subgraph ClientTier["Client Applications"]
            Browser["Web Browser"]
            MailClient["User Email Client"]
        end

        subgraph ConsumerSite["Consumer Website (Java EE)"]
            CW["Consumer Website Front-End"]
            CatDB[("Adventure Catalog DB")]
            CW ---|jdbc| CatDB
        end

        subgraph CoreOPC["Order Processing Center (OPC)"]
            OPC_Core["OPC Engine"]
            Broker["Web Service Broker"]
            Reg["service registry"]
            OPC_DB[("Adventure OPC DB")]
            OPC_Core ---|jdbc| OPC_DB
            OPC_Core ---|TBD| Reg
            OPC_Core --- Broker
        end

        subgraph ExternalPartners["External Web Service Providers"]
            Bank["Bank<br/>(CreditCard Service)"]
            Air["Airline Provider<br/>(AirlinePO Service)"]
            Lodg["Lodging Provider<br/>(LodgingPO Service)"]
            Act["Activity Provider<br/>(ActivityPO Service)"]
        end

        Browser ==>|http/https| CW
        CW ==>|"OpcPurchaseOrderService (SOAP Call)"| OPC_Core
        CW ==>|"OpcOrderTrackingService (SOAP Call)"| OPC_Core
        OPC_Core ==>|"CreditCardService (SOAP Call)"| Bank
        Broker ==>|"AirlinePO Service (SOAP Call)"| Air
        Broker ==>|"LodgingPO Service (SOAP Call)"| Lodg
        Broker ==>|"ActivityPO Service (SOAP Call)"| Act
        OPC_Core -.->|SMTP Email Confirmation| MailClient
    end
```

#### EJB Container & JMS Messaging Internals (Slide 23)
Within the EJB container, synchronous web service endpoints hand off orders onto asynchronous JMS queues (`WorkFlowMgrQueue`, `OrderFillerQueue`, `WebServiceBrokerQueue`, `CRMQueue`) processed by message-driven beans:

```mermaid
flowchart LR
    subgraph EJBContainer["Adventure Builder EJB Container (Slide 23)"]
        direction LR
        CW2["Consumer Website"] -->|"SOAP: OpcPurchaseOrderService"| PoEP["«SLSB» PoEndpointBean"]
        CW2 -->|"SOAP: OpcOrderTrackingService"| OtEP["«SLSB» OtEndpointBean"]
        OtEP -.->|"Java call"| ProcMgr["«SLSB» ProcessManagerBean"]
        PoEP -->|"JMS"| WFQ["WorkFlowMgrQueue"]
        WFQ -->|"JMS"| WFBean["«MDB» WorkFlowManagerBean"]
        WFBean -->|"JMS"| OFQ["OrderFillerQueue"]
        OFQ -->|"JMS"| OFBean["«MDB» OrderFillerBean"]
        OFBean -->|"JMS"| WSBQ["WebServiceBrokerQueue"]
        WSBQ -->|"JMS"| BRBean["«MDB» BrokerRequestorBean"]
        WFBean -->|"JMS"| CRMQ["CRMQueue"]
        CRMQ -->|"JMS"| CRMBean["«MDB» CRMBean"]
        CRMBean -.->|"SMTP"| Inbox["Vacationer's Inbox"]
        WFBean -.->|"Java call"| MgrBean["«entity» ManagerBean"]
        WFBean -.->|"Java call"| POBean["«entity» PurchaseOrderBean"]
        POBean -->|"jdbc"| OPCDB2[("Adventure OPC DB")]
        BRBean -->|"SOAP"| Partners["Airline / Lodging / Activity Providers"]
        Partners -->|"SOAP"| BSBean["«SLSB» BrokerServiceBean"]
        BSBean -->|"JMS"| WFQ
    end
```

- **Hybrid Connector Synthesis:** The system gracefully combines **synchronous SOAP call-return connectors** (for credit card checkout, tracking queries, and partner web services) with **asynchronous JMS message-driven queues** (for background booking orchestration and CRM notifications).

---

## 2.6 2. Data Flow Styles (Pipe-and-Filter)

### 2.6.1 Architectural Principles and Mathematical Form
The **Data Flow (Pipe-and-Filter)** style treats computation as a progressive stream transformation:
- Data flows serially from external input sources to external output sinks through an ordered sequence of discrete processing filters.
- If a pipeline consists of filters $A$, $B$, and $C$, the overall transformation of input stream $x$ into output $y$ is mathematically expressed as functional composition:

$$y = C\Big(B\big(A(x)\big)\Big)$$

```mermaid
flowchart LR
    subgraph DataFlowModel["Mathematical Composition of Pipe-and-Filter"]
        direction LR
        In(("Input Stream x")) ==>|Pipe 1| A["Filter A"]
        A ==>|"Pipe 2: A(x)"| B["Filter B"]
        B ==>|"Pipe 3: B(A(x))"| C["Filter C"]
        C ==>|Pipe 4: y| Out(("Output Stream y"))
    end
```

---

### 2.6.2 Specification Table of the Pipe-and-Filter Style
| Dimension | Specification |
| :--- | :--- |
| **Overview** | Stream-oriented computation where stateless filters consume input streams and emit transformed output streams through unidirectional pipe channels. |
| **Elements** | 1. **Filter Component:** An independent, stateless computational element that reads data from input ports, performs transformations, and writes results to output ports.<br/>2. **Pipe Connector:** A unidirectional conduit that conveys data streams from one filter's output port to another filter's input port, strictly preserving data order and integrity. |
| **Relations** | **Attachment Relation:** Links filter output ports to pipe `data-in` roles, and pipe `data-out` roles to downstream filter input ports. |
| **Constraints** | Connected filters must agree on the format and data types transmitted across the intermediary pipe. |
| **Properties** | End-of-data signaling protocols, pipe buffer capacity, backpressure rules, and independent OS process isolation. |
| **What It's For** | Maximizing component reusability, supporting clean functional composition, and optimizing pipeline throughput across concurrent processes. |

---

### 2.6.3 Runtime Properties, Constraints, and Usages (Slide 26)
Slide 26 of Lecture 6 outlines the runtime properties, constraints, and purposes of the pipe-and-filter style:
- **Properties:**
  1. **End-of-Data Signaling:** How end-of-data is signaled (so filters recognize stream termination).
  2. **Capacity of the Pipes:** Governs pipe buffer capacity, throughput, and performance parameters.
  3. **Process Isolation:** Whether or not each filter is executed as a separate operating system process.
- **Constraints:**
  - Pipes connect filters. Therefore, connected filters must agree on the type of data being passed along the connecting pipe.
- **What It's For:**
  - Improving reuse (each filter is independent).
  - Supporting functional composition data analysis ($y = C(B(A(x)))$).
  - Improving throughput in systems in which data is transformed serially.

> [!note] Extra Notes / Implementation Context: Pipe Buffer Mechanics (Not tested on core slides)
> In operating system implementations, pipes have finite buffer capacities: when full, upstream filters block until space frees; when empty, downstream filters wait for incoming data.

---

### 2.6.4 Enterprise Case Study: Direct Deposit and Payment Pipeline
Slide 27 presents a UML Component Diagram of an industrial payroll processing pipeline:

```mermaid
flowchart LR
    subgraph PayrollPipeline["Payroll & Direct Deposit Processing Pipeline"]
        direction LR
        F1["«filter»<br/><b>XmlToObject</b>"]
        F2["«filter»<br/><b>ProcessPayment</b>"]
        F3["«filter»<br/><b>CalculateDirectDeposit</b>"]
        F4["«filter»<br/><b>FormatDirectDeposit</b>"]
        F5["«filter»<br/><b>FormatRejectedRecords</b>"]

        F1 ==>|Pipe 1<br/>cap=50, EOT, block 2s| F2
        F2 ==>|Pipe 2<br/>cap=40, empty rec, block 2s| F3
        F2 ==>|Pipe 3<br/>cap=10, empty rec, block 2s| F5
        F3 ==>|Pipe 4<br/>cap=40, empty rec, block 2s| F4
    end
```

- `XmlToObject` ingests raw transaction files and parses XML streams into in-memory payment records.
- `ProcessPayment` validates accounts and splits output: valid payments route to `CalculateDirectDeposit`, while invalid transactions divert into `FormatRejectedRecords`.
- Each pipe documents buffer limits (`capacity = 40`), end-of-data rules (`empty record`), and retry policies.

---

## 2.7 3. Event-Based Styles (Publish-Subscribe)

### 2.7.1 Architectural Principles of Publish-Subscribe
The **Publish-Subscribe (Pub-Sub)** style decouples system components completely in time and space:
- Components interact not through explicit functional invocations or known destination addresses, but through the **announcement and receipt of events**.
- Event producers (**Publishers**) broadcast state changes without knowing who or how many consumers exist.
- Event consumers (**Subscribers**) register their interest with an intermediary event broker and receive matching events asynchronously.

```mermaid
flowchart LR
    subgraph PubSubModel["Publish-Subscribe C&C Interaction Model"]
        direction LR
        P["Publisher Component<br/>(Announces Events)"]
        B["Publish-Subscribe<br/>Event Distributor / Bus"]
        S1["Subscriber Component 1<br/>(Listens to Events)"]
        S2["Subscriber Component 2<br/>(Listens to Events)"]

        P ==>|Port: publish| Role_A["Role: announce"]
        Role_A --- B
        B --- Role_L["Role: listen"]
        Role_L ==>|Port: subscribe| S1
        Role_L ==>|Port: subscribe| S2
    end
```

---

### 2.7.2 Specification Table of the Publish-Subscribe Style
| Dimension | Specification |
| :--- | :--- |
| **Overview** | Asynchronous communication paradigm where event announcers are decoupled from event handlers by an event broker. |
| **Elements** | 1. **Component:** Any runtime element exposing at least one publish port or subscribe port.<br/>2. **Event Distributor Connector:** Specialized connector (e.g., Event Bus, Message Broker) exposing **announce roles** and **listen roles**. |
| **Relations** | **Attachment Relation:** Associates component publish ports with distributor announce roles, and component subscribe ports with distributor listen roles. |
| **Constraints** | 1. **Publish ports are attached to announce roles; subscribe ports are attached to listen roles.**<br/>2. A component may concurrently act as both a publisher and a subscriber by exposing ports of both types. |
| **Properties** | Catalog of announced and subscribed event types, event filtering predicates, and blocking/non-blocking delivery guarantees. |
| **What It's For** | Broadcasting updates to an unknown, dynamic set of recipients; insulating event producers from consumer failures; **mailing lists, bulletin boards, social networks**, GUI frameworks, IoT sensor networks, and stock feeds. |

---

## 2.8 4. Repository & Shared Data Styles

### 2.8.1 Architectural Principles of Shared Data
In the **Shared Data (Repository)** style (closely related to the **Data Model style** in Module views):
- Multiple autonomous computational components communicate indirectly by reading from and writing to a **centralized persistent data store**.
- Data accessor components do not hold direct references to one another; the shared repository serves as the universal mediation medium.

---

### 2.8.2 Specification Table of the Shared Data Style
| Dimension | Specification |
| :--- | :--- |
| **Overview** | Mediates communication across independent components through shared access to a centralized persistent repository. |
| **Elements** | 1. **Data Store Component:** Persistent central repository managing system data (relational DBMS, blackboard, shared memory).<br/>2. **Data Accessor Component:** Independent computational module that reads, mutates, or polls data in the repository.<br/>3. **Data Access Connector:** Connectors supporting authenticated data reading and writing operations. |
| **Relations** | Attachment relation linking data accessor ports to repository ports. |
| **Constraints** | All inter-component communication is mediated through the data store; direct peer-to-peer data links are prohibited. |
| **Properties** | Data schema formats, access concurrency limits, transaction locking schemes, and distribution across disk clusters. |
| **What It's For** | Enabling multiple independent components to share large volumes of persistent state; enhancing modifiability by completely decoupling data producers from consumers. |

---

### 2.8.3 Enterprise Case Study: Centralized Security Realm
Slide 33 presents a comprehensive Shared Data architecture governing enterprise identity and authentication:

```mermaid
flowchart TD
    subgraph SecRealm["Enterprise Centralized Security Realm Architecture"]
        direction TB

        Store[("<b>Centralized Security Realm</b><br/>(Core Shared Data Repository)")]

        subgraph Accessors_Auth["Authentication & User Management Accessors"]
            A1["Web Sign-In<br/>(Web App)"]
            A2["Windows Active Directory"]
            A3["MS Exchange Server"]
            A4["Authentication Service"]
            A5["Password Reset"]
            A6["Self Registration"]
        end

        subgraph Accessors_Admin["Administration & Auditing Accessors"]
            A7["Password Synchronizer"]
            A8["Account Provisioning"]
            A9["Rights Enablement"]
            A10["Entitlement Management"]
            A11["Delegated Administration"]
            A12["Audit and Monitoring"]
            A13["Request Tracking"]
            HR_DB[("HR Database")]
        end

        A1 <==>|read / write| Store
        A2 <==>|read / write| Store
        A3 <==>|read / write| Store
        A4 <==>|read / write| Store
        A5 <==>|read / write| Store
        A6 <==>|read / write| Store
        A7 <==>|read / write| Store
        A8 <==>|read / write| Store
        A9 <==>|read / write| Store
        A10 <==>|read / write| Store
        A11 <==>|read / write| Store
        A12 ==>|read only| Store
        A13 ==>|read only| Store
        A8 --- HR_DB
    end
```

- The **Centralized Security Realm** repository serves as the single source of truth for identities, credential hashes, and role entitlements.
- Autonomous accessors (Active Directory synchronizers, Web sign-in portals, HR provisioning pipelines, and audit watchers) operate concurrently without direct coupling.

---

## 2.9 Formative Assessment: C&C Architectural Principles Evaluated

Slide 35 presents seven True/False review questions assessing foundational C&C principles:

| # | Curriculum Evaluation Question | Key | In-Depth Architectural Rationale |
| :---: | :--- | :---: | :--- |
| **1** | *The attachment relation in C&C views specifies how ports on components are connected to roles on connectors.* | **TRUE** | Attachment is the sole structural relation in C&C views. Ports represent component interfaces, while roles represent connector interfaces. Attachment binds them together to form runtime topologies. |
| **2** | *In a Client-Server architectural style, the server component can dynamically introduce new clients without any constraints.* | **FALSE** | Client-server topologies impose strict capacity constraints on server ports (maximum concurrent client connections, resource saturation). Furthermore, dynamic introduction depends on whether dynamic reconfiguration protocols are implemented. |
| **3** | *Event-based styles allow components to interact through synchronous invocations, meaning that control is transferred explicitly from one component to another.* | **FALSE** | Event-based styles are inherently **asynchronous**. Control transfer occurs indirectly through the generation and distribution of events, never through explicit, blocking point-to-point invocations. |
| **4** | *The Publish-Subscribe style is characterized by components that directly communicate with each other without any intermediary.* | **FALSE** | Publish-Subscribe mandates an **event distributor (event bus / message broker)** as an intermediary. Publishers and subscribers are completely decoupled and unaware of each other's identities. |
| **5** | *The Pipe-and-Filter style enhances modularity by allowing each filter to operate independently on data streams.* | **TRUE** | Filters are autonomous, stateless computational units that depend only on their input streams, enabling arbitrary reordering, pipeline recombination, and high reuse. |
| **6** | *A shared data style architecture is primarily used for real-time data processing applications where immediate feedback is required.* | **FALSE** | Shared data repositories are engineered for centralized state persistence and broad integration across decoupled accessors. Real-time sub-millisecond feedback is hindered by central repository locking and contention. |
| **7** | *In a Service-Oriented Architecture (SOA), service consumers and service providers must always be located on different platforms.* | **FALSE** | SOA guarantees cross-platform interoperability, but it does **not mandate** physical platform separation. Consumers and providers can reside co-located within the same operating environment. |


## 2.10 Foundations of Allocation Views

### 2.10.1 Overview and Nature of Allocation Views
Software does not execute in an abstract void. It requires physical processors, network cables, operating system directories, and human development teams. An **Allocation View** documents the mapping between software elements (from Module and C&C structures) and non-software environmental elements:

```mermaid
flowchart LR
    subgraph SoftwareWorld["Software Architecture Elements"]
        Mod["Module Structures<br/>(Packages, Classes, Subsystems)"]
        CC["C&C Structures<br/>(Processes, Threads, Components)"]
    end

    subgraph EnvironmentWorld["Non-Software Environments"]
        H["Hardware Platform<br/>(CPUs, RAM, Disks, Networks)"]
        FS["File System & Storage<br/>(Directories, Build Artifacts)"]
        Org["Development Organization<br/>(Engineers, Squads, Contractors)"]
    end

    CC ==>|Deployment Style| H
    CC ==>|Install Style| FS
    Mod ==>|Work Assignment Style| Org
```

---

### 2.10.2 The Triad of Allocation Styles
The curriculum formalizes three foundational allocation styles (Lecture 6, Slide 37):
1. **Deployment Style:** Maps runtime C&C components and connectors onto the hardware and execution environments of the computing platform.
2. **Install Style:** Maps software components and artifacts onto the file systems and directory structures of production, testing, development, or **configuration control** environments.
3. **Work Assignment Style:** Maps source code modules onto development personnel, teams, or external contracting organizations, and **determines major communication channels between teams** (e.g., regular web meetings, wikis, email lists).

---

## 2.11 1. The Deployment Style

### 2.11.1 Architectural Elements of the Deployment Style
| Element Category | Description & Concrete Constituents |
| :--- | :--- |
| **Software Elements** | Active runtime execution units, usually **processes and threads** derived from C&C views. Documented properties include CPU requirements, RAM footprints, disk bandwidth, and fault tolerance needs. |
| **Environmental Elements** | Computing hardware nodes and network fabric: physical servers, multiprocessors, storage arrays, virtual machines, hypervisors, network switches, routers, **bridges**, **bandwidth** links, firewalls, and gateways. |

### 2.11.2 Relations in the Deployment Style
Slide 40 of Lecture 6 formalizes the relations governing deployment views:
1. **`allocated-to`:** Maps a software execution element directly onto the physical computing element where it resides and runs.
2. **`migrates-to` / `execution migrates to`:** Defines dynamic re-allocation where a software execution element moves its live execution from one physical processor to another during runtime (e.g., failover migration, virtual machine live migration).
3. **`copy-migrates-to`:** Similar to `migrates-to`, except that the software element spawns an active replica of itself onto the destination processor while retaining the original instance on the host processor (e.g., auto-scaling elasticity, cloud replica spawning).

### 2.11.3 Usages and Strategic Value of Deployment Views
Deployment views allow engineers and stakeholders to:
- Perform rigorous capacity planning and quantitative analysis of **performance**, **availability**, **deployability**, **network latency**, and **physical security**.
- Allow testers to design integration test suites based on real network topologies and firewall configurations.
- Provide procurement and operations teams with precise hardware requirement specifications and cost estimations.

### 2.11.4 UML Deployment Diagrams
UML represents physical hardware nodes as 3D rectangular cuboids (`«device»` or `«execution environment»`), connected by physical communication paths annotated with network protocols (e.g., HTTP, TCP/IP, `«internet»`, `«intranet»`, T1 line).

#### Example: Deployment Structure in UML (Slide 39)
```mermaid
flowchart LR
    subgraph ClientPC["«device» Internet user PC"]
    end
    subgraph AdminPC["«Win desktop» Admin user PC"]
    end
    subgraph AppSrv["«Win server» Application server"]
        WebSphere["«execution environment» :WebSphere"]
    end
    subgraph DBSrv["«Linux server» Database server"]
    end
    ArtClient["«artifact» app-client.jar"] -.->|"«deploy»"| AdminPC
    ArtEAR["«artifact» EnterpriseWebApp.ear"] -.->|"«deploy»"| AppSrv
    ClientPC ---|"«internet» (* to 1)"| AppSrv
    AdminPC ---|"«intranet» (1 to 1)"| AppSrv
    AppSrv ---|"«intranet»"| DBSrv
```

#### Enterprise Case Study: Mainframe Deployment Architecture (Slide 42)
Slide 42 of Lecture 6 documents a legacy enterprise deployment architecture featuring a central mainframe and partitioned network channels:

```mermaid
flowchart TD
    subgraph MainframeDeployment["Enterprise Mainframe Deployment Topology"]
        direction TB
        
        InternetCloud["Public Internet"]
        T1["T1 Leased Line"]
        RouterNode["«device»<br/>Enterprise Router / Gateway"]

        subgraph TrustedZone["Demilitarized / Trusted Server Realm"]
            direction LR
            DNS_Web["«device»<br/>DNS & Web Server"]
            FTP_Mail["«device»<br/>FTP / SSL / SQL / Mail Server"]
        end

        subgraph MainframeNode["«device» Enterprise Mainframe"]
            CMDB[("Configuration Management<br/>Database (CMDB)")]
        end

        subgraph InternalWorkstations["Internal Office Clients"]
            direction LR
            UnixTerm["«device»<br/>UNIX / Java Terminal"]
            OfficePC["«device»<br/>Office Suite PC"]
        end

        InternetCloud --- T1
        T1 --- RouterNode
        RouterNode --- DNS_Web
        RouterNode --- FTP_Mail
        RouterNode --- MainframeNode
        RouterNode --- UnixTerm
        RouterNode --- OfficePC
    end
```

#### Enterprise Case Study: The Adventure Builder SOA Deployment Architecture (Slide 43)
Slide 43 of Lecture 6 presents an unlabelled multi-server deployment diagram with the diagnostic prompt: *"Question: What system does this diagram represent?"* (Answer: **Adventure Builder**, identifiable by `Adventure Catalog DB`, `Adventure OPC DB`, `OpcGF`, and the airline/lodging/activity/bank provider nodes):

```mermaid
flowchart TD
    subgraph AdvBuilderDeployment["Adventure Builder Enterprise Cloud Deployment View"]
        direction TB
        
        subgraph ExternalClients["End User & External Partner Machines"]
            direction LR
            EndUsers["«device»<br/>End User Client Machines"]
            BankMachine["«device»<br/>Bank Server Machine"]
            AirlineMachine["«device»<br/>Airline Provider Machine"]
            LodgingMachine["«device»<br/>Lodging Provider Machine"]
            ActivityMachine["«device»<br/>Activity Provider Machine"]
        end

        ExtNet["Public Internet / T1 Links"]
        FirewallNode["«device»<br/>Enterprise Firewall"]
        LocalNet["Adventure Builder Local Gigabit Network Backbone"]

        subgraph IntranodeServers["Internal Clustered Server Racks"]
            direction TB
            
            subgraph WebCluster["Clustered Web Tier (srv-web1 & srv-web2)"]
                direction LR
                Web1["srv-web1<br/>• web1a<br/>• web1b"]
                Web2["srv-web2<br/>• web2a<br/>• web2b"]
            end

            subgraph DBCluster["Catalog Database Tier (srv-db1 & srv-db2)"]
                DB_Cat[("srv-db1 / srv-db2<br/>Adventure Catalog DB")]
            end

            subgraph OPCCluster["Order Processing Tier (srv-opc)"]
                OPC_GF["srv-opc<br/>GlassFish Instance (OpcGF)"]
            end

            subgraph OPCDBTier["OPC Data Tier (srv-dbopc)"]
                OPC_DB[("Adventure OPC DB")]
                Svc_Reg["Service Registry"]
            end

            AdminNode["«device»<br/>Admin User Machine"]
            MailerNode["«device»<br/>srv-mailer"]
        end

        ExternalClients <==> ExtNet
        ExtNet <==> FirewallNode
        FirewallNode <==> LocalNet
        LocalNet <==> WebCluster
        LocalNet <==> DBCluster
        LocalNet <==> OPCCluster
        LocalNet <==> OPCDBTier
        LocalNet <==> AdminNode
        LocalNet <==> MailerNode
    end
```

---

## 2.12 2. The Install Style

### 2.12.1 Architectural Principles and Elements
The **Install Style** bridges software components and the physical storage media where they are packaged, configured, and deployed (Lecture 6, Slides 44–45):
- **Software Elements:** C&C components, executable binaries, libraries, and packaged modules.
- **Environmental Elements:** Configuration items within target file systems organized by file role: **executed files**, **data files**, **log files**, **configuration files**, **scripts**, folders, directory trees, and packaged archives (`.ear`, `.war`, `.jar`).
- **Relations:**
  - `allocated-to`: A software component is allocated to a configuration item or directory path.
  - `containment`: One directory or packaged archive contains another file or configuration item.
- **Constraint (Slide 45):** **Files and folders are organized in a hierarchical tree structure** so engineers retain control/maintenance over versions, packaging, and configuration.

### 2.12.2 What the Install Style is For (Slide 46)
Lecture 6 (Slide 46) defines six concrete uses for the install style:
1. **Understanding File and Folder Organization:** Clarifies the organization and directory tree of the files and folders of the installed software.
2. **Creating Build-and-Deploy Procedures:** Outlines the file layouts needed to construct build-and-deploy procedures.
3. **Navigating Large File Hierarchies:** Enables engineers and operators to navigate through a large number of files and folders efficiently.
4. **Locating Critical Files:** Helps administrators quickly locate specific files requiring attention (e.g., log files and configuration files).
5. **Configuring and Versioning:** Facilitates selecting and updating configuration files, as well as managing multiple installed versions of the same system.
6. **Troubleshooting File Integrity:** Identifies the expected content of missing or damaged files during diagnostics and system recovery.

### 2.12.3 Enterprise Case Study: Adventure Builder Install View (Slide 47)
Slide 47 of Lecture 6 presents the comprehensive artifact deployment tree of the Adventure Builder system, showing how enterprise Java archives package WARs, EJBs, WSDLs, and XML descriptors:

```mermaid
flowchart TD
    subgraph AdvBuilderInstall["Adventure Builder Production Install View"]
        direction TB
        
        subgraph EarWeb["«artifact» consumerwebsite.ear"]
            direction TB
            WarAdv["«artifact» adventure.war"]
            AppXml1["«artifact» application.xml"]
            EjbWeb["«artifact» consumerwebsite-ejb.jar"]

            subgraph WarContents["adventure.war Contents"]
                direction LR
                Filt["«Filter» SignOnFilter"]
                MServ["«Servlet» MainServlet"]
                TServ["«Servlet» TemplateServlet"]
                ConfXml["web.xml, sign-on-config.xml"]
                JspFiles["index.jsp, mappings.xml, screendefinitions.xml"]
            end

            subgraph EjbWebContents["consumerwebsite-ejb.jar Contents"]
                direction LR
                OFacade["«SLSB» OrderFacade"]
                CFacade["«SLSB» CatalogFacade"]
                UFacade["«SLSB» UserMgmtFacade"]
                EjbDesc1["EJB deployment descriptor files"]
            end

            WarAdv --> WarContents
            EjbWeb --> EjbWebContents
        end

        subgraph EarOPC["«artifact» opc.ear"]
            direction TB
            SvcLoc["«artifact» servicelocator.jar"]
            OpcEjb["«artifact» opc-ejb.jar"]
            AppXml2["«artifact» application.xml"]
            ProcMgr["«artifact» processmanager-ejb.jar"]

            subgraph OpcEjbContents["opc-ejb.jar Contents"]
                direction LR
                POBean["«entity» PurchaseOrderBean"]
                OFBean["«MDB» OrderFillerBean"]
                WFBean["«MDB» WorkflowManagerBean"]
                WsdlFiles["WSDLs: OpcPurchaseOrderService, OpcOrderTrackingService"]
            end

            subgraph ProcMgrContents["processmanager-ejb.jar Contents"]
                direction LR
                PMBean["«SLSB» ProcessManagerBean"]
                MgrBean["«entity» ManagerBean"]
            end

            OpcEjb --> OpcEjbContents
            ProcMgr --> ProcMgrContents
        end

        EarWeb -.->|«manifest»| WarAdv
        EarWeb -.->|«manifest»| EjbWeb
        EarOPC -.->|«manifest»| OpcEjb
        EarOPC -.->|«manifest»| ProcMgr
    end
```

### 2.12.4 Enterprise Case Study: DukesBankApp.ear Manifest (Slide 48)
Slide 48 of Lecture 6 presents the second comprehensive install style case study, documenting the enterprise archive breakdown of the **DukesBankApp.ear** banking application using UML 2.0 artifact stereotypes:

```mermaid
flowchart TD
    subgraph DukesBankEAR["«artifact» DukesBankApp.ear (Enterprise Banking Package)"]
        direction TB
        
        EarRoot["«artifact»<br/><b>DukesBankApp.ear</b>"]
        
        subgraph EJBArchives["Enterprise Java Bean (EJB) JAR Archives"]
            direction LR
            AccountJAR["«artifact»<br/><b>account-ejb.jar</b>"]
            CustomerJAR["«artifact»<br/><b>customer-ejb.jar</b>"]
            TxJAR["«artifact»<br/><b>tx-ejb.jar</b>"]
        end

        subgraph ClientAndWebArchives["Client & Web Deployment Archives"]
            direction LR
            AppClientJAR["«artifact»<br/><b>app-client.jar</b>"]
            WebClientWAR["«artifact»<br/><b>web-client.war</b>"]
        end

        EarRoot ..->|«manifest»| AccountJAR
        EarRoot ..->|«manifest»| CustomerJAR
        EarRoot ..->|«manifest»| TxJAR
        EarRoot ..->|«manifest»| AppClientJAR
        EarRoot ..->|«manifest»| WebClientWAR

        subgraph AccountInternal["account-ejb.jar Manifests"]
            direction TB
            AccCtrl["«session bean»<br/>AccountControllerEJB"]
            AccEntity["«entity bean»<br/>AccountEJB"]
        end
        AccountJAR ..->|«manifest»| AccCtrl
        AccountJAR ..->|«manifest»| AccEntity

        subgraph CustomerInternal["customer-ejb.jar Manifests"]
            direction TB
            CustCtrl["«session bean»<br/>CustomerControllerEJB"]
            CustEntity["«entity bean»<br/>CustomerEJB"]
        end
        CustomerJAR ..->|«manifest»| CustCtrl
        CustomerJAR ..->|«manifest»| CustEntity

        subgraph TxInternal["tx-ejb.jar Manifests"]
            direction TB
            TxCtrl["«session bean»<br/>TxControllerEJB"]
            TxEntity["«entity bean»<br/>TxEJB"]
        end
        TxJAR ..->|«manifest»| TxCtrl
        TxJAR ..->|«manifest»| TxEntity

        subgraph AppClientInternal["app-client.jar Manifests"]
            direction TB
            BankAdmin["«J2EE app.client»<br/>BankAdmin"]
            AdminProps["«artifact»<br/>AdminMessages.properties"]
        end
        AppClientJAR ..->|«manifest»| BankAdmin
        AppClientJAR ..->|«manifest»| AdminProps

        subgraph WebClientInternal["web-client.war Manifests"]
            direction LR
            WebDisp["«servlet»<br/>Dispatcher"]
            JspFiles["«JSP»<br/>*.jsp"]
            StaticArt["«artifact»<br/>*.tld, *.gif, *.html"]
            WebProps["«artifact»<br/>WebMessages.properties"]
            StrutsJAR["«artifact»<br/>struts.jar"]
        end
        WebClientWAR ..->|«manifest»| WebDisp
        WebClientWAR ..->|«manifest»| JspFiles
        WebClientWAR ..->|«manifest»| StaticArt
        WebClientWAR ..->|«manifest»| WebProps
        WebClientWAR ..->|«manifest»| StrutsJAR
    end
```

> [!important] UML 2.0 Install Stereotypes Formalized
> - **`«artifact»`**: Denotes a physical file on disk (e.g., `.ear`, `.war`, `.jar`, `.xml`, `.properties`).
> - **`«manifest»`**: Denotes containment and manifestation: either that an artifact is packaged inside another artifact (e.g., a WAR nested within an EAR) or that a logical runtime component is manifested by a physical artifact on disk.

---

## 2.13 3. The Work Assignment Style

### 2.13.1 Architectural Elements and Principles
The **Work Assignment Style** maps software architecture directly onto the human organizational structure responsible for realizing it:
- **Software Elements:** Modules and Subsystems derived from **Module Views**.
- **Environmental Elements:** Human organizational entities: individual software engineers, development squads, departments, and external contractors.
- **Single Relation:** **`allocated-to`** (or `assigned-to`), mapping an implementation module to the team responsible for designing, coding, testing, and maintaining it.

---

### 2.13.2 Strategic Value and Usages of the Work Assignment Style (Slide 49)
Slide 49 of Lecture 6 defines the primary usages and strategic value of the work assignment style:
1. **Major Units & Production Ownership:** Shows the major units of software that must be present to form a working system and **who will produce them**.
2. **Development Environments & Toolchains:** Identifies the specific tools and environments in which the software is developed.
3. **Managing Team Resource Allocations:** Well-suited for managing team resource allocations and division of labor across departments or subcontractors.
4. **Onboarding New Hires:** Explains the organizational structure and module ownership of a project to a new hire.
5. **WBS, Budget, and Schedule Estimates:** Serves as the direct basis for work breakdown structures (WBS) and for detailed budget and schedule estimates.

> [!note] Extra Notes / Industry Context: Conway's Law (Not directly tested on core slides)
> The work assignment style reflects Conway's Law (*"organizations design systems that mirror their own communication structures"*), highlighting how organizational divisions map to architectural modularity.

---

### 2.13.3 Enterprise Case Study: NASA Earth Observing System (EOS)
Slide 51 details the Work Assignment View (`ECS Element (Module)` $\to$ `Organizational Unit`) across all three segments (**SDPS**, **CSMS**, and **FOS**) of NASA's Earth Observing System (communication channels reflect the team coordination mechanisms noted on Slide 37):

| Segment | Subsystem (Module) | Responsible Organizational Unit | Communication Channel |
| :--- | :--- | :--- | :--- |
| **SDPS (Science Data Processing Segment)** | Client | **Science team** | Bi-weekly science panel sync |
| SDPS | Interoperability | **Prime contractor team 1** | Daily standup & JIRA board |
| SDPS | Ingest | **Prime contractor team 2** | Shared repository PR reviews |
| SDPS | Data Management | **Data team** | Technical architecture wiki |
| SDPS | Data Processing | **Data team** | Technical architecture wiki |
| SDPS | Data Server | **Data team** | Technical architecture wiki |
| SDPS | Planning | **Orbital vehicle team** | Systems telemetry reviews |
| **CSMS (Communications & System Management Segment)** | System Management | **Infrastructure team** | Weekly DevOps operations sync |
| CSMS | Communications | **Infrastructure team** | Weekly DevOps operations sync |
| CSMS | Internetworking | **Infrastructure team** | Weekly DevOps operations sync |
| **FOS (Flight Operations Segment)** | Planning and Scheduling | **Orbital vehicle team** | Systems telemetry reviews |
| FOS | Data Management | **Database team** | Schema review & change logs |
| FOS | Command Management | **Orbital vehicle team** | Systems telemetry reviews |
| FOS | Commanding | **Orbital vehicle team** | Systems telemetry reviews |
| FOS | Resource Management | **Prime contractor team 3** | JIRA board & contract milestones |
| FOS | Telemetry | **Orbital vehicle team** | Systems telemetry reviews |
| FOS | User Interface | **User interface team** | Sprint demo & UX reviews |
| FOS | Analysis | **Orbital vehicle team** | Systems telemetry reviews |

---

## 2.14 The Master Triad: Structures, Views, and Styles

> [!note] Course Synthesis & Review Summary (Consolidates Lectures 1 to 6)
> This section unifies the core concepts taught across Lectures 1 to 6. It serves as an executive review connecting Structures (Reality), Views (Representations), and Styles (Proven Templates) to aid final revision.

Across the entire CKS221 curriculum, software architecture is unified by three orthogonal concepts:

```mermaid
flowchart TD
    subgraph TheTriad["The Foundational Triad of Software Architecture"]
        direction TB
        S["<b>1. Structures (Reality)</b><br/>The actual physical and logical elements as they exist in software and hardware.<br/>Divided into <b>Module</b>, <b>Component-and-Connector</b>, and <b>Allocation</b> structures."]
        V["<b>2. Views (Representations)</b><br/>Documented architectural descriptions authored for specific stakeholders.<br/>Kruchten's 4+1 View Model (Logical, Process, Development, Physical + Use Cases)."]
        ST["<b>3. Styles (Proven Patterns)</b><br/>Recurring architectural templates with formalized elements, relations, and topological constraints.<br/>Applied to achieve predictable quality attributes (performance, modifiability, security)."]

        S <==>|Documented As| V
        ST ==>|Provides Templates For| S
    end
```

---

## 2.15 Cross-Structure Mapping: Modules, C&C, and Allocations

> [!note] Course Synthesis & Review Summary (Consolidates Lectures 1 to 6)
> This summary diagram maps the relationships across the three primary structure families (Static Module Space, Dynamic C&C Space, and Physical Allocation Space) to reinforce architectural synthesis.

The three architectural structure families are not isolated islands; they represent complementary projections of the same system:

```mermaid
flowchart LR
    subgraph StaticSpace["Static Implementation Space"]
        M["<b>Module View</b><br/>• Packages & Classes<br/>• Decomposition (is-part-of)<br/>• Uses (depends-on)<br/>• Generalization (is-a)<br/>• Layered (allowed-to-use)<br/>• Aspects (crosscuts)<br/>• Data Model (schemas)"]
    end

    subgraph DynamicSpace["Dynamic Runtime Space"]
        CC["<b>C&C View</b><br/>• Processes & Threads<br/>• Connectors (RPC, MQ, Pipes)<br/>• Attachment (Ports to Roles)<br/>• Call-Return (Client-Server, SOA)<br/>• Data Flow (Pipe-and-Filter)<br/>• Event-Based (Pub-Sub)<br/>• Repository (Shared Data)"]
    end

    subgraph PhysicalSpace["Environmental Allocation Space"]
        AL["<b>Allocation View</b><br/>• Deployment (Hardware Nodes)<br/>• Install (File Directory Trees)<br/>• Work Assignment (Teams/WBS)"]
    end

    M ==>|Compiles & Packages into| CC
    CC ==>|Deploys & Executes on| AL
    M ==>|Assigned to Teams in| AL
```

1. **A module is not a component:** A single module (e.g., a shared logging utility) may execute across dozens of concurrent runtime components. Conversely, a single component (e.g., an application server process) typically executes code compiled from hundreds of separate modules.
2. **Architecture drives quality attributes:** 
   - **Modifiability & Reusability** are governed by **Module Structures**.
   - **Performance, Availability, and Concurrency** are governed by **Component-and-Connector Structures**.
   - **Deployability, Cost, and Governance** are governed by **Allocation Structures**.

---

# Topic 3: Software Design Fundamentals and Issues

> [!abstract] Learning Outcomes (Topic 3)
> By the end of this topic, students should be able to:
> 1. Understand fundamentals in software design.
> 2. Understand other issues in software design.
> 3. Apply the fundamentals while designing software.
> 4. Consider relevant issues while designing software.

## 3.1 Bridging Software Architecture and Software Design

While **software architecture** establishes the high-level structural blueprint of a system (its decomposition into major subsystems, component interactions, and quality-attribute trade-offs), **software design** addresses how that architecture is actually translated and implemented into the complete working system.

### 3.1.1 Software Architecture vs. Software Design

Software design bridges abstract architectural decisions and executable source code. Specifically, software design involves:
- **Coding:** Writing concrete program logic that fulfills architectural contracts.
- **Applying Specific Design Patterns:** Leveraging proven object-oriented and behavioral patterns (e.g., Factory, Observer, Strategy) within components.
- **Choosing Classes, Interfaces, Functions, and Responsibilities:** Defining exact data types, method signatures, and class boundaries.
- **Working with Specific Components and Modules:** Selecting off-the-shelf libraries or detailing custom module internals.

### 3.1.2 Formal Description of Software Design

A comprehensive **software design** serves as an evolving engineering specification describing four primary artifacts:
1. **The software structure to be implemented** (modules, classes, packages, and hierarchies).
2. **The data models and structures used by the system** (database schemas, in-memory structures, and records).
3. **The interfaces between system components** (APIs, function signatures, and protocol contracts).
4. **The algorithms used** (where non-trivial computational logic is required).

> [!note] Iterative Evolution
> Software design is **not** a rigid single-pass artifact. It is developed in progressive stages and continuously revised throughout the development lifecycle as new technical insights and constraints emerge.

### 3.1.3 General Model of the Software Design Process

The software design process operates as an **Input–Process–Output** system whose internal activities are deeply **interleaved and interdependent**. New information uncovered in any design activity propagates back and modifies prior design decisions:

```mermaid
flowchart TD
    subgraph Inputs ["Design Inputs"]
        direction LR
        IN1["Platform Information"]
        IN2["Software Requirements"]
        IN3["Data Descriptions"]
    end

    subgraph Activities ["Design Activities (Interleaved & Interdependent)"]
        direction TB
        AD["Architectural Design"]
        ID["Interface Design"]
        DD["Database Design"]
        CD["Component Selection and Design"]

        AD <--> ID
        AD <--> DD
        AD <--> CD
        ID <--> DD
        ID <--> CD
        DD <--> CD
    end

    subgraph Outputs ["Design Outputs"]
        direction LR
        OUT1["System Architecture"]
        OUT2["Database Design"]
        OUT3["Interface Specification"]
        OUT4["Component Descriptions"]
    end

    Inputs --> Activities
    Activities --> Outputs
    Activities -.->|"New Information Generated -> Modify Prior Design"| Activities
```

Each of the four interleaved design activities fulfills a distinct technical responsibility:

| Design Activity | Core Engineering Responsibility | Primary Output |
| :--- | :--- | :--- |
| **Architectural Design** | Identify the overall structure of the system, the principal components (modules/subsystems), their relationships, and how they are distributed. | System Architecture |
| **Interface Design** | Define the precise interfaces, signatures, and contracts between system components. | Interface Specification |
| **Database Design** | Design the system data structures and specify how these structures are represented and persisted in a database. | Database Design |
| **Component Selection & Design** | Search for existing reusable components or design new software components; produce a concise component description while leaving fine-grained coding details to programmers. | Component Descriptions |

---

## 3.2 General Design Concepts and Problem Solving

Across all engineering disciplines—civil, mechanical, electrical, and software—**design is fundamentally a problem-solving process**. Rather than jumping directly to code, effective software designers follow a disciplined four-stage problem-solving cycle:

```mermaid
flowchart LR
    S1["1: Set the Goals<br/>and Constraints"] --> S2["2: Identify the<br/>Main Problems"]
    S2 --> S3["3: Find<br/>Alternatives"]
    S3 --> S4["4: Evaluate Potential<br/>Solutions to the Problems"]
```

1. **Set the goals and constraints:** Define what success looks like alongside non-negotiable technical, financial, security, and scalability boundaries.
2. **Identify the main problems:** Isolate the core architectural, integration, algorithmic, or operational challenges that threaten the goals.
3. **Find alternatives:** Brainstorm and compare viable candidate architectures, technologies, and mechanisms.
4. **Evaluate potential solutions:** Assess each alternative against constraints and select/synthesize the optimal solution strategy.

### 3.2.1 Case Study: Personalized AI Learning Assistant System (i-learn)

Consider a university planning to build **i-learn**, a platform integrating in-person instruction, online classes, and AI tutoring so every student can learn in their own way.

- **System Actors:** Lecturer, Student, and System Administrator.
- **Subsystem Modules:**
  - *E-learn* (existing, already developed)
  - *Student progress tracking* (existing, already developed)
  - *Personalized learning style recommendation* (new, to be developed)
  - *Real-time tutoring via AI chatbot* (new, to be developed)

Applying the four-stage problem-solving design workflow to **i-learn** yields concrete design decisions:

| Design Stage | Application to i-learn Case Study |
| :--- | :--- |
| **1. Set Goals & Constraints** | **Goal:** Provide a holistic personalized learning system to every student.<br/>**Constraints:** Limited university budget; must support **10,000+ concurrent students**; must protect student privacy and academic records. |
| **2. Identify Main Problems** | • How to personalize content effectively for each individual student?<br/>• How to integrate seamlessly with the legacy `e-learn` system?<br/>• How to guarantee data privacy and high concurrent performance? |
| **3. Find Alternatives** | • Personalization engine: **Rule-based system** vs. **Machine Learning (ML) model**.<br/>• Security architecture: **Access authorization** and **data encryption** for privacy. |
| **4. Evaluate Solutions** | • Adopt a **hybrid rule-based + ML model** coupled with an **AI chatbot** to maximize both pedagogical control and student engagement.<br/>• Execute **phased testing and staged release** to manage budget and integration risk. |

---

## 3.3 Context of Software Design in the SDLC

Software design does not exist in isolation; it forms a pivotal stage within the **Software Development Life Cycle (SDLC)**, directly translating requirements from the **Analysis** stage into blueprints that guide **Implementation** and **Maintenance**.

```mermaid
flowchart LR
    P["Planning<br/>(Feasibility & Scope)"] --> A["Analysis<br/>(Requirements & User Interviews)"]
    A --> D["Design<br/>(Architecture, Classes, DB)"]
    D --> I["Implementation<br/>(Coding & DB Build)"]
    I --> M["Maintenance<br/>(Testing & Evolution)"]
    M -.->|"Feedback & Next Iteration"| P
```

### 3.3.1 SDLC Context Walkthrough: The i-learn Lifecycle

In the context of **i-learn**, after conducting a feasibility study and interviewing users (lecturers, students, administrators) to capture their needs, the development lifecycle proceeds as a **5-stage cyclical feedback loop** (Lecture 7, Slide 14):
1. **Input requirements need to be computerised** (Analysis).
2. **Design the class diagram and other related diagrams** (Design).
3. **Transform each class into corresponding source code** (Implementation).
4. **Build the database to capture the records** (Implementation).
5. **Test system and maintain until it is fully released** (Testing & Maintenance $\to$ feeds back into future requirement iterations).

---

## 3.4 The Software Design Process: High-Level vs. Low-Level

The software design process is divided into **two primary abstraction tiers**, which subsequently decompose into **four concrete engineering activities**.

### 3.4.1 Two Main Tiers of Software Design

1. **Architectural Design (High-Level Design):**
   - Provides the macro-level **decomposition of software components**, subsystems, security zones, and external integrations.
   - Establishes how major blocks communicate across network and process boundaries.
2. **Detailed Design (Low-Level Design):**
   - Describes the **internal behavior of the components**, specifying concrete classes, attributes, method calls, sequence interactions, and object collaborations.
   - Example (Vehicle Navigation Collaboration): A `UI Display Screen` invokes `1: getGraphic()` and `2: getCarPos()` on `Mapping` (which calls `1.1: CurrentArea()` on `UK national map` and `2.1: getCarLocation()` on `GPS location`), followed by `3: getJourneyData()` on `JourneyCalculations` (which triggers `3.1: getCurrentLocation()` and `3.2: getDestinationLocation()` against `Destination details`).

### 3.4.2 The Four Sequential Activities in the Design Process

```mermaid
flowchart LR
    subgraph HLD ["High-Level Design"]
        direction LR
        A1["1: System Architectural Design<br/>(System Structure)<br/>• Network, system interfaces, controls<br/>• Platform, language, DB, COTS, utilities"]
        A2["2: Software Architectural Design<br/>(Software Architecture)<br/>• Application architecture & DB integration<br/>• Sub-systems, packages, classes, relations"]
        A1 --> A2
    end

    subgraph LLD ["Low-Level Design & Verification"]
        direction LR
        A3["3: Software Detailed Design<br/>• User interfaces & interaction prototypes<br/>• Algorithms and method internals"]
        A4["4: Verification of Design<br/>• Correctness checks against specs<br/>• Design reviews and walkthroughs"]
        A3 --> A4
    end

    A2 --> A3
```

1. **System Architectural Design (High-Level Design: System Structure):**
   - Design and integrate the physical/logical network, design system-level interfaces, and design and integrate system controls.
   - *Key Technical Decisions:* Platform selection, programming language(s), database engine, Commercial Off-The-Shelf (**COTS**) products, utility classes, and network interfaces.
2. **Software Architectural Design (High-Level Design: Software Architecture):**
   - Design the application architecture and integrate the database schema with application layers.
   - *Key Technical Decisions:* System decomposition, sub-systems, packages/modules, classes/components, attributes/operations, and structural relationships.
3. **Software Detailed Design (Low-Level Design):**
   - Design user interfaces and build prototypes to validate detailed component interactions and algorithms.
4. **Verification of Design:**
   - Formally check the **correctness, completeness, and consistency** of the design against functional and non-functional requirements before full-scale coding begins.

### 3.4.3 Positioning Design Activities Within the SDLC

Crucially, **System Architectural Design** takes place **between Planning and Analysis** (prior to detailed requirements analysis), whereas **Software Architectural Design**, **Software Detailed Design**, and **Verification of Design** reside inside the **Design** phase of the SDLC:

```mermaid
flowchart LR
    P["Planning"] --> SAD["System Architectural Design<br/>(Between Planning & Analysis)"]
    SAD --> A["Analysis"]
    A --> D["Design Phase<br/>• Software Architectural Design<br/>• Software Detailed Design<br/>• Verification of Design"]
    D --> I["Implementation"]
    I --> M["Maintenance"]
```

### 3.4.4 Rationale: Why Perform System Architectural Design Before Analysis?

Executing **System Architectural Design** prior to the Analysis stage ensures that the foundational structure of the whole system satisfies critical **non-functional requirements (quality attributes)** from the outset:
- **Performance:** End-to-end latency and throughput depend heavily on early network topology, hardware platform, and communication choices.
- **Reliability:** System controls and fault-isolation boundaries must be architected early so that a single control failure does not crash the entire system.
- **Security:** Cross-system data exchanges must be protected by well-designed network boundaries, encryption, and access controls against intruders.

---

## 3.5 Software Design Principles and Fundamental Techniques

As a problem-solving discipline, the designer's principal task is to specify the best solution to a problem and produce a clear description ("plan") of **how** the system is to be organized for programmers—the eventual implementers. Typically, such design plans describe:
- The **static structure** of the system
- **Interactions** between components
- All **data objects**
- The **algorithms** to be used

### 3.5.1 Moore's Six Fundamental Software Design Techniques (2006)

To construct high-quality **object-oriented** software designs, Moore (2006) defines six fundamental design techniques:

```mermaid
mindmap
  root(("6 Design Techniques<br/>(Moore, 2006)"))
    1: Abstraction
    2: Encapsulation and Information Hiding
    3: Coupling and Cohesion
    4: Decomposition and Modularisation
    5: Separation of Interface and Implementation
    6: Sufficiency, Completeness, and Primitiveness
```

1. **Abstraction**
2. **Encapsulation & Information Hiding**
3. **Coupling & Cohesion**
4. **Decomposition & Modularisation**
5. **Separation of Interface & Implementation**
6. **Sufficiency, Completeness & Primitiveness**

*(Techniques 1–3 are detailed below; Techniques 4–6 and additional design issues are covered in the subsequent chapter.)*

---

### 3.5.2 Technique 1: Abstraction

**Abstraction** is the cognitive and structural removal of unnecessary detail from the description of an object while retaining its essential properties:
- **Focus on the essentials** relevant to the problem domain.
- **Ignore the irrelevant and unimportant** implementation noise.
- **Hide complexity** so developers can reason about and interact with a simplified, coherent model of the system.

> [!tip] Extra Notes: Mastering Abstraction
> Effective abstraction is not merely a syntax feature—it is a core modeling skill that designers must practice continuously. Too little abstraction exposes messy implementation details; too much premature abstraction creates unnecessary indirection.

#### Real-World Abstraction Example: Furniture Domain
When organizing a house, the high-level abstraction **`Furniture`** groups distinct domain categories without worrying about screw sizes or wood grain: `Wardrobes`, `kitchen cabinet`, `living room set`, `bedroom set`, and `dining set`. Zooming into `living room set` reveals sub-objects (`sofas`, `side table`, `coffee table`, `utility rack`), and zooming further into `sofas` reveals design varieties—allowing designers to reason systematically by grouping objects at each level of abstraction:

```mermaid
flowchart TD
    Furn(("Furniture")) --> W(["Wardrobes"])
    Furn --> LR(["living room set"])
    Furn --> BR(["bedroom set"])
    Furn --> DR(["dining set"])
    Furn --> KC(["kitchen cabinet"])
```

#### Case Study: Abstraction for Car Rental Service (CRS)
In object-oriented analysis and design, candidate objects are identified as **nouns** in the problem domain:
- **Concrete nouns** (exist physically in the real world): `Customer`, `Car`.
- **Abstract nouns** (exist conceptually as events, contracts, or records): `Rental`, `Membership`, `Payment`, `Maintenance`.

```mermaid
classDiagram
    class Customer {
        +custID
        +custName
        +custAdd
        +custTelNo
    }
    class Rental {
        +custID
        +carRegNo
        +startDate
        +endDate
    }
    class Car {
        +carRegNo
        +carType
        +rentRate
    }
    class Membership {
        +memberID
        +custID
        +dateJoin
    }
    class Payment {
        +receiptNo
        +receiptDate
        +depositPay
        +totalPay
    }
    class Maintenance {
        +carRegNo
        +serviceDate
        +serviceType
        +serviceCharge
    }

    Customer "1" -- "*" Rental
    Rental "*" -- "1" Car
    Customer "1" -- "1" Membership
    Rental "1" -- "1" Payment
    Car "1" -- "*" Maintenance
```

#### Specialisation, Generalisation, and the Inheritance Hierarchy
When abstracting the **`Car`** object in CRS, vehicles categorize into four types:
1. **Normal car** (sedan / compact)
2. **Multi-purpose vehicle (MPV)**
3. **Sport utility vehicle (SUV)**
4. **Electric car (EV)**

Inspecting the **SUV** group reveals specific domain characteristics:
- Drive system: all-wheel drive (`AWD`) or front-wheel drive (`FWD`).
- Engine type: `gasoline` engine or `diesel` engine.
- Passenger capacity: some accommodate `7` passengers while others accommodate `5`.

These characteristics become attributes of the subclass `SuvCar` (some of which may overlap with sibling subclasses like `MpvCar`), while common attributes (`carRegNo`, `carType`, `rentRate`) are abstracted upward into the superclass `Car`:

```mermaid
classDiagram
    class Car {
        +carRegNo
        +carType
        +rentRate
    }
    class NormalCar {
        +numOfDoors
    }
    class SuvCar {
        +numOfSeat
        +engineType
        +driveSystem
    }
    class MpvCar {
        +numOfSeat
        +typeOfDoors
    }

    Car <|-- NormalCar : inherits
    Car <|-- SuvCar : inherits
    Car <|-- MpvCar : inherits
```

- **Generalisation (Bottom $\to$ Top):** Moving upward in the hierarchy abstracts shared traits into a generalized superclass (`Car`).
- **Specialisation (Top $\to$ Bottom):** Moving downward introduces specialized attributes and behaviors into subclasses (`NormalCar`, `SuvCar`, `MpvCar`), which automatically **inherit** the general attributes of the superclass.

---

### 3.5.3 Technique 2: Encapsulation and Information Hiding

**Encapsulation** bundles related data (attributes/characteristics) and behavior (operations/methods) into a single cohesive unit (such as a class), while **Information Hiding** restricts external visibility so that **only selected details are released to other parts of the system**.

- `Customer` and `Rental` classes each encapsulate their own attributes and operations.
- Object-oriented languages such as **Java** and **C++** enforce information hiding directly via access modifiers (`private`, `protected`, `public`).
- **Primary Engineering Benefit:** Hiding internal class details from external callers **minimizes the ripple effects of changes** in both design and implementation across the software system.

#### Case Study: Encapsulation and Information Hiding in CRS

In the CRS domain, `Customer` interacts with `Rental` strictly through public methods (`getRental(custID)`), never directly mutating `Rental`'s private `carRegNo` field:

```mermaid
classDiagram
    class Customer {
        -int custID
        -String custName
        -String custAdd
        -String custTelNo
        +setCust()
        +getCust() int
    }
    class Rental {
        -int custID
        -int carRegNo
        -Date startDate
        -Date endDate
        +setRental()
        +getRental(int custNum) int
    }

    Customer "1" -- "*" Rental : queries via public API
```

```java
public class Customer {
    Rental myRental;
    private int custID = 0;

    public Customer() {
        myRental = new Rental();
    }

    int getCust() {
        int carNo = 0;
        carNo = myRental.getRental(custID);
        // get car rented by customer
        return custID;
    }
}
```

```java
public class Rental {
    private int carRegNo = 0;

    public int getRental(int custNum) {
        // get rental details
        return carRegNo;
    }
}
```

Because `carRegNo` in `Rental` and `custID` in `Customer` are marked `private`, changing how `Rental` stores or computes registration numbers internally will not break `Customer`, provided the public signature `getRental(int custNum)` remains stable.

---

### 3.5.4 Technique 3: Coupling and Cohesion

**Coupling** and **Cohesion** are the two foundational structural metrics used to evaluate modular quality in software design:

- **Cohesion:** The extent to which the elements/modules inside a single component are **"functionally related"**—working together to fulfill a single, well-defined purpose.
- **Coupling:** The extent to which different components or modules are **dependent on each other** (degree of interdependence between modules).

```mermaid
flowchart LR
    subgraph M1 ["Module 1"]
        A((A)) ---|"Cohesion"| B((B))
    end
    subgraph M2 ["Module 2"]
        C((C))
    end
    subgraph M3 ["Module 3"]
        D((D))
    end
    subgraph M4 ["Module 4"]
        E((E)) ---|"Cohesion"| F((F))
        E ---|"Cohesion"| G((G))
    end

    A -.->|"Coupling"| D
    A -.->|"Coupling"| F
    B -.->|"Coupling"| E
    C -.->|"Coupling"| F
```

> [!important] The Golden Rule of Modular Design
> A well-engineered software design must strive for **Low Coupling** and **High Cohesion**:
> - **Low Coupling:** Group functions/classes into components so that cross-component interdependencies are minimized.
> - **High Cohesion:** Group classes and methods sharing the same functional responsibility inside the same component.

#### Operations Dependency and Detailed CRS Class Diagram
Relationships between classes express **operations dependency** (function calls and data flow), which directly drives coupling and cohesion:

```mermaid
classDiagram
    class Customer {
        +custID
        +custName
        +custAdd
        +custTelNo
        +setCust()
        +getCust()
    }
    class Rental {
        +custID
        +carRegNo
        +startDate
        +endDate
        +setRental()
        +getRental()
    }
    class Car {
        +carRegNo
        +carType
        +rentRate
        +setCar()
        +getCar()
    }
    class Membership {
        +memberID
        +custID
        +dateJoin
        +setMember()
        +getMember()
        +renewMember()
    }
    class Payment {
        +receiptNo
        +receiptDate
        +depositPay
        +totalPay
        +setPay()
        +getPay()
        +checkBalance()
    }
    class Maintenance {
        +carRegNo
        +serviceDate
        +serviceType
        +serviceCharge
        +setMaintenance()
        +getMaintenance()
    }

    Customer "1" -- "*" Rental
    Rental "*" -- "1" Car
    Customer "1" -- "1" Membership
    Rental "1" -- "1" Payment
    Car "1" -- "*" Maintenance
```

#### CRS Subsystem Packaging Example
Grouping the six CRS classes into three domain-aligned packages (`Client`, `Transaction`, `Vehicle`) illustrates cohesion within packages and coupling across packages:

```mermaid
flowchart LR
    subgraph ClientPkg ["<<package>> Client (High Cohesion)"]
        Customer["Customer"] --- Membership["Membership"]
    end
    subgraph TransactionPkg ["<<package>> Transaction (High Cohesion)"]
        Rental["Rental"] --- Payment["Payment"]
    end
    subgraph VehiclePkg ["<<package>> Vehicle (High Cohesion)"]
        Car["Car"] --- Maintenance["Maintenance"]
    end

    Customer -.->|"Coupling: getCust() calls getRental()"| Rental
    Rental -.->|"Coupling: queries Car"| Car
```

- **High Internal Cohesion:** `Customer` and `Membership` belong together in the `Client` package because both manage customer identity and loyalty state. Similarly, `Rental` + `Payment` cohere in `Transaction`, and `Car` + `Maintenance` cohere in `Vehicle`.
- **Controlled External Coupling:** When a clerk searches for a customer who rented a car on a particular date, `getCust()` in `Customer` (`Client` package) invokes `getRental()` in `Rental` (`Transaction` package), creating a well-defined cross-package dependency (coupling).

#### Anti-Pattern Example: Low Cohesion (DownloadAndStore)
The following Java class demonstrates **very low cohesion** because it forces three completely unrelated responsibilities—network I/O, format parsing, and database persistence—into one class:

```java
class DownloadAndStore {
    void downloadFromInternet() {
        // Connects to a remote server and downloads a file
    }

    void parseData() {
        // Parses the specific file data format to extract records
    }

    void savetoDatabase() {
        // Communicates with a database server to persist the records
    }

    void doEverything() {
        downloadFromInternet();
        parseData();
        savetoDatabase();
    }
}
```

Why `DownloadAndStore` exhibits **very low cohesion**:
1. `downloadFromInternet()` depends on HTTP/network protocols and server endpoints.
2. `parseData()` depends on file encoding and data syntax (e.g., JSON/CSV/XML).
3. `savetoDatabase()` depends on SQL/database drivers and connection pools.

> [!tip] Extra Notes: Refactoring Low Cohesion into High Cohesion
> Notice that every time the network library, data format, or database vendor changes, `DownloadAndStore` must be modified—violating the **Single Responsibility Principle (SRP)**. Refactoring it into three dedicated classes (`FileDownloader`, `DataParser`, `DatabaseRepository`) coordinated by a thin orchestrator yields **high cohesion** within each unit and **low, interface-based coupling** between them.

---

### 3.5.5 Technique 4: Decomposition and Modularisation

**Decomposition and modularisation** require dividing a complex problem into a structured hierarchy of smaller, manageable parts. Crucially, architects should **decompose and modularise a system while it is still small in size**, before complexity spirals out of control.

#### Case Study: Grabby Management Information System (MIS)
Consider building **Grabby MIS**, an enterprise platform uniting three major subsystems:
- **Car Rental System (CRS):** An *existing* subsystem already developed in Java.
- **Human Resource System (HRS):** A *new* subsystem to be developed.
- **Account Management System (AMS):** A *new* subsystem to be developed.

Decomposition proceeds hierarchically from whole system $\to$ subsystems (`HRS`, `CRS`, `AMS`) $\to$ **further decomposing each subsystem into 3 modules/packages** (Lecture 8, Slide 3 shows `CRS` decomposed into `Client`, `Transaction`, and `Vehicle`):

```mermaid
flowchart TD
    MIS["System (New): Grabby MIS"]
    HRS["Subsystem (New): HRS"]
    CRS["Subsystem (Existing): CRS"]
    AMS["Subsystem (New): AMS"]

    M1["Module: Client<br/>(Programmer A)"]
    M2["Module: Transaction<br/>(Programmer B)"]
    M3["Module: Vehicle<br/>(Programmer C)"]

    MIS --> HRS
    MIS --> CRS
    MIS --> AMS
    CRS --> M1
    CRS --> M2
    CRS --> M3
```

#### Engineering Benefits of Decomposition and Modularisation
1. **Easy Replacement:** Isolated modules can be swapped or upgraded without rewriting the surrounding system.
2. **Improved Comprehension and Maintenance:** Each module captures one focused feature of the problem, making code far easier to understand and maintain.
3. **High Reusability:** A well-structured, self-contained module can be reused in future projects or other subsystems.
4. **Parallel Team Allocation and Bottom-Up Integration:** Modules can be distributed across team members—for example, in CRS:
   - *Programmer A* implements package `Client` (`Customer`, `Membership`).
   - *Programmer B* implements package `Transaction` (`Rental`, `Payment`).
   - *Programmer C* implements package `Vehicle` (`Car`, `Maintenance`).
   - Upon completion, programmers integrate their packages into a complete subsystem (`CRS`), and once all subsystems (`HRS`, `CRS`, `AMS`) are completed, the team integrates them into the complete **Grabby MIS**.

---

### 3.5.6 Technique 5: Separation of Interface and Implementation

Grounded in **separation of concerns**, a sound software design enforces **three distinct architectural levels of separation** represented as layered packages:

```mermaid
flowchart TB
    L1["First Level: <<package>> Interface<br/>(Handles user interaction events, e.g., buttons, forms)"]
    L2["Second Level: <<package>> ProblemDomain<br/>(Business logic & domain entities, e.g., rental list)"]
    L3["Third Level: <<package>> Database<br/>(Physical persistence & all stored data)"]

    L1 -.->|"depends on"| L2
    L2 -.->|"depends on"| L3
```

1. **First Level — Interface:** Handles all user interaction events with the system (e.g., UI screens, buttons, input validation).
2. **Second Level — Problem Domain (Business Logic):** Implements domain rules, workflows, and entities (e.g., calculating rental duration, managing the rental list).
3. **Third Level — Database (Physical Storage):** Manages persistent data storage and retrieval.

> [!note] Eliminating Ripple Effects
> Separating these three tiers minimizes inter-layer dependencies, ensuring that modifications at one level (such as redesigning the UI or migrating the database engine) **do not cause cascading ripple effects** across the remaining levels.

---

### 3.5.7 Technique 6: Sufficiency, Completeness, and Primitiveness (SCP)

**Sufficiency, Completeness, and Primitiveness (SCP)** serve as the quality criteria for specifying a sound domain abstraction:

1. **Sufficiency & Completeness:**
   - A good design captures an accurate abstraction of the real-world problem to be solved by a computerised system.
   - It does **not** mean including every conceivable real-world attribute; rather, the modeled data must be **sufficient** to satisfy the scope of the business logic and rules.
   - **CRS Example (Sufficiency, Lecture 8, Slide 10):** If the `carType` attribute in class `Car` sufficiently stores a descriptive string such as `"SUV-Chevrolet Captiva AWD 2.0 Diesel"`, then creating a dedicated subclass `SuvCar` (with `numOfSeat`, `engineType`, `driveSystem`) is **unnecessary** (crossed out in the design) and over-engineers the hierarchy:

```mermaid
classDiagram
    class Car {
        +carRegNo
        +carType
        +rentRate
    }
    class NormalCar {
        +numOfDoors
    }
    class SuvCar_Eliminated {
        <<Eliminated / Redundant>>
        +numOfSeat
        +engineType
        +driveSystem
    }
    class MpvCar {
        +numOfSeat
        +typeOfDoors
    }
    Car <|-- NormalCar
    Car <|.. SuvCar_Eliminated : "Unnecessary (covered by carType)"
    Car <|-- MpvCar
```

2. **Primitiveness:**
   - Primitiveness ensures that **no redundant derived attribute** is persisted unnecessarily in the physical database when its value can be computed from existing primitive attributes.
   - **General Example:** `age` is not primitive because it can be derived via $\text{age} = \text{currentDate} - \text{dateOfBirth}$.
   - **CRS Example (Complete yet Primitive):** While `totalPay` in class `Payment` appears necessary in the conceptual design, it is **not a primitive attribute** because it can be derived dynamically from `rentRate` in class `Car` and the rental duration calculated from the difference between `startDate` and `endDate` in class `Rental`:
     $$\text{totalPay} = \text{Car.rentRate} \times (\text{Rental.endDate} - \text{Rental.startDate})$$

---

### 3.5.8 Class Activity: USM Campus Online (Student Portal)

Identify which of Moore's six design principles (`Abstraction`, `Coupling and Cohesion`, `Decomposition and Modularisation`, `Encapsulation and Information Hiding`, `Separation of Interface and Implementation`, `Sufficiency, Completeness and Primitiveness`) corresponds to each scenario:

1. A class in `Registration` package links to a class in `Student` package.
2. `Calendar` package can be integrated with the website, but its internal functions cannot be changed.
3. A change in the `Registration` interface does not affect the functions in the package.
4. `User` class keeps general details of all registered users of the website that are inherited by subclasses.
5. Class `Profile` links to class `Hostel` inside the `Student` package.
6. `Age` is derived from the IC number of class `Profile`.

> [!tip]- Principle Identification Analysis
> 1. **Coupling (Coupling & Cohesion):** Cross-package linkage between `Registration` and `Student` exemplifies inter-module **coupling**.
> 2. **Encapsulation & Information Hiding / Modularisation:** Integrating `Calendar` as a pluggable unit whose internal functions are locked from external modification reflects **encapsulation & information hiding** (enabling safe modular reuse).
> 3. **Separation of Interface & Implementation:** Isolating UI/interface changes from underlying business functions demonstrates **separation of interface and implementation**.
> 4. **Abstraction:** Factoring shared user properties into a `User` superclass inherited by specialized subclasses applies **abstraction** (generalisation/specialisation).
> 5. **Cohesion / Decomposition & Modularisation:** Grouping `Profile` and `Hostel` within the same domain-focused `Student` package reflects intra-module **cohesion** within a modularized boundary.
> 6. **Sufficiency, Completeness & Primitiveness:** Deriving `Age` from an IC number rather than storing redundant derived state enforces **primitiveness**.

---

## 3.6 SOLID Object-Oriented Design Principles

Building upon Moore's single-responsibility and modularity foundations, the **SOLID principles** provide a broader, industry-standard framework for maintainable object-oriented design:

```mermaid
flowchart TD
    SOLID["SOLID Principles"]
    SRP["S: Single Responsibility (SRP)<br/>One job, one reason to change"]
    OCP["O: Open/Closed (OCP)<br/>Closed to modification, open to extension"]
    LSP["L: Liskov Substitution (LSP)<br/>Subclasses safely replace superclasses"]
    ISP["I: Interface Segregation (ISP)<br/>Smallest possible isolated interfaces"]
    DIP["D: Dependency Inversion (DIP)<br/>High & low levels depend on abstractions"]

    SOLID --> SRP
    SOLID --> OCP
    SOLID --> LSP
    SOLID --> ISP
    SOLID --> DIP
```

| Principle | Core Mandate | Architectural & Quality Impact |
| :--- | :--- | :--- |
| **Single Responsibility Principle (SRP)** | A class must have **only one job** and **only one reason to change**. | Prevents coupling of unrelated responsibilities inside a single class, protects against unintended breakage during edits, and maximizes **cohesion**. |
| **Open/Closed Principle (OCP)** | Once created and tested, a class should be **closed to modification**, yet **open to extension**. | Prevents introducing regressions into tested code when requirements evolve; new behavior is added via extension (e.g., inheritance, polymorphism, or strategy interfaces). |
| **Liskov Substitution Principle (LSP)** | Objects of a superclass must be replaceable with objects of its subclasses without impairing program behavior or performance. | If `B` is a subclass of `A`, instances of `B` must honor `A`'s behavioral contract so clients can substitute `B` for `A` seamlessly. |
| **Interface Segregation Principle (ISP)** | Each class should expose an isolated interface, and dependencies should rely on the **smallest possible interface**. | Prevents bloated, cumbersome "fat" interfaces that force clients to depend on methods they never use, reducing unnecessary coupling. |
| **Dependency Inversion Principle (DIP)** | High-level modules must **not** depend on low-level modules; **both should depend on abstractions**. | Example: A high-level business module needing logging references an abstract `Logger` interface rather than a concrete low-level logging library—allowing the logging implementation to be swapped freely in the future. |

---

## 3.7 Pragmatic Software Engineering Principles: KISS, YAGNI, and DRY

Alongside SOLID, three pragmatic engineering maxims guide day-to-day design and implementation decisions:

1. **KISS (Keep It Simple, Stupid!):**
   - Avoid needless architectural or algorithmic complexity.
   - Write clear, straightforward code and structures that are easy to implement, debug, and maintain.
2. **YAGNI (You Ain't Gonna Need It):**
   - Do not get ahead of actual requirements by engineering speculative features before they are genuinely needed.
   - Implementing functionality only when required prevents wasted effort and accidental complexity.
3. **DRY (Don't Repeat Yourself):**
   - Aligned with SRP, every distinct piece of logic or knowledge should exist **only once** in the entire system.
   - Eliminating duplication encourages reusable abstractions that scale cleanly and remain easy to maintain.

---

## 3.8 Other Software Design Issues and Distributed Systems

Beyond object-oriented design principles, architects must address six systemic engineering issues that arise because most modern computer-based systems operate as **distributed systems** rather than isolated single-machine applications.

### 3.8.1 Distributed Systems Foundations and Examples

> [!info] Definition: Distributed System
> A **distributed system** is a collection of independent computers that appears to the user as a **single coherent system**, involving several networked computers rather than a single application executing on one machine.

Because system components execute across independently managed nodes connected by a network, designers must explicitly account for:
1. **Independent Node Management:** Parts of the system run on separate, autonomously managed computers.
2. **Network Characteristics:** Network **latency** (transmission delay) and **reliability** (packet loss, partitions, node crashes).

```mermaid
flowchart TB
    subgraph Nodes ["Distributed System Topology"]
        WS["Workstations"]
        PC["Personal Computers"]
        LAN["Local Area Network (LAN)"]
        WAN["Wide Area Network Gateway"]
        FS["File Servers"]
        SRV["Login, Print & Application Servers"]
    end

    WS <--> LAN
    PC <--> LAN
    LAN <--> WAN
    LAN <--> FS
    LAN <--> SRV
```

#### Real-World Distributed Systems Across Five Domains

| Domain | Representative Distributed Systems |
| :--- | :--- |
| **1. Information Society** | Search engines (Google), Wikipedia, Websites, Cloud services, MySejahtera, MyDigitalID |
| **2. Education** | E-learning platforms, MOOCs (Massive Open Online Courses), Virtual learning environments |
| **3. Environmental Management** | Sensor networks monitoring earthquakes, floods, and tsunamis (e.g., NASA's Earth Observing System) |
| **4. Finance & Commerce** | Online banking, Amazon, eBay, PayPal |
| **5. Creative Industries & Entertainment** | Online gaming, YouTube, Spotify, Netflix |

#### Benefits of Developing Systems as Distributed Systems
1. **Resource Sharing:** Enables sharing hardware and software resources across networked computers—including file services, printing services, databases/disks, processors, and servers.
2. **Concurrency:** Allows multiple processes to execute simultaneously, permitting concurrent access to a single service by multiple clients.
3. **Fault Tolerance:** Sustains partial hardware or software failures gracefully—informing users to retry later or recovering and rolling back state after a server crash.

### 3.8.2 Taxonomy of the Six Software Design Issues

```mermaid
flowchart LR
    Issues["Six Key Software Design Issues"]
    I1["1: Concurrency<br/>Synchronize multi-process execution"]
    I2["2: Control & Event Handling<br/>React to external & temporal events"]
    I3["3: Distribution of Components<br/>Partition & communicate across processors"]
    I4["4: Error & Exception Handling<br/>Handle SW/HW faults & constraint violations"]
    I5["5: Interaction & Presentation<br/>Effective & efficient UI dialogue"]
    I6["6: Data Persistence<br/>Manage permanent vs. volatile data"]

    Issues --> I1
    Issues --> I2
    Issues --> I3
    Issues --> I4
    Issues --> I5
    Issues --> I6
```

---

## 3.9 Issue 1: Concurrency

**Concurrency** addresses how to **synchronize the execution of systems with multiple processes** so that operations execute both correctly (without race conditions) and efficiently.

### 3.9.1 Representing Concurrency: UML Activity Diagrams and Runtime Views

Architects answer two fundamental questions when designing concurrency (Lecture 9, Slides 7–8):

1. **What UML notation represents concurrency among objects?**
   - **UML Activity Diagrams** use a **fork node** (depicted as a thick synchronization bar) to split a single control flow into multiple **concurrent flows of actions**, and a **Merge node (does not synchronize)** to reconverge downstream invoice receipts.
   - *Figure 8.7 — Adventure Builder Order Processing Example (Slide 7):* Across six activity partitions (`Consumer Web Site`, `Order Processing Center`, `Bank`, `Activity Supplier`, `Lodging Provider`, `Airline Provider`): `Receive order` $\to$ `Verify credit card` $\to$ `Check balance` $\to$ decision: if `[insufficient balance]`, `Notify customer of failure` $\to$ Final node; if `[sufficient balance]`, `Fill order` enters a **Fork node** dispatching three concurrent supplier orders (`Process activity order` $\to$ `Send activity invoice`, `Process lodging order` $\to$ `Send lodging invoice`, `Process airline order` $\to$ `Send airline invoice`). Each invoice is received by `Receive ... invoice` accept-event actions, passes through a **Merge node (does not synchronize)** $\to$ `Update order status` $\to$ decision (`[order failed]` $\to$ `Notify customer of failure` vs. `[order complete]` $\to$ `Notify customer of success`) $\to$ Final node.

```mermaid
flowchart TD
    subgraph AdvAct["Figure 8.7: Adventure Builder Concurrency Activity Diagram (Slide 7)"]
        direction TB
        Init((Initial)) --> RO["[Consumer Web Site] Receive order"]
        RO --> VCC["[Order Processing Center] Verify credit card"]
        VCC --> CB["[Bank] Check balance"]
        CB --> D1{"Balance?"}
        D1 -->|"[insufficient balance]"| NCF["Notify customer of failure"]
        NCF --> EndNode(((Final)))
        D1 -->|"[sufficient balance]"| FO["Fill order"]
        FO --> ForkBar["=== Fork Node ==="]
        ForkBar --> PAO["[Activity Supplier] Process activity order"] --> SAI["Send activity invoice"] --> RAI["Receive activity invoice"]
        ForkBar --> PLO["[Lodging Provider] Process lodging order"] --> SLI["Send lodging invoice"] --> RLI["Receive lodging invoice"]
        ForkBar --> PArO["[Airline Provider] Process airline order"] --> SArI["Send airline invoice"] --> RArI["Receive airline invoice"]
        RAI --> MergeNode{"Merge Node (does not synchronize)"}
        RLI --> MergeNode
        RArI --> MergeNode
        MergeNode --> UOS["Update order status"]
        UOS --> D2{"Status?"}
        D2 -->|"[order failed]"| NCF
        D2 -->|"[order complete]"| NCS["Notify customer of success"] --> EndNode
    end
```

2. **Which architectural structure designs concurrency or shows a runtime view?**
   - The **Component-and-Connector (C&C) structure/view** models runtime concurrency (Slide 8): concurrent client instances (`Client Teller 1..N`) attached to a `Publish-Subscribe` connector and `Client-Server Request/Reply` connectors to `Account Server-Main` and `Account Server-Backup`, both linked via `Database Access` connectors to `Account Database`, alongside an `Administrative` (`Database Application`) component also connected via `Database Access` to `Account Database`.

```mermaid
flowchart TD
    subgraph RuntimeCC["Runtime Concurrency C&C View (Lecture 9, Slide 8)"]
        direction TB
        PubSub["Publish-Subscribe Connector"]
        Tellers["Client Teller 1..N (Client)"]
        SrvMain["Account Server-Main (Server)"]
        SrvBak["Account Server-Backup (Server)"]
        AccDB[("Account Database (Database)")]
        AdminApp["Administrative (Database Application)"]

        PubSub ---|"Attachment"| Tellers
        Tellers -.->|"Client-Server Request/Reply"| SrvMain
        Tellers -.->|"Client-Server Request/Reply"| SrvBak
        SrvMain ---|"Database Access"| AccDB
        SrvBak ---|"Database Access"| AccDB
        AccDB ---|"Database Access"| AdminApp
    end
```

### 3.9.2 Concurrency Case Study: CRS Online Reservation and Time Constraints

A customer reserves, confirms, and pays for a car rental online **by making the payment using a credit card**. This concurrent transaction involves three objects:
- **Active object:** `:Customer` (initiates its own control thread)
- **Passive objects:** `:Rental` and `:Payment`

**Execution & Synchronization Protocol:**
1. `:Customer` initiates the control thread at `t = now` when the customer clicks to rent the chosen car.
2. `:Customer` sends `signal1` to `:Rental` instructing `:Rental` to **hold/lock the chosen car** until confirmed—preventing other concurrent customers from booking the same vehicle.
3. Once the customer clicks the payment button, `:Rental` invokes `:Payment` via `signal2`.
4. **Time Constraints:**
   - **Transaction deadline:** The entire transaction must finish within **2 minutes** (`{t..t + 120}`).
   - **Payment duration:** Payment confirmation must complete within **30 seconds** (`{d..d + 30}`).
   - **Timeout behavior:** If the customer takes $> 30$ seconds to confirm payment, `:Payment` does not complete/is aborted (`signal3`) and `:Rental` terminates by returning a **"callback"** message (`signal4`) to `:Customer`.

```mermaid
sequenceDiagram
    participant C as Customer
    participant R as Rental
    participant P as Payment

    Note over C: t = now (Start rental, max 120s)
    C->>R: signal1 - Hold chosen car until confirmed
    activate R
    R->>P: signal2 - Invoke payment on button click
    activate P
    Note over P: Duration constraint d..d+30 seconds
    P-->>R: signal3 - Payment result or timeout over 30s
    deactivate P
    R-->>C: signal4 - Callback confirmation or termination
    deactivate R
```

---

## 3.10 Issue 2: Control and Handling of Events

**Control and handling of events** organizes software to react accurately to both **external** and **temporal** events.

- Once an object is instantiated, it enters a **state** resulting from events that assign values to its attributes.
- **External Event:** Triggered by an external user or system input—for example, a customer submitting `startDate` and `endDate` online to create a `Rental` reservation, establishing whether the vehicle is currently reserved.
- **Temporal Event:** Triggered automatically by the passage of time—for example, the system periodically compares `endDate` against `currentDate`. When $\text{endDate} < \text{currentDate}$, the system transitions the car's rental state from `"Rented"` to `"Available"`.

### 3.10.1 UML State Machine (Statechart) Modeling for CRS

Not every class requires a state machine diagram: `Customer` has no significant lifecycle state transitions, whereas `Rental` undergoes critical state changes. Therefore, UML **state machine diagrams** (also called **statechart diagrams**) are authored exclusively for state-driven classes like `Rental`:

```mermaid
stateDiagram-v2
    [*] --> InProcess : Car is rented
    InProcess --> Rented : "[startDate <= currentDate <= endDate]"
    Rented --> Available : "[endDate < currentDate]"
    Available --> [*] : Car is returned
```

---

## 3.11 Issue 3: Distribution of Components

**Distribution of components** determines how multi-processor or multi-node systems are partitioned into modular software parts that communicate reliably across platforms.

### 3.11.1 Component Taxonomy and Strategic Value

> [!info] Definition: Component (Lecture 9, Slide 16)
> A **component** is a modular, catalogued, and easily replaceable implementation construct (e.g., Java libraries, JavaBeans) that exposes a formal **interface** to communicate with other applications or subsystems. A **subsystem** itself can be considered a component because it has an interface to communicate and integrate with other subsystems or components. (By analogy to a **library**, reusable programs are catalogued and categorized like books so engineers can locate and reuse them easily.)

| Component Acquisition Strategy | Description & Examples |
| :--- | :--- |
| **Develop Own Component** | Build generic, reusable **utility classes** (e.g., a standard website layout interface component `comInterface`) that teammates import across multiple projects. |
| **Buy or Get Free Component** | Adopt third-party commercial components, SDK-bundled modules (e.g., Java applets), or free **Open-Source Software (OSS)** / freeware libraries. |

**Why Components Are Important:**
1. **Standardized Source Reuse:** Teams import proven components rather than rewriting boilerplate logic.
2. **Plug-and-Play Replaceability:** Compiled executable artifacts (such as `CRS.jar` implementing `CRS Client` in a UML **component diagram**) can be swapped cleanly.
3. **Cross-Language & Cross-Platform Communication:** Distributed components may be authored in different programming languages and run on heterogeneous operating systems.

```mermaid
flowchart BT
    JAR["<<artifact>> CRS.jar"] -.->|"realizes / deploys"| CLIENT["<<component>> CRS Client"]
```

### 3.11.2 Distributed Information Systems: X-Rent Case Study

Components may be **collocated** (same machine) or **distributed** across geographic networks supported by distributed management systems, **Object Request Brokers (ORBs)**, or **Service-Oriented Architecture (SOA)**.

Consider **X-Rent Company**, which expanded with branches in **Kuala Lumpur** and **Johor** and database servers in **Langkawi** and **Kuala Lumpur**. An **Object Request Broker (Broker)** serves as **middleware** routing requests between the distributed client process and remote server processes:

```mermaid
flowchart LR
    Client["Client Process<br/>(Johor Branch)"] <--> Broker["Object Request Broker<br/>(Middleware)"]
    Broker <--> Srv1["Server Process<br/>(Langkawi)"]
    Broker <--> Srv2["Server Process<br/>(Kuala Lumpur)"]
```

### 3.11.3 Multiple Processes vs. Multiple Processors

Because components execute as OS **processes**, designers must distinguish logical concurrency from physical parallelism:

| Execution Model | Logical & Physical Mapping | Timing Suitability & Real-World Examples |
| :--- | :--- | :--- |
| **Passive Objects / Sequential** | Run on the **same logical processor** on the **same physical processor**. | Strictly sequential, non-concurrent execution. |
| **Multiple Concurrent Processes (Single CPU)** | Implemented on **different logical processors** sharing the **same physical processor** via multitasking time-slicing. | Suitable when **no strict time constraint** applies (e.g., **Windows XP** / Windows multi-tasking OS shown in Task Manager: `Apps` + `Background processes`); strict deadlines require a **scheduler program**. |
| **Multi-Processor Environment** | Each task executes on **different physical processors** concurrently. | Essential for **real-time systems** that cannot tolerate execution-time deadline lapses (e.g., **flight radar systems**). |

---

## 3.12 Issue 4: Error and Exception Handling

Both hardware and software failures can occur unpredictably. Good design anticipates faults and communicates clearly with users:

1. **Guidelines for Informative Error Messages:**
   - Must be **concise yet understandable** (never cryptic).
   - Must explain the **type of error** that occurred.
   - Must offer **possible next actions** (e.g., prompting a `"Yes"` / `"No"` / `"Cancel"` choice or listing troubleshooting steps).
2. **Three Categories of Failures & Exceptions:**
   - **Action or Event Failure (User-Triggered):** E.g., copying an image in Microsoft Word and closing the app before pasting triggers an informative dialog asking whether to preserve the Clipboard image for other applications (`Yes` / `No` / `Cancel`).
   - **Software Failure (System/Network-Triggered):** E.g., system hangs or a browser failing to load a webpage displays a clear notice (*"The page cannot be displayed"*) paired with actionable troubleshooting steps (*Refresh*, verify URL spelling, run *Diagnose Connection Problems*).
   - **Exception or Violation of Constraints (Invalid Data Entry):** Form input fields map directly to class diagram attributes and database column types (e.g., `Customer.custID` is `Integer`, `custName` is `String`). Entering alphabetic characters into `custID` violates type constraints; exception handling intercepts the violation and alerts the user before corrupting database records.

---

## 3.13 Issue 5: Interaction and Presentation

**Interaction and presentation** organizes how software communicates with and responds to users effectively and efficiently—covering form layout (button placement at top, bottom, left, or right), combining menus with buttons, and choosing text labels vs. icons (text buttons avoid ambiguity when icons are unfamiliar).

### 3.13.1 The Dialogue Metaphor

Human–computer interaction follows a **dialogue metaphor**:
- **User $\to$ System:** Users send input data and set controls to direct actions (including accessible inputs such as **voice input** for blind users).
- **System $\to$ User:** Systems respond with prompts, requested data, status indicators, error alerts, and guidance.
- *Modern Applications:* AI customer-service chatbots, smart home assistants, and interactive online help wizards.

### 3.13.2 Four Characteristics of Good Dialogues (Bennett et al., 2006)

| Characteristic | Engineering Guideline | Concrete Example |
| :--- | :--- | :--- |
| **1. Consistency** | Standardize commands, formats, layouts, color codes, button labels, and button locations across the entire UI. | If one form places `Add`, `Edit`, `Delete`, `Find` buttons at the bottom, all other data-entry forms must mirror that exact layout and placement. |
| **2. Appropriate User Support** | Provide contextual help messages, error-recovery advice, linked help levels, hover **tooltips**, and **status bar** messages. | Microsoft Word status bar indicators and toolbar icon tooltips. |
| **3. Adequate Feedback from System** | Confirm every user dialogue action or direct manipulation promptly. | Clicking `OK` produces immediate confirmation and advances cleanly to the next workflow event. |
| **4. Minimal User Input** | Minimize typing to prevent data-entry errors by using lookup codes, dropdown selections, **allowing users to edit values already entered if there is an error**, and sensible defaults. | Returning X-Rent members enter only their **membership number** rather than retyping full personal details. |

---

## 3.14 Issue 6: Data Persistence

**Data persistence** governs how long-lived data is archived in permanent storage versus temporary memory:

- **Persistent Data:** Captured via system forms (e.g., `Customer`, `Rental`, `Payment` records) and retained permanently in secondary storage (database) until explicitly deleted by users. Persistent data **must be modeled as attributes in class diagrams**.
- **Volatile Data:** Intermediate or computed data (e.g., calculating rental day count from `startDate` and `endDate`) held temporarily in RAM and erased when the program exits.

### 3.14.1 The Space vs. Execution Time Trade-Off (Link to Primitiveness)

Because database storage is finite and costly, designers must evaluate the trade-off between **physical disk space** and **runtime execution time**—a decision directly tied to **Primitiveness** (Section 3.5.7):

- **Option A — Recompute on Demand (Prioritizes Space / Primitiveness):** Store only the customer's Identity Card (IC) number; extract the first 6 digits and compute $\text{age} = \text{currentDate} - \text{birthDate}$ dynamically whenever needed. Saves storage space, but incurs CPU computation on every query.
- **Option B — Persist Derived Attribute (Prioritizes Execution Time):** Compute age once and store it persistently in the database. Faster reads, but consumes extra storage and risks staleness over time unless updated.

---

## 3.15 Review Exercises: Software Design Issues

### 3.15.1 Issue-to-Description Matching

| Design Issue | Core Responsibility Description |
| :--- | :--- |
| **Error and exception handling** | How to prevent and tolerate faults and deal with exceptional conditions. |
| **Distribution of components** | How the software is distributed on the hardware and how components communicate. |
| **Data persistence** | How long-lived data is to be handled. |
| **Concurrency** | How to organize the flow of data and the flow of control across concurrent executions. |
| **Control and handling of events** | How to handle external and temporal events through various mechanisms. |
| **Interaction and presentation** | Which approach to use to interact effectively and efficiently with users. |

### 3.15.2 True / False Diagnostic Assessment (With Solutions)

| # | Statement | Answer & Explanation |
| :--- | :--- | :--- |
| **1** | One benefit of distributed systems is that multiple clients can access the same service concurrently. | **True.** Concurrent multi-client access to shared services is a core advantage of distributed systems. |
| **2** | Concurrency requires synchronizing multiple processes to ensure correct and efficient execution. | **True.** Synchronization prevents race conditions and coordinates parallel threads safely. |
| **3** | Control and handling of events focuses only on user-generated events and ignores temporal events. | **False.** It handles **both** external (user-generated) events and temporal (time-triggered) events such as state transitions. |
| **4** | Error and exception handling should display cryptic technical messages so users do not get confused. | **False.** Error messages must be **clear, concise, and informative**, explaining what happened and suggesting next actions. |
| **5** | Interaction and presentation issues focus on designing effective user interfaces, such as placement of buttons or use of icons. | **True.** Layout, navigation, button placement, and icon vs. text clarity are central to UI effectiveness and efficiency. |
| **6** | The dialogue metaphor refers to a back-and-forth message exchange between users and the system. | **True.** Users send inputs/controls and the system replies with outputs, prompts, and status updates. |
| **7** | Data persistence refers to temporary memory that is deleted once the system is closed. | **False.** Persistent data is stored **permanently in secondary storage (database)**, whereas temporary memory erased on exit is **volatile** data. |

---

# Topic 4: Software Quality Analysis and Evaluation

> [!abstract] Learning Outcomes & Framing (Topic 4, Lecture 10 Slides 3–4)
> By the end of this topic, students should be able to:
> 1. Identify quality attributes of software design.
> 2. Choose suitable evaluation techniques for a software design.
> 3. Apply good interface practices in design (Humanising HCI).
> 4. Perform quantitative measures for software design (LOC, Function Points, Cyclomatic Complexity).
>
> *Guiding Reflection:* *"In your opinion, what is software quality?"*

## 4.1 Software Quality, Quality Attributes, and Quality Models

Software quality cannot be evaluated vaguely; it must be specified quantitatively through explicit **quality attributes**, governed by **quality requirements**, and structured using standardized **quality models**.

### 4.1.1 Quality Attributes (WHAT?) vs. Quality Requirements (HOW?)

> [!info] Definitions: Quality Attribute vs. Quality Requirement
> - **Quality Attribute (WHAT?):** A **measurable or testable property** of a system used to indicate how well the system satisfies the needs of its stakeholders (e.g., *Maintainability*, *Portability*, *Reliability*, *Usability*). Quality attributes must be **objective** and specified **in sufficient detail**.
> - **Quality Requirement (HOW?):** A **specification of the acceptable values** of a quality attribute that must be satisfied by the system.

> [!warning] Omission Hazard in Requirements Specifications
> Leaving particular quality attributes out of a requirements specification implies to developers that those attributes are unimportant—even when they were actually omitted due to a lack of understanding of the quality or how to specify it measurably.

### 4.1.2 Survey of Classical and Standard Quality Models

A **quality model** is a formal specification of the required characteristics that a software system must exhibit:

| Quality Model | Core Structural Organization |
| :--- | :--- |
| **McCall Quality Model** | Organizes software quality around three operational uses: **Product Revision**, **Product Operations**, and **Product Transition**. |
| **Boehm Quality Model** | Shares a common subset of factors with McCall's model while introducing additional hierarchical quality attributes. |
| **ISO/IEC 9126-1:2001 Standard** | Defines six canonical quality characteristics: **Functionality**, **Reliability**, **Usability**, **Efficiency**, **Maintainability**, and **Portability**. |
| **Moore's Quality Model** | Classifies quality attributes into **three main categories** based on observability and structural locus (execution-observable, non-execution-observable, intrinsic). |

### 4.1.3 Moore's Three Categories of Quality Attributes

```mermaid
flowchart TD
    QM["Moore's Three Categories of Quality Attributes"]
    C1["1: Observable During Execution<br/>(Viewed while running software)<br/>• Functionality, Performance<br/>• Reliability, Usability"]
    C2["2: Not Observable During Execution<br/>(Cannot be viewed at runtime)<br/>• Modifiability, Portability<br/>• Reusability, Testability"]
    C3["3: Intrinsic to Architecture or Design<br/>(Built-in to structural blueprints)<br/>• Traceability, Consistency<br/>• Completeness"]

    QM --> C1
    QM --> C2
    QM --> C3
```

### 4.1.4 Case Study: Quality Attributes in X-Rent Sdn Bhd (MIS & CRS)

**X-Rent Sdn Bhd** is a car rental company operating on Langkawi Island (owned by Mr. Adam), serving local and foreign tourists via a **Management Information System (MIS)** composed of three subsystems: **Car Rental System (CRS)**, **Human Resource System (HRS)**, and **Account Management System (AMS)**.

| Category | Quality Attribute | Description and Concrete CRS Example |
| :--- | :--- | :--- |
| **Observable during execution** | **Performance** | How fast the system responds, its capacity, and behavior under heavy loads. *Example:* How many users can access the online CRS concurrently? |
| **Observable during execution** | **Reliability** | Ability to perform a specified function within a specified time. *Example:* Online rental payment is charged immediately upon user confirmation. |
| **Observable during execution** | **Usability** | Useful interface features supporting end users. *Example:* After making an online rental reservation, users review full booking details before confirming online payment. |
| **Not observable during execution** | **Portability** | Ability of the software to execute across different platforms. *Example:* CRS can be browsed seamlessly on both Windows and Linux operating systems. |
| **Not observable during execution** | **Reusability** | Degree to which object-oriented components can be reused. *Example:* The `Rental` class can be reused across other rental products and services. |
| **Not observable during execution** | **Testability** | Ease with which software can be tested effectively. *Example:* Reservation data can be entered via forms and systematically tested for online booking. |
| **Intrinsic to architecture or design** | **Traceability** | Ease of tracing software modifications across affected components. *Example:* A change in the `Rental` class can be traced immediately across all dependent classes. |
| **Intrinsic to architecture or design** | **Consistency** | Adherence to standardized design conventions. *Example:* All navigation menus must appear on the left side across every webpage of the CRS website. |
| **Intrinsic to architecture or design** | **Completeness** | Assurance that all requirements are captured in the design. *Example:* Every functional requirement of CRS is modeled in corresponding UML diagrams. |

---

## 4.2 Quality Analysis and Evaluation Techniques Overview

Design quality cannot be verified by a single method. Engineers combine **three overarching categories of evaluation techniques**—two static and one dynamic:

```mermaid
flowchart LR
    Tech["Design Quality Evaluation Techniques"]
    A["A: Software Design Reviews (Static)<br/>Verify design artefacts manually/collaboratively<br/>• Technical reviews (architecture & design)<br/>• Inspections, walkthroughs, informal reviews"]
    B["B: Static Analysis (Static, Non-Executable)<br/>Automated verification without execution<br/>• Fault-tree analysis<br/>• Automated cross checking & SCA tools"]
    C["C: Simulation and Prototyping (Dynamic)<br/>Evaluate runtime behavior & UX dynamically<br/>• Simulation of critical systems<br/>• Exploratory prototyping"]

    Tech --> A
    Tech --> B
    Tech --> C
```

---

## 4.3 Technique A: Software Design Reviews (SDR)

A **review** is an evaluation of a software product to ascertain discrepancies from planned results and recommend improvements. Reviews are applicable at **any stage of the SDLC** to uncover errors early—when they are cheapest to fix—and are typically group-based, varying from quite informal to rigorously formal.

### 4.3.1 Taxonomy and Formality Spectrum of SDRs

```mermaid
flowchart BT
    L4["Informal Review (Lowest Formality)<br/>No formal process or guidelines; e.g., XP pair review<br/>Goal: Inexpensive learning & understanding"]
    L3["Walkthrough<br/>Author-led step-by-step presentation<br/>Goal: Learning, common understanding & finding defects"]
    L2["Technical Review<br/>Peer examination led by moderator<br/>Goal: Discussion, decisions, spec conformity & defect finding"]
    L1["Inspection (Highest Formality)<br/>Checklist-driven peer examination with metrics & logged results<br/>Goal: Finding defects rigorously"]

    L4 --> L3 --> L2 --> L1
```

| SDR Type | Primary Purpose | Process Structure & Participants |
| :--- | :--- | :--- |
| **Inspection** | Finding defects | Criteria defined in formal **checklists**; peer examination led by a **moderator**; limited scope assigned per inspector; collects quantitative **metrics** and documented defect logs. |
| **Technical Review** | Discussing, decision making, finding defects, checking spec conformity and regulatory adherence | Structured peer examination led by a **moderator** with documented outcomes. |
| **Walkthrough** | Learning, gaining understanding, finding defects | Step-by-step presentation led by the **author** to gather feedback and establish a common understanding of the artifact. |
| **Informal Review** | Inexpensive feedback, understanding, learning | Single review with **no formal process** or strict guidelines; may review own or peer's design (e.g., **peer-review in eXtreme Programming (XP)**). |
| **Management Review** | Project governance & milestone tracking | Evaluates progress, schedules, and resource alignment against management plans. |

### 4.3.2 Software Inspections: Verification Scope, Process, and Log Forms

Software inspections verify two complementary artifact classes:
- **Document Inspection / Review:** Audits phase documents (`project plans`, quality instructions in the company repository, correction of completed work, and compliance/relevance) for quality, correctness, and relevance.
- **Code Inspection / Review:** Audits `"computer file"` artifacts (models, program source files, test scenarios) for readability, presence and pertinence of comments, and compliance with the design.

#### End-to-End Software Inspection Process

```mermaid
flowchart LR
    IN["Inputs:<br/>Work Product & Resources<br/>(Procedures, Tools, Schedule & Staff Time, Training)"] --> P["1: Planning<br/>(Select Inspection Team)"]
    P --> O["2: Overview Meeting<br/>(Present Background Info)"]
    P -.->|"Optional bypass"| PR["3: Preparation<br/>(Identify Potential Defects)"]
    O --> PR
    PR --> IM["4: Inspection Meeting<br/>(Find & Record Defects)"]
    IM --> TH["Third Hour<br/>(Open Issues / Solutions)"]
    IM --> RW["5: Rework<br/>(Fix Defects)"]
    TH --> RW
    RW --> FU["6: Follow-Up<br/>(Verify Fixes)"]
    FU -.->|"Rework needed"| RW
    RW -.->|"Major defects -> re-plan"| P
    FU --> OUT["Outputs:<br/>Improved Work Product &<br/>By-Products (Defects, Metrics)"]
```

#### Example Inspection Log Form (Team DT1 — WCMS-HLD-1-03, Lecture 10 Slide 17)
During inspection, defects and reviewer preparation metrics are recorded systematically on an **Inspection Log Form** (`Date: 14 March 2003`, `Cycle: 1`, `Part/Level: WCMS-HLD-1-03`, `Moderator: M. Python`, `Owner: M. Bean`, `Product Size: 15 pages`, `Meeting Time: 30 min`):

- **Engineer Preparation Data:**

| Engineer | Major Defects | Minor Defects | Size (Size Units) | Time (minutes) | Rate (Size Units/hr) | Est. Yield |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **J.B.** | 8 | 2 | 15 pages | 60 minutes | 15 pages/hr | — |
| **R.M.** | 9 | 4 | 15 pages | 75 minutes | 12 pages/hr | — |
| **Totals / Avg** | — | — | — | **67.5 minutes** | **13.5 pages/hr** | — |

- **Complete Defect Data Log (All 11 Logged Defects):**

| No. | Defect Description | J.B. | R.M. |
| :--- | :--- | :---: | :---: |
| **1.01** | `TBD` indicates incomplete specification | 1 | 1 |
| **UCD** | Missing use case for adding resources to courses | 1 | 1 |
| **UCD** | Extra use case `"Check Enrolment"` | — | 1 |
| **UCD** | Term course used inconsistently | 1 | — |
| **SD 4.3** | Message to list students incorrectly passed to instance of `Student` | 1 | 1 |
| **SD 4.10** | Name does not match UCD | 1 | 1 |
| **SD 4.11** | Message to list courses incorrectly passed to instance of `Course` | 1 | 1 |
| **SD 4.14/4.15** | Message to add assessment item used inconsistently | — | 1 |
| **SD4.23** | Sequence diagram describes interaction not defined in requirements — no corresponding use case | 1 | 1 |
| **SD4.24** | Sequence diagram describes interaction not defined in requirements — no corresponding use case | 1 | 1 |
| **SD4.25** | Missing alternate for check weighting | 1 | 1 |
| **Totals** | *(Major defects tallied per inspector)* | **8** | **9** |
| **Unique Defects** | *(Defects caught by only one inspector)* | **2** | **3** |

- **Inspection Summary:** `Product Size: 15 pages`, `Total Defects for J.B: 8`, `Total Defects for R.M: 9`, `Common Defects: 6`, `Meeting Time: 30 min` (remaining summary ratios such as `Est. Total Defects`, `Total Number Found`, `Number Left`, `Total Insp. Hours`, `Overall Rate`, `Major Defects/Total`, `Defects/Size Unit`, and `Defects/Hour` are computed after follow-up).

### 4.3.3 Software Walkthroughs and Case Study

**Walkthroughs** are informal, collaborative reviews of requirements, design documents, and test plans that detect bugs early, reduce overall development costs, strengthen developer–tester–stakeholder communication, lower late-stage risk, and produce a more reliable product.

| Walkthrough Type | Primary Focus |
| :--- | :--- |
| **Requirements Walkthrough** | Completeness, clarity, and feasibility of software requirements. |
| **Design Walkthrough** | Technical feasibility and architectural soundness of the software design. |
| **Code Walkthrough** | Logic errors, syntax mistakes, and potential security vulnerabilities in source code. |
| **Test Plan Walkthrough** | Comprehensiveness and effectiveness of planned testing activities. |

#### Case Study: E-Commerce Checkout Platform Walkthrough (Lecture 10, Slides 20–21)
- **Scenario:** A development team conducts a walkthrough of the **test plan** for a new e-commerce checkout process—covering `1. SHIPPING` (First Name, Last Name, Postal Code, Address Line 1/2, Municipality, Province/Territory, Country/Region, Delivery Method [Standard FREE / Express], Shipping Phone, Email), `SUMMARY` (Subtotal, Shipping & Handling, Taxes, Total), and `IN YOUR CART (1)`.
- **Walkthrough Findings:**
  1. Missing test cases for edge cases (such as invalid payment methods).
  2. Unclear acceptance criteria for successful checkout.
  3. Potential security vulnerabilities in the payment gateway integration.
- **Outcomes:** The test plan is revised before coding begins, defects are resolved early, and confidence in the checkout flow increases.
- **Self-Check Question (Slide 21):** *"What is the type of software walkthroughs for this case study?"* $\to$ **Test plan walkthrough**.

---

## 4.4 Technique B: Static Analysis

**Static analysis** is an evaluation technique that inspects software artifacts **without executing the test object**:
- **Compiler:** Analyzes source code (`hello_world.c` $\to$ `hello_world.o`) for syntax and type violations prior to execution.
- **Spell-Checker:** Acts as a static analyzer over documentation to catch spelling defects and improve quality.

> [!question]- What Cannot Be Identified in Static Analysis?
> Because static analysis does **not** execute the software, it cannot reliably uncover **runtime and dynamic behaviors**—such as race conditions under real multi-threaded load, actual response-time latency/throughput bottlenecks, live network/hardware failures, environment-specific integration faults, or subjective UI usability issues.

### 4.4.1 Representative Static Analysis Tools

| Tool | Primary Target & Purpose |
| :--- | :--- |
| **ESLint** | JavaScript and TypeScript linter enforcing coding style and flagging code problems. |
| **SonarQube** | Open-source continuous quality inspection platform spanning multiple programming languages. |
| **Pylint** | Python static checker identifying errors and enforcing style guides such as PEP8. |
| **Checkmarx / Snyk Code** | Security-focused **SAST** (Static Application Security Testing) tools detecting vulnerabilities such as injection flaws and hardcoded secrets. |

### 4.4.2 How Static Code Analysis (SCA) Tools Work

```mermaid
flowchart LR
    S1["1: Developers Write Code"] --> S2["2: Code Put Into Intermediary Model<br/>(Language-agnostic parsing;<br/>attack-simulation rules)"]
    S2 --> S3["3: SCA Tools Run Analyzers on Model<br/>(Normalized syntax tree;<br/>dataflow, structural, semantic, config)"]
    S3 --> S4["4: SCA Tool Reports<br/>Discovered Vulnerabilities"]
```

### 4.4.3 Combining Static Analysis with Design Reviews

Static analysis and design reviews work best **in sequence**:
1. **Run Static Analysis First:** Automatically catches mechanical syntax errors, style violations, cross-reference inconsistencies, and common vulnerability patterns.
2. **Conduct Design Review Second:** With low-level deviations already eliminated, human reviewers face a smaller artifact volume and can concentrate on architectural intent, semantics, and business logic.

---

## 4.5 Technique C: Simulation and Prototyping

Experiments, simulations, and prototypes provide **dynamic** ways to evaluate architectural behavior that cannot be answered purely on paper—such as determining how many concurrent participants a real-time web-conferencing server can host before user feedback latency degrades.

### 4.5.1 Simulation

> [!info] Definition: Simulation
> **Simulation** is the representation of selected behavioral characteristics of one physical or abstract system by another system.

- **When Required:** **Critical systems** (e.g., aircraft flight simulators, emergency disaster training environments) require running simulations to verify both user requirements and safety/timing constraints. Non-critical business applications (such as X-Rent MIS) can rely on standard prototyping.
- **How Simulation Works:** Intuitive simulation software builds a **visual mock-up** incorporating timings, rules, resources, and constraints to mirror real-world dynamics—for example, simulating customer movement through a busy supermarket to optimize staffing levels, floor layout, and supply chain capacity.

### 4.5.2 Prototyping ("Build It First, Build It Right")

**Prototyping** rapidly constructs an early, simplified working version of a proposed system—incomplete in full functionality, yet containing basic UI forms and data-entry fields to demonstrate core concepts dynamically.

- **Three Core Benefits:**
  1. **Early User Validation:** Catch usability flaws and refine requirements before heavy engineering investment.
  2. **Reduced Development Risk:** Detect structural problems early and avoid expensive late-stage rework.
  3. **Improved Communication:** Align developers and stakeholders around a shared, tangible vision.
- **Evolution of Prototypes (Increasing Fidelity over Time):**
  $$\text{Sketch} \longrightarrow \text{Paper Prototype} \longrightarrow \text{Digital Mockup} \longrightarrow \text{Working Prototype}$$
- **Tools & Techniques:** Modern interactive tools (**Figma**, **Adobe XD**, **InVision**, **Sketch**, **Proto.io**), low-tech methods (**paper prototyping**, **whiteboard sketching**), collaborative online sharing, and **usability testing** (observing users interact with the prototype to expose pain points).

#### Simulation vs. Prototyping Comparison

| Dimension | Simulation | Prototyping |
| :--- | :--- | :--- |
| **Focus** | System behavior and performance under rules/loads | User interaction and core functionality |
| **Complexity** | Can be highly complex behavioral/mathematical models | Ranges from simple mockups to functional prototypes |
| **Fidelity** | Can be abstract or detailed representations | Should resemble the final product in look and feel |
| **Cost** | Can be expensive to develop and maintain | Relatively cheaper and faster to create |

#### Two Approaches to Prototyping

| Prototyping Approach | Lifecycle Mechanism | Ideal Use Case |
| :--- | :--- | :--- |
| **Evolutionary Prototyping** | The initial prototype is **iteratively improved** until it evolves into the complete production system delivered to users. | Suitable when users are **sure of what they want** from the software. |
| **Throw-Away Prototyping** | The initial prototype is **discarded** once user requirements have been clarified and captured. | Suitable when users are **not sure of what they want** from the software. |

#### Stages in the Prototyping Model (Pressman, 2005)

```mermaid
flowchart LR
    C["1: Communication<br/>(Developers & users align on goals)"] --> Q["2: Quick Plan & Design Model<br/>(SQA team starts checking design)"]
    Q --> B["3: Build Prototype<br/>(Develop prototype from design)"]
    B --> D["4: Deploy, Deliver, Feedback<br/>(Evaluate via SQA manager & user feedback)"]
    D -.->|"Refine & iterate"| C
```

---

## 4.6 Humanising Interfaces in Design (Social Cues, Culture, and Care)

Beyond functional correctness and technical metrics, software quality depends on **humanising interfaces**—moving *from clicks to connection* by designing interactions that align with how people naturally communicate, support real relationships rather than treating people merely as "users," use subtle social cues, and minimize friction and ego.

### 4.6.1 Why Humanising Interfaces Matters and the Three Core Pillars

```mermaid
flowchart TD
    Why["Why Humanise Interfaces?"]
    W1["1: Trust and Safety<br/>Human interfaces help users feel safer"]
    W2["2: Clarity<br/>Human cues help brains understand next steps quickly"]
    W3["3: Inclusion<br/>Respects diverse abilities, cultures & contexts"]
    W4["4: Retention<br/>Users return when respected and valued"]

    Why --> W1
    Why --> W2
    Why --> W3
    Why --> W4
```

**Humanising** is defined as **designing interactions that use social cues, cultural signals, and care practices**, structured around three pillars:

```mermaid
flowchart LR
    H["Humanising Interfaces"]
    P1["Pillar 1: Social Cues<br/>CASA to MASA, microcopy, feedback"]
    P2["Pillar 2: Culture<br/>Hall, Hofstede, rituals & honorifics"]
    P3["Pillar 3: Care<br/>Accessibility, Privacy, Safety via Nielsen"]

    H --> P1
    H --> P2
    H --> P3
```

---

### 4.6.2 Pillar 1: Social Cues in User Interfaces

#### Theoretical Foundation: From CASA to MASA

| Framework | Core Thesis | Key Cues & Representative Systems |
| :--- | :--- | :--- |
| **CASA — Computers as Social Actors** *(Nass et al., 1994; Nass & Moon, 2000)* | Humans subconsciously apply social rules to computers; social responses arise even from simple interfaces. | Desktop computers, standard websites, early virtual assistants. |
| **MASA — Media as Social Actors** *(Lombard & Xu, 2021; Xu, 2018)* | Extends social-actor responses across modern interactive media technologies. | Emphasises **voice**, **facial expressions**, and **gestures** in conversational AI, virtual agents, and social robots. |

#### Four Categories of Social Cues (Malaysian Industry Case Studies)

| Social Cue Category | Design Mechanism | Real-World Example |
| :--- | :--- | :--- |
| **1. Anthropomorphic Design** | Assigning human names, personas, avatars, and conversational greetings to software agents. | **AirAsia "Ask Bo" (2023):** Replaced previous virtual assistant AVA; named after executive Bo Lingam and adopts his human identity (*"Hi, I'm Bo. How can I help?"*) with transparent expectation setting (*"AskBo can make mistakes, so double-check it"*). |
| **2. Conversational Language** | Replacing intimidating domain jargon with simple, familiar, locally relevant vocabulary. | **Maybank (MAE):** Uses everyday terms such as *Tabung*, *Split Bill*, *Pay Bills*, *Secure2u*, and *Transfer* instead of complex financial terminology. |
| **3. Emotional Design** | Evoking positive affect, playfulness, and emotional warmth inside utilitarian workflows. | **ZUS Coffee "ZUS Catch" (March 2025):** Introduced an in-app mini-game and playful *ZUS Buddy* characters during a Hari Raya campaign (*"IT'S OKAY to Feel Emotions"*), transforming routine coffee ordering into a playful experience. |
| **4. Empathy and Feedback** | Reassuring users through transparent live status, clear ETAs, and accessible human escalation paths. | **GrabFood:** Provides real-time map tracking, live status (*"Heading to Restaurant"*), arrival windows (*16–22 min*), and direct options to contact riders or customer support when problems occur. |

#### Micro-Behaviours, Microcopy, and Heuristic Alignment

Subtle **micro-behaviours** connect humane interaction directly to Jakob Nielsen's usability heuristics:
1. **Tone of voice in microcopy** $\longrightarrow$ *Match between system and the real world* (e.g., Grab's reassuring message *"Pemandu anda akan tiba dalam 2 minit"*; Shopee/Lazada updates *"Penjual sedang menyediakan pesanan anda"* and empathetic recovery *"Maaf, penghantaran anda lewat"* with recovery options, contrasted against intrusive **TikTok Shop** VIP popups such as *"You've been selected to join VIP ... Diskaun 25%"*).
2. **Timing & pacing** $\longrightarrow$ *Visibility of system status* (e.g., live driver location and **Shopee / SPX Express** step-by-step parcel tracking milestones `Ordered → Paid → Shipped → Delivered` with exact timestamps).
3. **Acknowledgement** $\longrightarrow$ *Visibility of system status* (confirming user actions immediately).
4. **Repair paths** $\longrightarrow$ *User control and freedom* (letting users undo, edit, or recover gracefully—e.g., *"Microcopy that cares"* inline form validation pairing password helper guidance *"Passwords must contain at least one number and be at least 8 characters long."* with specific inline alerts *"Please enter a valid email."* and *"Please include at least one number."* rather than dead-end **Google `500. That's an error.`** pages).

---

### 4.6.3 Pillar 2: Culture in Interaction

Culture shapes user expectations through four recurring patterns: **Hall's Theory of Communication**, **Hofstede's Cultural Dimensions**, **Rituals & Seasonality**, and **Language & Honorifics**.

#### 4.6.3.1 Hall's Theory of Communication: High-Context vs. Low-Context Design
Malaysia leans toward **high-context communication**, where meaning relies heavily on tone, relationships, social cues, and implicit context:
- *Indirect communication (WhatsApp):* `"Kalau sempat, boleh tolong tengok ya"`
- *Silence as a social cue (Telegram):* Read without an immediate reply
- *Implicit emotional expression (Instagram):* `"Penat, tapi tak apa."`
- *Respectful disagreement (Microsoft Teams):* `"Mungkin kita boleh pertimbangkan cara lain, Prof."`

| Dimension | Low-Context Design (Example: LinkedIn) | High-Context Design (Example: Shopee Malaysia) |
| :--- | :--- | :--- |
| **Communication Style** | **Direct and explicit** | **Contextual and implicit** |
| **Interface Patterns** | Explicit instructions and explanations; step-by-step onboarding; clear navigation and expectations; minimal reliance on assumed knowledge. | Familiar symbols and visual cues; culturally relevant promotions (e.g., *Jualan Persediaan Ramadan*); reliance on shared shopping conventions and contextual imagery. |

#### 4.6.3.2 Hofstede's Cultural Dimensions in UX
Hofstede's six cultural dimensions—**Power Distance**, **Individualism vs. Collectivism**, **Masculinity vs. Femininity**, **Uncertainty Avoidance (UAI)**, **Long vs. Short Term Orientation**, and **Indulgence vs. Restraint**—directly inform UI and collaboration design:
- **Power Distance (Respect for Hierarchy):** In Malaysian academic and professional environments, high respect for hierarchy can inhibit open disagreement or critical feedback toward authority figures. Tools mitigate this via safer channels:
  - **Mentimeter:** Anonymous participation lets students share honest opinions and ask questions without revealing identity.
  - **Zoom:** Private messaging, emoji reactions, and raise-hand controls offer lower-intimidation ways to participate.
- **Uncertainty Avoidance (UAI) — Minimalism vs. Maximalism:**

| Layout Paradigm | Representative Example | Design Characteristics |
| :--- | :--- | :--- |
| **Minimalism** | Apple Store | Clean and spacious layout; clear visual hierarchy; fewer competing choices; progressive disclosure of information. |
| **Maximalism** | Taobao | Information-rich layout; multiple offers and choices; prominent ratings, reviews, and social proof; visible promotional and shopping cues. |

#### 4.6.3.3 Rituals & Seasonality and Language & Honorifics
- **Rituals & Seasonality:** Interfaces adapt to cultural seasons and annual events (e.g., Shopee *12.12 Birthday Sale*, Grab *Penjimatan Perayaan / Ramadan / Merdeka* campaigns).
- **Language & Honorifics:** Supporting local languages (e.g., `Bahasa` / `English` toggles) and culturally respectful modes of address (such as formal Malaysian honorifics `YM. Dato'/Dr./Tuan/Puan`) builds immediate regional respect and trust.

---

### 4.6.4 Pillar 3: Care in Design via Nielsen's 10 Usability Heuristics

In humanised design, **Care** encompasses three ethical and operational commitments (**APS**):
- **Accessibility:** *Can everyone use it?*
- **Privacy:** *Can users control their information?*
- **Safety:** *Are users protected from harm?*

Jakob Nielsen's **10 Usability Heuristics** operationalize these three Care commitments across concrete interface patterns:

| Care Focus | Associated Nielsen Usability Heuristics |
| :--- | :--- |
| **Accessibility** *(Can everyone use it?)* | • **Visibility of system status** *(Microcopy Fix-It)*<br/>• **Consistency and standards**<br/>• **Recognition rather than recall** *(Microcopy Fix-It)*<br/>• **Flexibility and efficiency of use**<br/>• **Aesthetic and minimalist design** |
| **Privacy** *(Can users control their information?)* | • **Match between system and the real world**<br/>• **User control and freedom**<br/>• **Error prevention** |
| **Safety** *(Are users protected from harm?)* | • **User control and freedom**<br/>• **Help users recognize, diagnose, and recover from errors**<br/>• **Help and documentation** |

> [!abstract] Synthesis: Humanising Design in a Nutshell
> 1. **Humanise the experience:** Design for people, not just tasks—consider emotions alongside functions.
> 2. **Connect through social cues:** Use thoughtful tone, timing, and feedback so people feel guided, understood, and reassured.
> 3. **Respect cultural differences:** Design for real-world context rather than unexamined assumptions.
> 4. **Design with care:** Prioritize accessibility, privacy, and safety to earn lasting user trust.

---

## 4.7 Software Design Measures and Metrics Foundations

> [!quote] Tom DeMarco (Software Engineer)
> *"You can't control what you can't measure."*

Measurement (also referred to as **metrics**) is fundamental to every engineering discipline. In software engineering, metrics empower project managers to monitor progress, guide engineers in technical decision making, and serve as the quantitative backbone of quality analysis.

### 4.7.1 Objectives of Software Measurement

Software measurement serves four primary purposes:
1. **Indicate product quality:** Quantify defects, complexity, and structural soundness.
2. **Assess producer productivity:** Evaluate team and individual engineering output objectively.
3. **Form a baseline for estimation:** Establish historical data to forecast effort, duration, and cost.
4. **Assess new methods and tools:** Measure whether adopting new engineering techniques or IDEs actually improves outcomes.

### 4.7.2 Product, Process, and Project Metrics

| Metric Type | Target Entity | Purpose & Scope | Concrete Examples |
| :--- | :--- | :--- | :--- |
| **1. Product Metrics** | Software product | Measures the software artifact at **any stage of its development**. | Complexity of software design, program size (LOC, FP). |
| **2. Process Metrics** | Software processes (SDLC) | Measures the development process with the intent of **long-term process improvement**. | Overall development time, testers' productivity, defect removal efficiency. |
| **3. Project Metrics** | Software projects (e.g., resources) | Measures an active project to **monitor and control** execution. | Project completion time, total man-hours, budget burn. |

### 4.7.3 Four Categories of Software Metrics

Metrics further divide into four technical categories (**Size-Related** and **Complexity** are the primary focus of CKS221):

```mermaid
flowchart LR
    M["Categories of Software Metrics"]
    C1["Size-Related (Course Focus)<br/>Measure software size in design or implementation<br/>• Lines of Code (LOC) & Function Points (FP)"]
    C2["Complexity (Course Focus)<br/>Measure logical complexity or data/control flow<br/>• Cyclomatic Complexity (CC) & Extended CC (ECC)<br/>• OO Metrics (WMC, DIT, NOC, RFC, CBO, LCOM)"]
    C3["Halstead Metrics<br/>Measure program vocabulary, length, and volume"]
    C4["Quality Metrics<br/>Measure defects, reliability, and maintainability"]

    M --> C1
    M --> C2
    M --> C3
    M --> C4
```

---

## 4.8 Size-Related Metrics: Lines of Code (LOC) and Function Points (FP)

### 4.8.1 Lines of Code (LOC) and Code-Size Variants

**Lines of Code (LOC)** is among the earliest and most widely used software size measures (Khan et al., 2006). Because teams can count lines differently, organizations must **standardise** what counts as a line of code:

| Size Metric | Definition & Counting Rules | Key Characteristics |
| :--- | :--- | :--- |
| **Size (Bytes)** | Physical size of source files in bytes (e.g., `14 KB` / `150,565 bytes`). | Storage footprint only; sensitive to formatting and encoding. |
| **Lines** | **All lines** in source code files. | Includes blank lines, comments, and standalone braces. |
| **LOC (Physical Lines)** | According to **Pezzè & Young (2008)**, lines of code that **exclude comments** (`/* */`, `//`) and **blank lines**. | Derived from pseudo-code in detailed design; exact calculation requires completed implementation code. |
| **eLOC (Effective LOC)** | Effective lines excluding comments, blank lines, and standalone braces (`{`, `}`) or parentheses. | Prevents formatting styles (e.g., Allman vs. K&R braces) from inflating size. |
| **LLOC (Logical LOC)** | Logical statements identified by **logical separators** such as semicolons (`;`) or control statements. | Measures executable statement count regardless of multi-statement single-line packing. |

#### Reference Java Program (MyApp) and LOC/LLOC Walkthroughs

Standardized LOC counting excludes comments (`/* ... */`, `// ...`) and empty lines. Consider the sample Java Swing class `MyApp`:

```java
package javaWorld;

/* An example of java program */
import javax.swing.*;
import java.awt.*;

public class MyApp extends JFrame {
    String strValue = "";
    Container pane = getContentPane();
    JLabel myLabel1 = new JLabel();
    public MyApp() { // default constructor
        setTitle("My First Application");
        setSize(200, 100);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        pane.setLayout(new GridLayout(1, 1));
        pane.add(myLabel1);
        strValue = "Hello!";
        myLabel1.setText(strValue);
        setVisible(true);
    }
    public static void main(String[] args) {
        MyApp myApp = new MyApp();
    }
}
```

**Worked Example 1 (C++ Even Number Check):**
```cpp
//Import header file
#include <iostream>
int main() {
int num = 10;

//Logic of even number

    if(num % 2 ==0)
    {
        cout <<"It is an even number";
    }
return 0;
}
```
- **Physical LOC:** `9` lines (`#include`, `int main() {`, `int num = 10;`, `if(num % 2 ==0)`, `{`, `cout ...;`, `}`, `return 0;`, `}`).
- **Logical Lines of Code (LLOC):** `2` core logic statements counted (`if` statement and `cout` statement).
- **Comment lines:** `2` (`//Import header file`, `//Logic of even number`).

**Worked Example 2 (Single-Line Loop):**
```c
for (i = 0; i < 100; i++) printf("hello"); /* How many lines of code is this? */
```
- **Physical LOC:** `1` physical line of code.
- **Logical Lines of Code (LLOC):** `2` logical lines of code (`for` statement and `printf` statement).
- **Comment lines:** `1` inline comment (`/* How many lines of code is this? */`).

> [!important] Fundamental Limitation of LOC
> Exact LOC can **only** be calculated once the source program has been written. To estimate size, effort, and project cost quotations **early at the design stage** (from pseudo-code, algorithms, or GUI prototypes), managers rely on **Function Points (FP)**.

---

### 4.8.2 Function Points (FP): Concept and Architecture

Proposed by **Allan Albrecht (1981)** at IBM, **Function Points (FP)** measure software size by the **number and complexity of functions** the system performs—estimating the *"amount of functionality"* required before code is written.

- **House Analogy:**
  - House's square footage $\approx$ **Software LOC** (measures raw physical size only).
  - Number of bedrooms & bathrooms $\approx$ **Function Points** (measures size **and** functional capability).

#### The Four-Step Function Point Process

```mermaid
flowchart LR
    S1["1: Count Business Functions<br/>Across 5 FP Components<br/>(EI, EO, EQ, ILF, EIF)"] --> S2["2: Apply Complexity Factors<br/>Rate Low/Average/High via RET, DET, FUR<br/>Multiplier range 0..15 -> Sum into UFP"]
    S2 --> S3["3: Compute Influence Multiplier (VAF)<br/>Based on 14 General Characteristics<br/>(Range: 0.65 to 1.35)"]
    S3 --> S4["4: Calculate Final FP<br/>FP = UFP x VAF<br/>-> Used in comparative estimates"]
```

#### The Five Function Point Components (Derived from System Documents & Prototypes, Slide 19)
Producing a **system document** at each SDLC stage is an essential discipline so FP values can be derived from it, while a **prototype** eases estimation via user interfaces or forms:

```mermaid
flowchart LR
    EI["External Input (EI)"] -->|"I/U (Input/Update)"| ILF["Internal Logical Files (ILF)<br/>inside System X"]
    ILF <-->|"O/U (Output/Update)"| EO["External Output (EO)"]
    ILF <-->|"I/O"| EQ["External Inquiry (EQ)"]
    EIF["External Interface Files (EIF)<br/>inside System Y"] -->|"R (Read)"| EQ
```

1. **External Input (EI):** Inputs entering System X to create/update internal data.
2. **External Output (EO):** Outputs/reports generated from System X.
3. **External Inquiry (EQ):** Interactive input/output queries retrieving data from ILFs or EIFs.
4. **Internal Logical Files (ILF):** Logical data groups/tables maintained *within* System X (e.g., `Contact` table).
5. **External Interface Files (EIF):** Logical data groups referenced from an *external* system (System Y).

#### Complexity Factors: RET, DET, and FUR

Each of the five components is rated **Low**, **Average**, or **High** using three factors (Longstreet, 2008):
- **RET (Record Element Types):** A user-recognisable subset of data within an ILF or EIF (e.g., master tables and query tables).
- **DET (Data Element Types):** A unique, non-recursive user-recognisable field (e.g., text fields in a form).
- **FUR (Files Updated or Referenced):** Combined number of ILFs and EIFs accessed by a transaction.

> [!note] Factor Pairing & Weight-Table Splitting Rules (Slide 18)
> - **EI, EO, and EQ** complexity rankings are determined by **FUR** and **DET**.
> - **ILF and EIF** complexity rankings are determined by **RET** and **DET**.
> - **Table Splitting Rule:** Weights can be applied for `EI`, `EO`, and `EQ`; however, **if the weights are different, then the values should be split into different tables**.

#### Who Calculates Function Points? (Lecture 12, Slide 20)
- **Experienced Software Managers or Project Leaders** handle Function Point calculation and **determine the weights**.
- Because **the weight for each factor in FP calculation may vary across different software development projects**, determining those weights requires experienced managerial judgment.

---

### 4.8.3 Complete Function Point Calculation Walkthrough (X-Rent Contact Details Form)

Consider the **Contact Details** prototype form for **X-Rent Company**, backed by a `Contact` database table (**1 ILF**, **0 EIF**).

#### Step 1: Assign Factor Values
- **DET = 16** (16 input fields on the Contact Details form: First Name, Last Name, Company, Job Title, E-mail, Web Page, Business Phone, Home Phone, Mobile Phone, Fax Number, Notes, Street, City, State/Province, Zip/Postal Code, Country/Region).
- **FUR = 1** (1 ILF—the `Contact` table—and 0 EIFs).
- **RET = 1** (data updated into 1 `Contact` table, 0 EIFs).

#### Step 2: Determine Complexity Weights for EO, EQ, and EI (FUR vs. DET)

| FUR \ DET | 1–4 | 5–15 | > 15 |
| :--- | :--- | :--- | :--- |
| **0–1** | Low | Low | **Average** *(FUR=1, DET=16)* |
| **2** | Low | Average | High |
| **3 or more** | Average | High | High |

Mapping the **Average** rating to numerical weights:

| Rating | EO | EQ | EI |
| :--- | :--- | :--- | :--- |
| **Low** | 4 | 3 | 3 |
| **Average** | **5** | **4** | **4** |
| **High** | 7 | 6 | 6 |

Thus: **EI = 4**, **EO = 5**, **EQ = 4**.

#### Step 3: Determine Complexity Weights for ILF and EIF (RET vs. DET)

| RET \ DET | 1–19 | 20–50 | > 50 |
| :--- | :--- | :--- | :--- |
| **1** | **Low** *(RET=1, DET=16)* | Low | Average |
| **2–5** | Low | Average | High |
| **> 5** | Average | High | High |

Mapping the **Low** rating to numerical weights:

| Rating | ILF | EIF |
| :--- | :--- | :--- |
| **Low** | **7** | **5** |
| **Average** | 10 | 7 |
| **High** | 15 | 10 |

Thus: **ILF = 7**, **EIF = 5**.

#### Step 4: Compute Total Unadjusted Function Points (UFP)

$$\text{UFP} = \text{EI} + \text{EO} + \text{EQ} + \text{ILF} + \text{EIF}$$
$$\text{UFP} = (1 \times 4) + (1 \times 5) + (1 \times 4) + (1 \times 7) + (1 \times 5) = 25$$

#### Step 5: Compute the Value Adjustment Factor (VAF) via 14 General Characteristics

Longstreet (2008) defines **14 general system characteristics** rated on a scale from `0` (no influence) to `5` (strong influence):

| No. | System Characteristic | Description |
| :--- | :--- | :--- |
| **1** | Data communications | Number of communication facilities |
| **2** | Distributed process | Efficiency of distributed data processing |
| **3** | Performance | Required response time or throughput |
| **4** | Configuration | Extensive use of hardware platform to run |
| **5** | Transaction rate | Frequency of transactions to be executed |
| **6** | Online data entry | Percentage of data entered online |
| **7** | End-user efficiency | System designed for end-user efficiency |
| **8** | Online update | Number of ILFs updated online |
| **9** | Complex process | Number of complex processes (e.g., mathematics) |
| **10** | Reusability | Multiple users' needs |
| **11** | Installation | Ease of conversion and installation |
| **12** | Operational | Effectiveness of start-up, back-up, and recovery |
| **13** | Multiple installation | Can be installed at different locations |
| **14** | Maintainability | Ease of modification/change |

The **Value Adjustment Factor (VAF)** and final **Function Points (FP)** formulas are:

$$\text{VAF} = 0.65 + \left[ \frac{\sum_{i=1}^{14} C_i}{100} \right], \qquad \text{FP} = \text{UFP} \times \text{VAF}$$

where $C_i \in \{0,1,2,3,4,5\}$ is the rating for characteristic $i$ (yielding $\text{VAF} \in [0.65, 1.35]$). *(Note: The details of how to rate the 14 characteristics are outside the scope of this course.)* Assuming the sum of all 14 rated characteristics is $\sum_{i=1}^{14} C_i = 40$:

$$\text{VAF} = 0.65 + \frac{40}{100} = 1.05$$
$$\text{FP} = 25 \times 1.05 = 26.25$$

#### Step 6: Effort, Schedule, and Cost Estimation Example

Given **26.25 FPs** for the Contact Details form and its supporting components:
- Assume 26.25 FPs corresponds to **$26.25\%$ of a software engineer's daily effort to design, code the programs, and install the system** (where 1 workday = $8\text{ hours} = 100\%$ effort).
- **Estimated Time:**
  $$\text{Time} = \frac{8}{100} \times 26.25 = 2.1\text{ hours} \quad (\text{at least } 2\text{ hours})$$
- **Estimated Cost** (assuming salary $\text{RM } 100 / \text{day} = \text{RM } 12.50 / \text{hour}$):
  $$\text{Cost} = \text{RM } 12.50 \times 2.1\text{ hours} = \text{RM } 26.25$$

#### Practical Uses, Pros, and Cons of Function Points
- **IDE Impact on Effort & Ratings (Slides 31–32):** Other project factors—such as **how much IDEs can support the tasks**—also affect the rating of the 14 characteristics; advanced drag-and-drop GUI IDEs reduce UI coding effort, shifting effort proportionally toward backend coding and testing.
- **Schedule Diagnostic:** Because FP provides an objective delivery baseline, failing to deliver within the FP-estimated schedule indirectly signals underlying design or implementation flaws (which inflate debugging, testing, effort, and cost).
- **Advantages over LOC:** Design-time availability (before code exists), technology/language independence, and suitability as a benchmark for quality and cost estimation.
- **Standardization Nuances:** While Longstreet (2008) incorporates non-functional requirements via VAF, other variants count functional requirements only; ISO/IEC defines general FP concepts without endorsing a single proprietary variant (Moore, 2006), while **IFPUG** (International Function Point Users' Group) serves as the *de facto* industry standard.

---

## 4.9 Complexity Metrics: Cyclomatic Complexity (CC) and Extended CC (ECC)

In general, **complexity** is the degree to which a component or system has a design and/or internal structure that is difficult to understand, maintain, and verify.

### 4.9.1 Control Flow Graphs (CFGs) and Basic Control Constructs

A **Control Flow Graph (CFG)** models the logical structure of a software unit (function, module, method, or class) as a directed graph $G = (V, E)$:
- **Nodes ($n$):** Represent computational statements or expressions (with a designated **start node** and **terminal node**; multiple terminal nodes are possible but not ideal).
- **Edges ($e$):** Represent transfer of control between nodes.

```mermaid
flowchart LR
    subgraph Seq ["Sequence"]
        S1(( )) --> S2(( ))
    end
    subgraph ITE ["If-Then-Else"]
        I1(( )) --> I2(( ))
        I1 --> I3(( ))
        I2 --> I4(( ))
        I3 --> I4
    end
    subgraph WD ["While-Do"]
        W1(( )) --> W2(( ))
        W2 --> W1
        W1 --> W3(( ))
    end
    subgraph DU ["Do-Until"]
        D1(( )) --> D2(( ))
        D2 --> D1
        D2 --> D3(( ))
    end
    subgraph CaseStmt ["Case"]
        C1(( )) --> C2(( ))
        C1 --> C3(( ))
        C1 --> C4(( ))
        C2 --> C5(( ))
        C3 --> C5
        C4 --> C5
    end
```

### 4.9.2 McCabe's Cyclomatic Complexity (CC)

Proposed by **Thomas McCabe (1976)**, **Cyclomatic Complexity (CC)** quantifies the number of **linearly independent paths** through a program unit's control flow graph $G$:

$$V(G) = e - n + 2$$

where:
- $V(G)$ = Cyclomatic Complexity of flow graph $G$
- $e$ = number of edges in $G$
- $n$ = number of nodes in $G$

#### Worked Example 1: setCust() Method (Slides 43–44)
Pseudocode for `setCust()`:
```text
Do While (Vector not Empty)
    Do If (custID not Exist)
        Then Add record
        Else Prompt message "Record already exists"
    End
End
```

```mermaid
flowchart TD
    N1(("Do While (Vector not Empty)")) -->|"True"| N2(("Do If (custID not Exist)"))
    N1 -->|"False (Loop Exit)"| N6(("End (Exit)"))
    N2 -->|"Then"| N3(("Add record"))
    N2 -->|"Else"| N4(("Prompt: Record already exists"))
    N3 --> N5(("End (If)"))
    N4 --> N5
    N5 -->|"Next Iteration"| N1
```

- **Connected Components:** `1 part` ($p = 1$).
- **Edges ($e$):** `7`
- **Nodes ($n$):** `6`
- **Calculation:**
  $$V(G) = 7 - 6 + 2 = 3$$
- **Interpretation:** Based on $V(G) = 3$, engineers can determine whether method `setCust()` is a complex program or not (here $V(G) = 3 \le 10$, indicating simple, low-risk logic).

#### Exercise 1 (Worked Solution): procedure XYZ — Nested Conditionals (Slides 42 & 45)
Notice how nested conditionals in source code map hierarchically onto the **`If-Then-Else`** basic control construct (Slide 42): the outer `if A > 15` (`nodes 2, 3, 9, 10`) forms an outer `If-Then-Else` diamond whose true branch embeds the inner `if B < 10` (`nodes 3, 4, 6, 7`):

```pascal
procedure XYZ is
    A, B, C: INTEGER;
begin
1.  GET(A); GET(B);
2.  if A > 15 then
3.      if B < 10 then
4.          B := A + 5;
5.      else
6.          B := A - 5;
7.      end if
8.  else
9.      A := B + 5;
10. end if;
    end XYZ;
```

```mermaid
flowchart TD
    N1((1)) --> N2((2))
    N2 -->|"A > 15"| N3((3))
    N2 -->|"else"| N9((9))
    N3 -->|"B < 10"| N4((4))
    N3 -->|"else"| N6((6))
    N4 --> N7((7))
    N6 --> N7
    N7 --> N10((10))
    N9 --> N10
```
- **Given:** Number of edges $e = 9$, number of nodes $n = 8$ (`1, 2, 3, 4, 6, 7, 9, 10`).
- **Exercise Calculation:**
  $$V(G) = 9 - 8 + 2 = 3$$

#### Exercise 2 (Worked Solution): f1(int x, int y) — Euclid-Style Loop and Conditional (Slide 46)
```c
int f1(int x, int y) {
    while (x != y) {      // Node 1
        if (x > y)        // Node 2
            x = x - y;    // Node 3
        else
            y = y - x;    // Node 4
    }                     // Node 5
    return x;             // Node 6
}
```

```mermaid
flowchart TD
    N1((1)) -->|"x != y"| N2((2))
    N1 -->|"x == y"| N6((6))
    N2 -->|"x > y"| N3((3))
    N2 -->|"else"| N4((4))
    N3 --> N5((5))
    N4 --> N5
    N5 --> N1
```
- **Given:** Number of edges $e = 7$, number of nodes $n = 6$.
- **Exercise Calculation:**
  $$V(G) = 7 - 6 + 2 = 3$$

### 4.9.3 Interpreting Cyclomatic Complexity: Ratings and Testing Implications

**What CC Tells Engineers:**
1. **Unit Complexity Tier:** Classifies risk as Low/Moderate, High, or Very High.
2. **Minimum Test Case Bound:** Indicates the **minimum number of test cases** required to achieve full **path coverage** ($\text{min test cases} = V(G)$).
3. **Diagnostic Value:** Pinpoints potentially unstable modules, indicates testability and understandability (maintainability), and forecasts testing effort.

#### Complexity Rating Benchmarks (Pezzè & Young, 2008 & Risk Tables)

| Scale 1: Pezzè & Young (2008) | Scale 2: Risk Evaluation | Scale 3: Testability & Effort |
| :--- | :--- | :--- |
| **$CC < 20$:** Low to moderate *(simple program)* | **$1$–$10$:** Simple program without much risk | **$1$–$10$:** Structured, well-written code; **High testability**; **Less cost & effort** |
| **$20 \le CC \le 50$:** High *(complex program)* | **$11$–$20$:** More complex program with moderate risk | **$11$–$20$:** Complex code; **Medium testability**; **Medium cost & effort** |
| **$CC > 50$:** Very high *(very complex program; difficult to test thoroughly)* | **$21$–$50$:** Complex program of high risk | **$21$–$40$:** Very complex code; **Low testability**; **High cost & effort** |
| — | **$51+$:** Untestable program of very high risk | **$> 40$:** Not at all testable; **Very high cost & effort** |

### 4.9.4 Extended Cyclomatic Complexity (ECC)

Refined by **Glenford Myers (1977)**, **Extended Cyclomatic Complexity (ECC)** improves on McCabe's CC by accounting for **compound Boolean conditions** (`AND` / `OR` operators) inside decision predicates:

$$eV(G) = P_e + 1$$

where $P_e$ is the weighted count of **predicate nodes** in flow graph $G$, counting each atomic condition inside compound statements (e.g., `if X == true and Y == true or Z == false` carries weight $3$ rather than $1$).

- **ECC Worked Example (`setCust()`):**
  - `setCust()` contains one `while` loop (`Vector not Empty`, weight $1$) and one `if` statement (`custID not Exist`, weight $1$).
  - Compound predicate weight $P_e = 1 + 1 = 2$.
  - $$\text{ECC} = eV(G) = P_e + 1 = 2 + 1 = 3$$

---

## 4.10 Object-Oriented Complexity Metrics (Pezzè & Young, 2008)

To evaluate structural complexity in **structured or object-oriented programs**, Pezzè and Young (2008) catalog six additional complexity metrics (from the Chidamber & Kemerer suite):

| Acronym | Metric Name | Operational Definition |
| :--- | :--- | :--- |
| **WMC** | Weighted Methods per Class | Sum of complexities of methods across all classes divided by the number of classes. |
| **DIT** | Depth of Inheritance Tree | Maximum inheritance path length from a class up to the root superclass. |
| **NOC** | Number of Children | Number of direct subclasses inheriting from a class. |
| **RFC** | Response for a Class | Number of methods that can potentially execute in response to a message sent to an object of the class. |
| **CBO** | Coupling Between Object Classes | Number of external classes to which a given class has coupling relationships. |
| **LCOM** | Lack of Cohesion in Methods | Number of method pairs with disjoint sets of accessed instance variables (measuring low internal cohesion). |


---

# Topic 5: Software Design Notations

> [!abstract] Learning Outcomes (Topic 5, Lecture 13 Slide 3 & Lecture 14 Slide 2)
> By the end of this topic, students should be able to:
> 1. Explain the term **"model"** related to software design.
> 2. Describe software design using different notations for **static** and **dynamic** views.
> 3. Indicate the suitability of static and dynamic views for either **structured** or **object-oriented (OOP)** languages.

## 5.1 Foundations of Models and Standard Design Notations

### 5.1.1 Documenting Architecture and Design
Across the entire software architecture and design discipline, engineering teams must answer one central question (Lecture 13, Slide 4):
- **How do you document an architecture so that others can successfully use it, maintain it, and build a system from it?**

Effective architecture and design documentation answers three framing questions:
1. **What?** — What information should be documented?
2. **So what?** — What notations should be used to describe that information?
3. **Now what?** — How should that information be described in writing so that others can carry out their architecture-based work?

### 5.1.2 Standard Notations as a Communication Medium
Software analysts, architects, and designers must use **standard notations** to draw models and diagrams representing the components of software to be developed (Slide 6):
- **Expression:** If engineers are to create designs, they must be able to express them unambiguously.
- **Stakeholder Communication:** Standard notation acts as a shared **communication medium** among stakeholders.
- **Audience Scoping:** End users are normally involved during the **analysis stage**, so only diagrams relevant to the analysis stage are revealed to users (whereas detailed implementation diagrams target designers and programmers).

### 5.1.3 Reality, Models, and the Expressive-to-Informal Spectrum
Consider describing a real-world city like **Kuala Lumpur** (Slide 7):
- **Reality of Kuala Lumpur:** The physical city with all buildings, roads, traffic, and people.
- **Model 1 — Street Map:** Abstracts roadways, landmarks, and districts for navigation.
- **Model 2 — Public Transportation Map:** Abstracts rail lines (LRT, MRT, KTM, Monorail) and stations for transit routing.

> [!info] Definition: Model (Slide 8)
> A **model** is an **abstract representation of an existing reality or a reality to be created**—an image that abstracts from reality or serves as an abstracted representation of a system to be built.
>
> Models are specified using:
> - **Modeling languages / notations** (graphical diagrams)
> - **Textual descriptions** (specifications and constraints)

Models span a spectrum from **expressive / formal** to **informal** (Slide 9):
- **UML Class Models vs. UML Package Diagrams:**
  - *Class models* provide a rich, expressive language for describing classes, attributes, operations, and their interrelationships.
  - *Package diagrams* (e.g., nested packages `b` containing `b.a` [`b.a.F`, `b.a.G`] and `b.b` [`b.b.E`, `b.b.D`] connected to package `a` [`a.A`, `a.B`, `a.C`]) have a simple notation and a looser interpretation.
- **Formal Specifications:** Critical systems (such as nuclear power plants) use **mathematical notations** for formal specification and verification.
- **The Core Modeling Challenge:** Deciding *which* models to build and *how much detail* to include in them.

### 5.1.4 Structural (Static) vs. Behavioural (Dynamic) Views Taxonomy
Software design notations divide into **two primary categories** (Slides 5, 10–13):

```mermaid
flowchart TD
    Root["Software Design Notations"]
    Static["Structural Descriptions (Static Views)<br/>Does NOT show working flow; emphasizes objects,<br/>attributes, operations & static relationships"]
    Dynamic["Behavioural Descriptions (Dynamic Views)<br/>Shows working flows & runtime behaviours;<br/>collaborations & object state changes"]

    Root --> Static
    Root --> Dynamic

    Static --> S1["1: Class and Object Diagrams"]
    Static --> S2["2: Component Diagrams"]
    Static --> S3["3: Deployment Diagrams"]
    Static --> S4["4: Class Responsibility Collaborator (CRC) Cards"]
    Static --> S5["5: Entity-Relationship Diagrams (ERD)"]

    Dynamic --> D1["1: Activity Diagrams"]
    Dynamic --> D2["2: Collaboration Diagrams"]
    Dynamic --> D3["3: Sequence Diagrams"]
    Dynamic --> D4["4: State Transition and State-Chart Diagrams"]
    Dynamic --> D5["5: Data Flow Diagrams (DFD)"]
    Dynamic --> D6["6: Decision Tables and Diagrams"]
```

| Dimension | Structural Descriptions (Static View) | Behavioural Descriptions (Dynamic View) |
| :--- | :--- | :--- |
| **Focus** | Represents the **static structure** of the software; does **not** show the working flow of components. | Shows **working flows or behaviours** of software over time. |
| **Core Emphasis** | Objects, attributes, operations, and static relationships. | Collaborations among objects and changes to the internal states of objects. |
| **Representative Example** | UML Class Diagram (e.g., `Customer` class with attributes and methods). | UML Sequence Diagram (e.g., `MainMenu` $\to$ `CustForm` $\to$ `CustController` $\to$ `Customer` $\to$ `CustomerDA`). |

---

## 5.2 Class and Object Diagrams

Both **Class Diagrams** and **Object Diagrams** depict static relationships across classes or instantiated objects (Lecture 13, Slide 14):
- **Class Diagrams:** Typically show classes with **attributes**, **operations**, **visibility**, and **relationships** between classes.
- **Object Diagrams:** A structural UML diagram providing a **snapshot** of the system at a specific point in time.

### 5.2.1 Class Diagram Anatomy and Visibility Scopes
A UML class diagram consists of a set of classes and a set of relationships between classes (Slides 15–16). Every class defines:
- **Attributes:** What objects of the class **"know"** (data/state).
- **Operations (Methods):** What objects of the class **"can do"** (behavior).

```text
+-----------------------------------+
|             MyClass               |  <-- Class name
+-----------------------------------+
| +attribute1 : int                 |
| -attribute2 : float               |  <-- Attributes
| #attribute3 : Circle              |
+-----------------------------------+
| +op1(in p1 : bool, in p2) : String|
| -op2(input p3 : int) : float      |  <-- Methods
| #op3(out p6) : Class6*            |
+-----------------------------------+
```

#### Visibility Modifiers and Access Rights (Slide 16)
| Visibility Symbol | Scope | Definition | Same Class | Derived Classes | Any Other Class |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **`+`** | **Public** | Attributes or operations are visible to other classes. | Yes | Yes | Yes |
| **`-`** | **Private** | Attributes or operations can only be accessed inside the defining class. | Yes | No | No |
| **`#`** | **Protected** | Special visibility scope applicable to inheritance hierarchies. | Yes | Yes | No |

### 5.2.2 UML Class Relationship Types
Slides 17–19 formalize the five foundational UML class diagram relationships:

| Relationship | Semantics & Lifecycle Rules | UML Notation |
| :--- | :--- | :--- |
| **1. Inheritance (Generalization)** | Represents an **"is-a"** relationship; `Subclass1` and `Subclass2` are specializations of `SuperClass`. | Solid line with closed hollow triangle pointing to superclass (`SuperClass <|-- Subclass1`). |
| **2. Simple Association** | A structural link between two peer classes (`Class1` and `Class2`). | Solid line connecting the two classes (`Class1 -- Class2`). |
| **3. Aggregation** | A special type of association representing a **"part-of"** relationship (`Class2` is part of `Class1`). The child and parent **can exist independently**; many instances (`*`) of `Class2` can associate with `Class1`. | Hollow diamond on the whole (`Class1`) side (`Class1 "1" o-- "*" Class2`). |
| **4. Composition** | A strict form of aggregation where parts are **destroyed when the whole is destroyed** ("live and die with `Class1`"). Child classes **cannot exist independently**. | Filled black diamond on the whole (`Class1`) side (`Class1 "1" *-- "*" Class2`). |
| **5. Dependency** | Exists between two classes if changes to the definition of one (`Class2`) may cause changes to the other (`Class1`), **but not the other way around** (`Class1` depends on `Class2`). | Dashed line with open arrowhead pointing to the depended-upon class (`Class1 ..> Class2`). |

```mermaid
classDiagram
    class SuperClass
    class Subclass1
    class Subclass2
    SuperClass <|-- Subclass1 : "Inheritance (is-a)"
    SuperClass <|-- Subclass2 : "Inheritance (is-a)"

    class AssocA
    class AssocB
    AssocA -- AssocB : "Simple Association"

    class AggWhole
    class AggPart
    AggWhole "1" o-- "*" AggPart : "Aggregation (independent)"

    class CompWhole
    class CompPart
    CompWhole "1" *-- "*" CompPart : "Composition (dependent)"

    class DepClient
    class DepSupplier
    DepClient ..> DepSupplier : "Dependency"
```

### 5.2.3 Worked Class Diagram Examples

#### Example 1: GUI Window & Shape Hierarchy Class Diagram (Slide 20)
Slide 20 annotates every major UML class diagram construct—**Note**, **Dependency**, **Boundary Class**, **Control Class**, **Association**, **Aggregation**, **Class**, **Attribute**, **Operation**, **Composition**, **Generalization**, and **Abstract Class** (`Shape`):

```mermaid
classDiagram
    class Frame {
        <<entity>>
    }
    class Event {
        <<entity>>
    }
    class Window {
        <<entity>>
        +open()
        +close()
        +move()
        +display()
        +handleEvent()
    }
    note for Window "The main window of the application."

    class DrawingContext {
        <<control>>
        +setPoint()
        +clearScreen()
        +getVerticalSize()
        +getHorizontalSize()
    }
    class ConsoleWindow {
        <<boundary>>
    }
    class DialogBox {
        <<boundary>>
    }
    class DataController {
        <<control>>
    }
    class Shape {
        <<entity>>
        +draw()*
        +erase()*
        +move()*
        +resize()*
    }
    class Circle {
        <<entity>>
        -radius : float
        -center : unsigned int
        +area(in radius : float) : double
        +circum()
        +setCenter()
        +setRadius()
    }
    class Rectangle {
        <<entity>>
    }
    class Polygon {
        <<entity>>
    }
    class Point {
        <<entity>>
    }

    Frame <|-- Window : Generalization
    Window ..> Event : Dependency
    Window <|-- ConsoleWindow
    Window <|-- DialogBox
    Window -- DrawingContext : Association
    DialogBox -- DataController : Association
    Window "1" o-- "*" Shape : Aggregation
    Shape <|-- Circle : Generalization
    Shape <|-- Rectangle
    Shape <|-- Polygon
    Circle "1" *-- "*" Point : Composition
```

*(Note: `Circle` appears with the spelling `Cirlce` on Slide 20; `Shape` is italicized as an abstract class.)*

#### Example 2: E-Commerce Online Order System Class Diagram (Slide 21)
```mermaid
classDiagram
    class Customer {
        -name : String
        -address
    }
    class Order {
        -date : date
        -status : status
        +calcSubTotal()
        +calcTax()
        +calcTotal()
        +calcTotalWeight()
    }
    class OrderDetail {
        -quantity
        -taxStatus : String
        +calcSubTotal()
        +calcWeight()
        +calcTax()
    }
    class Item {
        -shippingWeight
        -description : String
        +getPriceForQuantity()
        +getTax()
        +inStock()
    }
    class Payment {
        -amount : float
    }
    class Cash {
        -cashTendered : float
    }
    class Check {
        -name : String
        -bankID : String
        +authorized()
    }
    class Credit {
        -number : String
        -type : String
        -expDate
        +authorized()
    }

    Customer "1" -- "0..*" Order
    Order "1" o-- "1..*" OrderDetail : "line item"
    OrderDetail "0..*" -- "1" Item
    Order "1" -- "1..*" Payment
    Payment <|-- Cash
    Payment <|-- Check
    Payment <|-- Credit
```

### 5.2.4 Object Diagrams and Class vs. Object Comparison
During analysis, a **class diagram** describes the general blueprint of a system, while **object diagrams act as test cases to verify the accuracy and completeness of the class diagram** (Slides 22–26).
- **Instance Notation:** `objectName : ClassName` (underlined in UML; e.g., `Jaelson:Instructor`, `Monica:Student`, anonymous `:Student`, or untyped `BillClinton` / `someone:`), optionally showing concrete attribute values (e.g., `:Course` with `courseNo: csc340"`, `description: "OOAD"`).
- **Recursive Department Example (Slide 22):** A `Department` class with a `1` to `0..*` self-aggregation (`subdepartment`) instantiates into `mathStat : Department` (`degree = both`) containing `statistics : Department` (`degree = both`) and `math : Department` (`degree = both`), which in turn contains two `appliedMath : Department` objects (`degree = graduate` and `degree = undergraduate`).
- **Writer / Document Example (Slide 24):** Represents multiplicity constraints explicitly—`John:Writer` (`name = Jones`, `age = 35`) is linked to two distinct instances of `Document`: `Draft:Document` (`name = legal_proc`, `pageNumber = 54`) and `master:Document` (`name = legal`, `pageNumber = 32`).
- **User / DataItem Example (Slide 25):** Makes abstract fields concrete for debugging and class discovery—`Joe:User` (`loginName="joe"`, `role="Student"`, `Item=true`, `Password="*******"`) uses `VideoGame:DataItem` (`type="Video Game"`, `id="0384398"`, `author="Monster"`, `year="3000"`).

```mermaid
flowchart TD
    subgraph ObjEx["Object Diagram Snapshot Examples (Slides 22 & 24)"]
        direction LR
        subgraph DeptTree["Recursive Department Instance Snapshot"]
            MS["mathStat : Department<br/>degree = both"]
            ST["statistics : Department<br/>degree = both"]
            MT["math : Department<br/>degree = both"]
            AG["appliedMath : Department<br/>degree = graduate"]
            AU["appliedMath : Department<br/>degree = undergraduate"]
            MS --- ST
            MS --- MT
            MT --- AG
            MT --- AU
        end
        subgraph WriterDocs["Writer-Document Instance Snapshot"]
            JW["John : Writer<br/>name = Jones, age = 35"]
            DD["Draft : Document<br/>name = legal_proc, pageNumber = 54"]
            MD["master : Document<br/>name = legal, pageNumber = 32"]
            JW --- DD
            JW --- MD
        end
    end
```

#### Summary Comparison: Class Diagrams vs. Object Diagrams (Slide 26)
| Dimension | Class Diagrams | Object Diagrams |
| :--- | :--- | :--- |
| **Purpose** | Focus on the static structure of a system, depicting classes, attributes, methods, and relationships. Provide a **blueprint** for classes and their organization. | Offer a snapshot of a specific system state by representing instances of classes and relationships at a **particular point in time**. |
| **Elements Represented** | Classes, interfaces, associations, inheritance relationships, and other class-related concepts. Define the blueprint for creating objects. | **Instances** of classes, emphasizing real objects and their attribute values and links at a specific moment. |
| **Use in Development Lifecycle** | Primarily used during the **design** phase to **plan** and **communicate** static structure before implementation. | Useful during **design**, and particularly handy for **illustrating** specific instances and links for testing or documentation. |
| **Representation of Relationships** | Emphasize relationships between classes (associations, generalization, aggregation) at a conceptual level. | Emphasize relationships between specific instances, providing a concrete view of how objects collaborate or interact. |

---

## 5.3 Component Diagrams

### 5.3.1 Component Notation, Ports, and Manifestation
A **component diagram** shows the overall system architecture and the relationships among logical components (Slides 28–29):
- **Component:** An executable module of a program consisting of all classes compiled into a single entity.
- **Ports:** For components connected via ports (such as printer drivers), small **rectangles** are drawn on the edge of the component.
- **Artifact & Manifestation (Slide 29):** Manifestation between an **artifact** (e.g., `CRSclient.jar`) and a **component** (`CRS Client`, requiring `CRS Service`) is drawn as a **general dashed line with an open arrowhead** directed from the artifact to the packageable element (component or package) and labeled with **`«manifest»`**.

```mermaid
flowchart BT
    Jar["«artifact»<br/>CRSclient.jar"] -.->|"«manifest»"| Client["«component»<br/>CRS Client"]
    Client ---|"Required Interface (Socket)"| Svc["CRS Service"]
```

### 5.3.2 Component Diagram Examples
Slide 30 illustrates the **`id Video Store`** component diagram with **3 components** (`ReceiptGenerator`, `CardVerifier`, `Payment`), highlighting that `Payment` exposes **3 provided interfaces** (`IPayReimbursement`, `IPayAcceptance`, `IPayTracking`) and consumes **3 required interfaces** (`ICardVerifier`, `ICustomer`, `IRental`), alongside the explicit `«interface» ICardVerifier` contract:

```mermaid
flowchart LR
    subgraph VideoStore["id Video Store Component Diagram (Slide 30)"]
        direction LR
        RG["«component»<br/>ReceiptGenerator"]
        CV["«component»<br/>CardVerifier"]
        PAY["«component»<br/>Payment"]
        ICV["«interface» ICardVerifier<br/>+ checkNumberOfDigits() : boolean<br/>+ checkLeadingDigits() : boolean<br/>+ checkChecksum() : boolean"]
        CUST["Required: ICustomer"]
        RENT["Required: IRental"]
        PR["Provided: IPayReimbursement"]
        PA["Provided: IPayAcceptance"]

        RG -.->|"Requires IPaymentTracking"| PAY
        CV -->|"Provides ICardVerifier"| PAY
        CV -.- ICV
        PAY --- CUST
        PAY --- RENT
        PAY --- PR
        PAY --- PA
    end
```

---

## 5.4 Deployment Diagrams

### 5.4.1 Physical Nodes and Compiled Artifacts
**Deployment diagrams** show the **physical components** of a system (Slide 32):
- **Node (`:Server`):** Drawn as a 3D cuboid representing a physical computing resource (e.g., a computer or server).
- **Artifact (`«artifact»`):** An executable module—**components after they have been compiled into executables**.

### 5.4.2 Deployment Diagram Examples

#### Example 1: Sample Deployment Diagram of an Internet System (Slide 33)
`:Client` (hosting `«artifact» Browser`) communicates with `:Server` (hosting `«artifact» Internet Server` and `«artifact» Application Server`), which communicates externally with `«component» DatabaseSystem`:

```mermaid
flowchart LR
    subgraph ClientN["«device» :Client"]
        Br["«artifact» Browser"]
    end
    subgraph ServerN["«device» :Server"]
        IS["«artifact» Internet Server"]
        AS["«artifact» Application Server"]
    end
    DB["«component» DatabaseSystem"]

    ClientN --- ServerN --- DB
```

#### Example 2: VideoStore Deployment (Slide 34 — 3 Nodes)
```mermaid
flowchart LR
    subgraph ClientM["Client machine"]
    end
    subgraph AppSrv["Application server"]
        C_Pay["«component» Component Model::Payment"]
        C_RG["«component» Component Model::ReceiptGenerator"]
        C_CV["«component» Component Model::CardVerifier"]
    end
    subgraph DBSrv["Database server"]
    end
    Exe["«artifact» VideoStore.exe"] -.->|"«deploy»"| ClientM
    Xml["«artifact» scheme.xml"] -.->|"«deploy»"| DBSrv
    ClientM ---|"1..* to 1"| AppSrv
    AppSrv ---|"1 to 1"| DBSrv
```

#### Example 3: Hotel Management System Deployment Diagram (Slide 35)
```mermaid
flowchart LR
    subgraph Workstation["«ClientWorkStation» PC"]
        subgraph Win8["«OS» Windows 8"]
            subgraph HMS["«ApplicationServer» HotelManagementServer"]
                G["Guest"]
                E["Employee"]
                R["Room & Room Services"]
                I["Inventory"]
                Rest["Restaurant"]
                S["Spa"]
                T["Transport and entertainment"]
                A["Accounts"]
            end
        end
    end
    Prn["«PrinterServer» ClientPrinter"]
    DB["DatabaseServer"]

    Workstation --- Prn
    Workstation --- DB
```

---

## 5.5 Class Responsibility Collaborator (CRC) Cards

### 5.5.1 Purpose, Structure, and Dimensions
A **Class Responsibility Collaborator (CRC) card** is a low-tech **brainstorming and design tool** (`15 cm x 8 cm` index card) used in object-oriented software development during **System Design Workshops**, **OOAD**, and **Team Collaboration** sessions (Slides 37–40):
- **Class:** A set of objects that share common structure and behavior (*"what am I?"*).
- **Responsibility:** Some behavior for which an object is held accountable (*"What do I know? What do I Do? What do I Decide?"*).
- **Collaboration:** The process whereby several objects cooperate to provide higher-level behavior (*"Who do I interact with?"*, with a brief description of the purpose).
- **Relation to UML:** CRC cards correspond to UML in analyzing object interactions within a use case scenario (which can later be drawn as a **sequence diagram**) and feed class responsibilities directly into the **design stage**.

| Class Name: **Student** (Slide 38) | |
| :--- | :--- |
| **Responsibilities** | **Collaborators** |
| Student number, Name, Address, Phone number; Enroll in a seminar; Drop a seminar; Request transcripts | `Seminar` |

| Class Name: **Rental** (CRS Example, Slide 40) | |
| :--- | :--- |
| **Responsibilities** | **Collaborators** |
| Provide list of cars rented by customers. | `Car` provides car details.<br/>`Customer` provides customers' details. |

### 5.5.2 CRC Workshop Workflow and Team Roles
Slides 41–42 outline the five-step CRC modeling session and collaborative team structure (adapted from Zenebe & Miao, 2001, involving **Users**, **Analyst**, **Programmer**, **Facilitator**, and **Designer**):

```mermaid
flowchart LR
    S1["1: Brainstorm the classes<br/>Ask users to suggest possible classes;<br/>get people involved"] --> S2["2: Filter the classes<br/>Eliminate redundant, identify missing,<br/>recognize related classes"]
    S2 --> S3["3: Define the data in each class<br/>Ensure all participants share<br/>the same meaning"]
    S3 --> S4["4: Assign classes to participants<br/>Each person role-plays assigned classes"]
    S4 --> S5["5: Run the scenarios<br/>Walk through each event, assign<br/>responsibilities & record collaborators"]
```

---

## 5.6 Entity-Relationship Diagrams (ERD)

### 5.6.1 Persistent Data Modeling and ERD vs. UML
An **Entity-Relationship Diagram (ERD)** models **persistent data** to be stored in a system by representing data objects (**entities**, drawn as rectangles labeled with nouns such as `Customer`, `car`, `Rental`) and their **relationships** (labeled with **verbs** such as `Customer` *rents* `car` / *Rented by*) (Slide 44).

| Dimension | ERD | UML |
| :--- | :--- | :--- |
| **Target Paradigm** | Dedicated to **structured** design/programming (such as C language). | Meant for **object-oriented** design; the UML class diagram represents ERD concepts in the OO paradigm. |
| **Entity & Link Notation** | Uses entity icons to represent stereotypes; **multiplicity** shows minimum and maximum relationship bounds. | Classes act as entities, and connecting lines represent relationships among classes. |

### 5.6.2 Car Rental System ERD Multiplicity Case Study
Slide 46 illustrates how business rules dictate multiplicity bounds and aggregation vs. composition semantics in CRS:
- **Multiplicity Rule:** Because a customer exists in the database when the customer makes **at least one rental (`1`)** and there is **no upper limit (`*`)**, write **`1..*`** near `Rental`. If rentals were capped at five cars per customer, write **`1..5`**. (If no maximum is indicated, it defaults to unlimited/infinite.)
- **Composition vs. Aggregation:** **Composition** controls the life of the related entity (`Component` $\to$ `Car`), whereas **aggregation** does not (`Rental` $\circ$— `Car`).

```mermaid
classDiagram
    class Customer
    class Rental
    class Car
    class Component
    class NormalCar
    class SuvCar
    class MpvCar

    Customer "1" -- "1..*" Rental : "Makes >"
    Rental o-- Car : Aggregation
    Car *-- Component : Composition
    Car <|-- NormalCar : Inheritance
    Car <|-- SuvCar
    Car <|-- MpvCar
```

### 5.6.3 Summary and Strategic Value of Structural Descriptions
Slides 47–49 synthesize all five static view notations and their four core engineering benefits:

| Static View | Description |
| :--- | :--- |
| **Class and Object Diagrams** | Show the relationships of classes and objects. |
| **Component Diagrams** | Show the relationships of components. |
| **CRC Cards** | Describe the components or classes, their responsibilities, and collaborating components. |
| **Deployment Diagrams** | Show the relationships of physical nodes. |
| **Entity-Relationship Diagrams (ERD)** | Conceptual model representing persistent data storage in information systems. |

**Why Structural Descriptions Matter (Slides 48–49):**
1. **Clarity in Design:** Provide a clear representation of components and relationships, aiding design decisions.
2. **Communication:** Communicate system architecture across stakeholders, developers, and team members.
3. **Early Detection of Design Issues:** Analyzing static structure early exposes potential flaws before coding begins.
4. **Modularization:** Support modularization into well-defined, manageable components.

---

## 5.7 Activity Diagrams

### 5.7.1 Control Flow and Code-Level Mapping
**Activity diagrams** (Lecture 14, Slide 6) belong to the **behavioural descriptions (dynamic views)** family and illustrate **control flows** from one activity to other activities:
- Can be used as early as during the **analysis stage**.
- Detailed activity diagrams help programmers when writing source code to determine **calling of objects among classes**.
- Especially effective at modeling the logic of **conditional structures and loops**.

### 5.7.2 Worked Activity Diagram Examples

#### Example 1: Library Book Borrowing UML Activity Diagram (Slide 7)
```mermaid
flowchart TD
    Init((Initial)) --> A1["Inquiry about books"]
    A1 --> A2["Check availability of book"]
    A2 --> D1{"Available?"}
    D1 -->|"Not available"| A_NA["Book not available"]
    A_NA --> EndN(((End)))
    D1 -->|"Available"| A3["Validate member"]
    A3 --> D2{"Valid?"}
    D2 -->|"Not valid"| A_Reg["Register member"]
    A_Reg --> A5["Issue books"]
    D2 -->|"Valid"| A4["Checking number of books issued to member"]
    A4 --> D3{"Quota exceeded?"}
    D3 -->|"maximum quota exceeded"| A_NotIssued["Book not issued"]
    A_NotIssued --> A7["Update book status"]
    D3 -->|"No"| A5
    A5 --> A6["Add member, book, and issue detail"]
    A6 --> A7
    A7 --> EndN
```

#### Example 2: CRS Activity Diagram — Customer Rents a Car (Slide 8)
**Use Case Steps:**
1. When a customer wants to make a rental, the system must check whether the customer exists or not in order to proceed with the rental.
2. If a customer is not found, add the record of the customer before confirming the car to be rented.
3. Calculate the total payment.
4. If there are more cars to be rented, add the next chosen car.
5. If there are no more rentals, generate the grand total payment.

```mermaid
flowchart TD
    Init((Initial node)) -->|"Rental::setRental"| A1["getCust (Customer::)"]
    A1 --> D1{"Decision node"}
    D1 -->|"[not found]"| A2["setCust (Customer::)"]
    D1 -->|"[found]"| A3["setCar (Car::)"]
    A2 --> A3
    A3 --> A4["totalPay (Payment::)"]
    A4 --> D2{"Decision node"}
    D2 -->|"[more cars]"| A3
    D2 -->|"[no more cars]"| A5["setPay (Payment::)"]
    A5 --> EndN(((End node)))
```

---

## 5.8 Collaboration (Communication) Diagrams

### 5.8.1 Object Interactions, Links, and Navigability
**Collaboration diagrams** (also known as **communications diagrams**, Slide 10) show the **interactions among objects/classes based on their links and messages**, emphasizing the **relationship between objects** and helping determine **class responsibilities and interfaces**.

```mermaid
flowchart LR
    ActorCust["Actor :Customer"] -->|"1. setRentals"| ObjRent[":Rental"]
    ObjRent -->|"2. getCust / 2.1. [not found]: setCust"| ObjCust[":Customer"]
    ObjRent -->|"2.2. [found]: setCar (Navigability)"| ObjCar[":Car"]
    ObjCar -->|"3.*[more cars]: setCar (Iteration)"| ObjCar
    ObjCar -->|"4. totalPay, 5. setPay"| ObjPay[":Payment"]
```

---

## 5.9 Sequence Diagrams

### 5.9.1 Time-Ordered Messaging Across Analysis and Design
**Sequence diagrams** (Slide 12) illustrate interactions among a group of objects with a focus on the **timing order of messages** sent among them:
- Use the **vertical axis** to represent time visually—showing which messages are sent and when.
- **Analysis Stage Usage:** Show messages **between actors and the system only**.
- **Design Stage Usage:** Show **all objects involved in a scenario** represented by the diagram.

### 5.9.2 CRS Sequence Diagram Example (Slide 13)
Key notation elements: **Lifeline**, **Activation** bar, **Message**, **Condition for alternate flow** (`[found]`, `[not found]`), and **Iteration** (`*[more cars]`):

```mermaid
sequenceDiagram
    actor CustActor as ":Customer (Actor)"
    participant R as ":Rental"
    participant C as ":Customer"
    participant Car as ":Car"
    participant P as ":Payment"

    CustActor->>R: setRentals
    activate R
    R->>C: getCust
    activate C
    R->>C: "[not found]: setCust"
    R->>Car: "[found]: setCar"
    deactivate R
    activate Car
    Car->>Car: "*[more cars]: setCar"
    deactivate C
    Car->>P: totalPay
    activate P
    Car->>P: setPay
    deactivate P
    deactivate Car
```

---

## 5.10 State Transition and State-Chart Diagrams

### 5.10.1 States, Transitions, Events, and Activities
**State transition and state-chart diagrams** (Slide 15) show the **control flow and changes of states** in a state machine:
- Consist of **states**, **transitions**, **events**, and **activities**.
- **Distinction vs. Activity Diagrams:** Activities that do **not** involve state changes are **not** included in the state machine diagram—whereas an activity diagram includes all related activities.

### 5.10.2 CRS Car State-Chart vs. Activity Diagram Comparison (Slides 16–17)
Zooming into the `setCar` activity of the CRS rental process reveals the state transitions of the `Car` object (`In Process` $\to$ `Rented` $\to$ `Available`):

```mermaid
stateDiagram-v2
    [*] --> InProcess : "Car is rented"
    InProcess --> Rented : "[startDate <= currentDate <= endDate] / setRental()"
    Rented --> Available : "[endDate < currentDate] / setAvailability()"
    Available --> [*] : "Car is returned"
```

### 5.10.3 Airport Check-In State Machine Example (Slide 18)
Slide 18 depicts `processingAirportPassenger`, including a decision branch (`Issue with reservation` $\to$ `Send to airport travel agency` [Trigger] $\to$ Final) and parallel fork/join execution for `Print boarding pass` and `Receive baggage and print receipts` (with a `No baggage` bypass):

```mermaid
flowchart LR
    subgraph AirportCheckIn["processingAirportPassenger (Slide 18)"]
        direction LR
        Init((Initial)) --> VR["Verify reservation"]
        VR --> D1{"Decision"}
        D1 -->|"Issue with reservation"| Agency["Send to airport travel agency (Trigger)"]
        Agency --> EndN(((Final)))
        D1 --> GP["Get preferences"]
        GP --> ForkBar["=== Fork ==="]
        ForkBar --> PBP["Print boarding pass"]
        ForkBar --> D2{"Baggage?"}
        D2 --> RBR["Receive baggage and print receipts"]
        D2 -->|"No baggage"| D3{"Merge"}
        RBR --> D3
        PBP --> JoinBar["=== Join ==="]
        D3 --> JoinBar
        JoinBar --> GTD["Give passenger travel documents"]
        GTD --> EndN
    end
```

---

## 5.11 Data Flow Diagrams (DFD)

### 5.11.1 Structured Data Flow Abstractions and Rules
**Data Flow Diagrams (DFDs)** (Slides 20–21) show **data flow among a set of processes**, including **inputs**, **outputs**, and **data storage**:
- **Paradigm Suitability:** DFDs model software systems developed using a **structured programming language** (e.g., C), **not** object-oriented systems (where sequence diagrams are more suitable).
- **Three Levels of Abstraction:**
  1. **Context Diagram:** Highest abstraction level showing the entire system as one process and its external agents.
  2. **DFD Level 0:** Shows the major sub-processes and details of the system in one level.
  3. **DFD Level 1:** Shows the decomposition of a Level 0 process in greater detail, exposing internal data stores and data flows.

> [!warning] Fundamental DFD Rule (Slide 21)
> **All flow must begin or end at a processing step**, because data cannot transform on its own without being processed.
> - **Wrong:** `Entity A -> Entity B` | **Right:** `Entity A -> Process -> Entity B` *(An entity cannot provide data to another entity without processing).*
> - **Wrong:** `Entity A -> DataStore` | **Right:** `Entity A -> Process -> DataStore` *(Data cannot move directly from an entity to a data store without being processed).*
> - **Wrong:** `DataStore -> Entity A` | **Right:** `DataStore -> Process -> Entity A` *(Data cannot move directly from a data store to an entity without being processed).*
> - **Wrong:** `DataStore -> DataStore` | **Right:** `DataStore -> Process -> DataStore` *(Data cannot move directly between data stores without being processed).*

### 5.11.2 CRS Context Diagram and Level 0 DFD (Slides 22–23)
If CRS is implemented using a **structured language**, DFD models its data flow (whereas for an **OO approach**, sequence diagrams are preferred):

```mermaid
flowchart LR
    subgraph CRS_Context["Context Diagram for CRS (Slide 22)"]
        direction LR
        Staff["Staff (External agent)"] -->|"Maintenance (Data flow)"| CRS["Car Rental System (CRS) (Process)"]
        CRS <-->|"Rental (Realtime link)"| Cust["Customer (External agent)"]
    end
```

```mermaid
flowchart TD
    subgraph CRS_Lvl0["DFD Level 0 for CRS (Slide 23)"]
        direction TB
        Staff["Staff"] -->|"Maintenance"| P1["1: Maintain car"]
        P1 --> DS_Maint[("Maintenance (Data store)")]
        P2["2: Produce car list"] --> DS_Maint
        P2 --> DS_Car[("Car (Data store)")]
        Cust["Customer"] --> P3["3: Update customer"]
        P3 --> DS_Cust[("Customer (Data store)")]
        Cust -->|"Rental"| P4["4: Rent car"]
        DS_Cust --> P4
        P4 --> DS_Rent[("Rental (Data store)")]
    end
```

### 5.11.3 Worked Exercise: Lemonade Stall DFD Construction (Slides 24–34)
Demonstrates the four-step DFD creation methodology on a **Lemonade Stall** (`0.0 Lemonade System`):
1. **Step 1 — List and Categorize Activities (Slides 25–27):**
   - *Sale:* Customer Order, Serve Product, Collect Payment
   - *Production:* Produce Product, Store Product
   - *Procurement:* Order Raw Materials, Pay for Raw Materials
   - *Payroll:* Pay for Labor
2. **Step 2 — Construct Context Level DFD (Slide 28):** Identifies external sources and sinks (`CUSTOMER`, `EMPLOYEE`, `VENDOR`) interacting with `0.0 Lemonade System`:

```mermaid
flowchart LR
    CUST["CUSTOMER"] -->|"Order"| SYS(("0.0 Lemonade System"))
    CUST -->|"Payment"| SYS
    SYS -->|"Product Served"| CUST
    SYS -->|"Sales Forecast"| EMP["EMPLOYEE"]
    SYS -->|"Pay"| EMP
    EMP -->|"Production Schedule"| SYS
    EMP -->|"Time Worked"| SYS
    VEND["VENDOR"] -->|"Received Goods"| SYS
    SYS -->|"Payment"| VEND
    SYS -->|"Purchase Order"| VEND
```

3. **Step 3 — Construct Level 0 DFD (Slide 29):** Decomposes `0.0` into four logical subsystems (`1.0 Sale`, `2.0 Production`, `3.0 Procurement`, `4.0 Payroll`):

```mermaid
flowchart TD
    CUST["CUSTOMER"] -->|"Customer Order"| P1(("1.0 Sale"))
    CUST -->|"Payment"| P1
    P1 -->|"Product Ordered"| P2(("2.0 Production"))
    P1 -->|"Sales Forecast"| EMP["EMPLOYEE"]
    P2 -->|"Product Served"| CUST
    EMP -->|"Production Schedule"| P2
    P3(("3.0 Procurement")) -->|"Inventory"| P2
    EMP -->|"Order Decisions"| P3
    VEND["VENDOR"] -->|"Received Goods"| P3
    P3 -->|"Purchase Order"| VEND
    P3 -->|"Payment"| VEND
    EMP -->|"Time Worked"| P4(("4.0 Payroll"))
    P4 -->|"Pay"| EMP
```

4. **Step 4 — Construct Level 1 DFDs (Slides 30–33):** Decomposes each Level 0 process and exposes explicit data stores:
   - **Process `1.0 Sale` (Slide 30):**
     - `1.1 Record Order`: takes external `Customer Order` and reads data store `CUSTOMER` $\to$ writes `ORDER`.
     - `1.2 Receive Payment`: takes external `Payment` and reads `ORDER` (`Served Order`, spelled `Severed Order` on slide) $\to$ writes `PAYMENT`.
     - `1.3 Produce Sales Forecast`: takes external `Request for Forecast` and reads `ORDER` and `PAYMENT` $\to$ outputs `Sales Forecast`.

```mermaid
flowchart LR
    InCO["Customer Order"] --> P11(("1.1 Record Order"))
    DS_Cust[("CUSTOMER")] --> P11
    P11 --> DS_Ord[("ORDER")]
    DS_Ord -->|"Served Order"| P12(("1.2 Receive Payment"))
    InPay["Payment"] --> P12
    P12 --> DS_Pay[("PAYMENT")]
    DS_Ord --> P13(("1.3 Produce Sales Forecast"))
    DS_Pay --> P13
    InReq["Request for Forecast"] --> P13
    P13 --> OutSF["Sales Forecast"]
```

   - **Process `2.0 Production` (Slide 31):**
     - `2.1 Serve Product`: takes external `Product Order` and reads `ORDER` $\to$ updates `ORDER` (`Quantity Served`, spelled `Quantity Severed` on slide).
     - `2.2 Produce Product`: takes external `Production Schedule` and reads `RAW MATERIALS` $\to$ updates `RAW MATERIALS` (`Quantity Used`) and sends `Production Data` to `2.3 Store Product`.
     - `2.3 Store Product`: receives `Production Data` $\to$ updates `INVENTORY` (`Quantity Produced & Location Stored`).

```mermaid
flowchart LR
    InPO["Product Order"] --> P21(("2.1 Serve Product"))
    DS_Ord2[("ORDER")] --> P21
    P21 -->|"Quantity Served"| DS_Ord2
    InPS["Production Schedule"] --> P22(("2.2 Produce Product"))
    DS_RM[("RAW MATERIALS")] --> P22
    P22 -->|"Quantity Used"| DS_RM
    P22 -->|"Production Data"| P23(("2.3 Store Product"))
    P23 -->|"Quantity Produced & Location Stored"| DS_Inv[("INVENTORY")]
```

   - **Process `3.0 Procurement` (Slide 32):**
     - `3.1 Produce Purchase Order`: takes external `Order Decision` and reads `RAW MATERIALS` (`Quantity On-Hand`) $\to$ writes `PURCHASE ORDER`.
     - `3.2 Receive Items`: takes external `Received Goods` and reads `PURCHASE ORDER` $\to$ updates `RAW MATERIALS` (`Quantity Received`), writes `RECEIVED ITEMS`, and sends `Payment Approval` to `3.3 Pay Vendor`.
     - `3.3 Pay Vendor`: receives `Payment Approval` and reads `RECEIVED ITEMS` and `VENDOR` $\to$ outputs `Payment`.

```mermaid
flowchart LR
    InOD["Order Decision"] --> P31(("3.1 Produce Purchase Order"))
    DS_RM3[("RAW MATERIALS")] -->|"Quantity On-Hand"| P31
    P31 --> DS_PO[("PURCHASE ORDER")]
    DS_PO --> P32(("3.2 Receive Items"))
    InRG["Received Goods"] --> P32
    P32 -->|"Quantity Received"| DS_RM3
    P32 --> DS_RI[("RECEIVED ITEMS")]
    P32 -->|"Payment Approval"| P33(("3.3 Pay Vendor"))
    DS_RI --> P33
    DS_Vend[("VENDOR")] --> P33
    P33 --> OutPay3["Payment"]
```

   - **Process `4.0 Payroll` (Slide 33):**
     - `4.1 Record Time Worked`: takes external `Time Worked` and reads `EMPLOYEE` (`Employee ID`) $\to$ writes `TIME CARDS`.
     - `4.2 Calculate Payroll`: takes external `Payroll Request` and reads `EMPLOYEE` and `TIME CARDS` (`Unpaid time cards`) $\to$ writes `PAYROLL` and sends `Payment Approval` to `4.3 Pay Employee`.
     - `4.3 Pay Employee`: receives `Payment Approval` and reads `PAYROLL` $\to$ writes `PAYMENTS` and outputs `Payment`.

```mermaid
flowchart LR
    InTW["Time Worked"] --> P41(("4.1 Record Time Worked"))
    DS_Emp[("EMPLOYEE")] -->|"Employee ID"| P41
    P41 --> DS_TC[("TIME CARDS")]
    InPR["Payroll Request"] --> P42(("4.2 Calculate Payroll"))
    DS_Emp --> P42
    DS_TC -->|"Unpaid time cards"| P42
    P42 --> DS_PR[("PAYROLL")]
    P42 -->|"Payment Approval"| P43(("4.3 Pay Employee"))
    DS_PR --> P43
    P43 --> DS_Pays[("PAYMENTS")]
    P43 --> OutPay4["Payment"]
```

5. **Process Decomposition Hierarchy (Slide 34):**

```mermaid
flowchart LR
    C0["Context Level:<br/>0.0 Lemonade System"] --> L0_1["1.0 Sale"]
    C0 --> L0_2["2.0 Production"]
    C0 --> L0_3["3.0 Procurement"]
    C0 --> L0_4["4.0 Payroll"]

    L0_1 --> L1_1["1.1 Record Order"]
    L0_1 --> L1_2["1.2 Receive Payment"]
    L0_2 --> L2_1["2.1 Serve Product"]
    L0_2 --> L2_2["2.2 Produce Product"]
    L0_2 --> L2_3["2.3 Store Product"]
    L0_3 --> L3_1["3.1 Produce Purchase Order"]
    L0_3 --> L3_2["3.2 Receive Items"]
    L0_3 --> L3_3["3.3 Pay Vendor"]
    L0_4 --> L4_1["4.1 Record Time Worked"]
    L0_4 --> L4_2["4.2 Calculate Payroll"]
    L0_4 --> L4_3["4.3 Pay Employee"]
```

---

## 5.12 Decision Tables and Diagrams

### 5.12.1 Structure and Rules of Decision Tables
**Decision tables and diagrams** (Slides 36–37) represent complex combinations of **conditions** and **actions** as an alternative/complement to diagrams:
- We use **activity diagrams** to represent the *flow of objects*, **collaboration diagrams** to represent *interaction among objects*, and **decision tables** to represent *conditions and actions*.
- **Table Layout (Slide 37):**
  - List **conditions and actions in the rows**; list **rules in the columns** ($1 \dots n$).
  - Mark **`Y`** (*Yes*) or **`N`** (*No*) in each Condition $\times$ Rule cell.
  - Mark **`X`** to indicate an Action is triggered (and **`-`** when inactive) in each Action $\times$ Rule cell.

### 5.12.2 CRS Rental Decision Table and Supermarket XYZ Exercise
#### Example 1: Use Case — Customer Rents a Car (Slide 38)
Two binary conditions yield $2^2 = 4$ rule combinations:

| Conditions and Actions | Rule 1 | Rule 2 | Rule 3 | Rule 4 |
| :--- | :---: | :---: | :---: | :---: |
| **Conditions** | | | | |
| Does customer exist? | `N` | `Y` | `Y` | `N` |
| Is there more rental? | `Y` | `N` | `Y` | `N` |
| **Actions** | | | | |
| No action | — | `-` | — | — |
| Add new customer | `X` | — | — | `X` |
| Add rental | `X` | — | `X` | — |

- *Trace for Rule 1:* Customer does not exist (`N`) $\to$ `Add new customer` first; there is a rental (`Y`) $\to$ `Add rental`.

#### Exercise: Supermarket XYZ Loyalty Scheme (Slide 39)
- **Scenario:** Supermarket XYZ has a loyalty scheme offered to all customers:
  - **Loyalty card holders** enjoy the benefits of *either* **additional discounts** on all purchases *or* the acquisition of **loyalty points** (convertible into supermarket vouchers or partner scheme points).
  - Customers **without a loyalty card** receive an **additional discount** *only if* they spend **more than RM100** on any one visit; otherwise only **special offers** offered to all customers apply.

> [!tip]- Worked Solution: Supermarket XYZ Decision Table
> Conditions: $C_1$: *Has loyalty card?* (`Y`/`N`); $C_2$: *Spends > RM100?* (`Y`/`N`); $C_3$: *Chooses discount over points?* (`Y`/`N`, relevant when $C_1 = \text{Y}$).
>
> | Conditions and Actions | Rule 1 | Rule 2 | Rule 3 | Rule 4 |
> | :--- | :---: | :---: | :---: | :---: |
> | **Conditions** | | | | |
> | Has loyalty card? | `Y` | `Y` | `N` | `N` |
> | Spends more than RM100? | — | — | `Y` | `N` |
> | Chooses additional discount (vs. points)? | `Y` | `N` | — | — |
> | **Actions** | | | | |
> | Apply special offers (all customers) | `X` | `X` | `X` | `X` |
> | Grant additional discount | `X` | — | `X` | — |
> | Award loyalty points (for vouchers / partner points) | — | `X` | — | — |

---

## 5.13 Master Summary: Static vs. Dynamic Design Notations

Slide 40 classifies all **11 software design notations** by view type, programming paradigm suitability, UML 2.0 membership, and SDLC stage:

| View Category | Notation | Paradigm | UML 2.0 | SDLC Stage |
| :--- | :--- | :---: | :---: | :---: |
| **Static View** | **Class and object diagrams** | `O` (Object-oriented) | `Y` | `A, D` |
| **Static View** | **Component diagrams** | `O` (Object-oriented) | `Y` | `D` |
| **Static View** | **CRC Cards** | `S, O` (Structured & OO) | `N` | `A, D` |
| **Static View** | **Deployment diagrams** | `O` (Object-oriented) | `Y` | `D` |
| **Static View** | **Entity-Relationship Diagrams (ERD)** | `S` (Structured) | `N` | `A, D` |
| **Dynamic View** | **Activity diagrams** | `O` (Object-oriented) | `Y` | `A, D` |
| **Dynamic View** | **Collaboration diagrams** | `O` (Object-oriented) | `Y` | `A, D` |
| **Dynamic View** | **Data flow diagrams (DFD)** | `S` (Structured) | `N` | `A, D` |
| **Dynamic View** | **Decision tables and diagrams** | `S, O` (Structured & OO) | `N` | `A, D` |
| **Dynamic View** | **Sequence diagrams** | `O` (Object-oriented) | `Y` | `A, D` |
| **Dynamic View** | **State transition and state-chart diagrams** | `O` (Object-oriented) | `Y` | `D` |

> [!note] Legend (Lecture 14, Slide 40)
> - **Paradigm:** `S` = Structured, `O` = Object-oriented
> - **UML 2.0:** `Y` = Yes, `N` = No
> - **SDLC Stage:** `A` = Analysis, `D` = Design
