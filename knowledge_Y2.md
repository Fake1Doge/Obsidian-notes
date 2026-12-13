---
title: Master Knowledge Base - Year 2 (Y2S1 & Advanced Engineering Controls)
tags:
  - knowledge-base
  - comp-sci
  - software-engineering
  - year-2
  - y2s1
  - master-summary
aliases:
  - Computer Science & Software Engineering Year 2 Knowledge Base
  - Year 2 Master Knowledge Summary
date: 2026-10-18
---

# 🧠 Computer Science & Software Engineering Master Knowledge Base — Year 2

> [!abstract] Overview & Navigation
> This master document provides a comprehensive, interconnected synthesis of the engineering principles, systems foundations, and quantitative governance frameworks established across **Year 2 Semester 1 (Y2S1)**.
> 
> Every section, concept, formula, and glossary term links directly into the exact chapters and heading anchors of your Year 2 vault notes:
> 
> ### 💻 Year 2 Semester 1 Core Systems & Architecture Stream:
> - **[[Y2S1/CCA201 Operating Systems|CCA201: Operating Systems]]**
> - **[[Y2S1/CCA202 Database Fundamentals|CCA202: Database Fundamentals]]**
> - **[[Y2S1/CKS221 Software Architecture and Design|CKS221: Software Architecture and Design]]**
> - **[[Y2S1/CKS222 Software Process and Life Cycle|CKS222: Software Process and Life Cycle]]**
> 
> ---
> > [!tip] 🔙 Foundational Curriculum Navigation
> > For Year 1 foundations (C++ programming, computer organization, discrete mathematics, system analysis, OOP, and software requirements), navigate to:
> > **[[knowledge_Y1|🧠 Year 1 Master Knowledge Base (Y1S1 & Y1S2 Foundations)]]**

---

## 🗺️ Academic Roadmap & Interdisciplinary Architecture (Year 2)

```mermaid
flowchart TD
    subgraph Y1_Foundations ["Year 1 Prerequisites & Foundations"]
        CCA102["CCA102: Computer Organisation<br/>(Registers, ALU, Memory Bus)"]
        CCA101["CCA101: Principles of Programming<br/>(Pointers, Memory Layout)"]
        CKC111["CKC111: Discrete Structures<br/>(Relational Algebra, Sets, Logic)"]
        CCA103["CCA103: System Analysis & Design<br/>(Class Diagrams, Workflows)"]
        CKC112["CKC112: Object-Oriented Programming<br/>(Classes, Encapsulation, C++)"]
        CKS121["CKS121: Software Requirements<br/>(EARS, Non-Functional Criteria)"]
    end

    subgraph Y2S1_Core ["Year 2 Semester 1: Systems, Data & Process Architecture"]
        direction TB
        subgraph InfrastructureLayer ["Systems & Data Foundations"]
            CCA201["CCA201: Operating Systems<br/>• Subsystem Managers (Memory, CPU, Device, File)<br/>• Memory Allocation & Compaction<br/>• CPU Scheduling & Interrupt Handling<br/>• Concurrency, Deadlocks (Coffman) & Holt Graphs"]
            CCA202["CCA202: Database Fundamentals<br/>• RDBMS & File System Evolution<br/>• Data Anomalies & Normalization<br/>• ANSI/SPARC 4-Tier Abstraction"]
        end

        subgraph DesignGovernanceLayer ["Architecture & Quantitative Governance"]
            CKS221["CKS221: Software Architecture & Design<br/>• Kruchten's 4+1 View Model & Architectural Styles<br/>• Module, C&C, Allocation Structures<br/>• OO Design (Moore's 6, SOLID) & Distributed Issues<br/>• Quality Evaluation, Humanised HCI, FP & Cyclomatic Complexity<br/>• Software Design Notations (Static & Dynamic Views)"]
            CKS222["CKS222: Software Process & Life Cycle<br/>• Prescriptive & Symmetrical V-Model Verification<br/>• Descriptive Modeling (8 Steps) & Tailoring (4 Ps)<br/>• Quantitative Governance (EVM Triads & Defect Multipliers)<br/>• Agile, Scrum, XP & Lean Security (SDL-Agile)"]
        end
    end

    CCA102 -->|Instruction Execution & Interrupts| CCA201
    CCA101 -->|Memory Addresses & Pointer Offsets| CCA201
    CKC111 -->|Relations, Tuples & First-Order Predicates| CCA202
    CCA103 -->|Logical Schemas & Conceptual ERDs| CCA202
    CKC112 -->|Object-Oriented Decomposition| CKS221
    CKS121 -->|Quality Attributes & Non-Functional Specs| CKS221
    CKS121 -->|Requirement Traceability & GWT Criteria| CKS222
    CCA103 -->|Process Lifecycle Milestones| CKS222

    CCA201 <==>|File Block I/O & RAM Buffer Caching| CCA202
    CCA202 <==>|Data Models Realized in C&C & Logical Views| CKS221
    CKS221 <==>|Architecture Contracts Modeled in A-SPSRI Bucket 2| CKS222
```

---

# 📘 Part I: Year 2 Semester 1 (Y2S1 Core Curriculum)

---

## 1. ⚙️ [[Y2S1/CCA201 Operating Systems|CCA201: Operating Systems]]

Focuses on the operating system as the chief software component arbitrating physical hardware resources (CPU, RAM, storage, peripherals), managing memory allocation and fragmentation, coordinating concurrent subsystems, and virtualizing the computing environment.

```mermaid
flowchart LR
    UI["User Interface (CLI / GUI)"] --> Managers
    subgraph Managers["Operating System Subsystem Kernel"]
        direction TB
        MM["Memory Manager (RAM, Partitioning, Compaction)"]
        PM["Processor Manager (CPU Scheduling, State Machine)"]
        DM["Device Manager (Drivers, Buffers, Interrupts)"]
        FM["File Manager (Logical Schemas, Disk Sectors)"]
        NM["Network Manager (Distributed & Cloud Services)"]
    end
    Managers --> Hardware["Physical Hardware (CPU, DRAM, NVMe SSD, Peripherals)"]
```

### 1.1 [[Y2S1/CCA201 Operating Systems#1.1 Fundamentals of Operating Systems|Core Concepts & Subsystem Architecture]]
- **Definition & Mandate**: [[Y2S1/CCA201 Operating Systems#1.1.1 What is an Operating System?|Operating System (Chief software component)]] responsible for resource virtualization, hardware protection, and policy enforcement (determining *who* gets *what*, *when*, and *how much*).
- **Core Subsystems**:
  - **Memory Manager**: [[Y2S1/CCA201 Operating Systems#1.2.1 Main Memory Manager|RAM validation, allocation, protection, and reclaiming]].
  - **Processor Manager**: [[Y2S1/CCA201 Operating Systems#1.2.2 Processor Manager|CPU traffic controller, thread context switching, and time slicing]].
  - **Device Manager**: [[Y2S1/CCA201 Operating Systems#1.2.3 Device Manager|Peripheral allocation, device driver binding, buffering, and spooling]].
  - **File Manager**: [[Y2S1/CCA201 Operating Systems#1.2.4 File Manager|Access permission enforcement, directory indexing, and disk cluster mapping]].
  - **Network Manager**: [[Y2S1/CCA201 Operating Systems#1.2.5 Network Manager & User Interface|Coordinating shared distributed memory, remote CPUs, and storage]].

### 1.2 [[Y2S1/CCA201 Operating Systems#1.3 Subsystem Cooperation: A Complete Interaction Lifecycle|Subsystem Cooperation Lifecycle]]
- **Nine-Step Execution Flow**: [[Y2S1/CCA201 Operating Systems#1.3 Subsystem Cooperation: A Complete Interaction Lifecycle|Mouse interrupt in Device Manager]] $\to$ UI translation $\to$ Processor Manager acknowledgement $\to$ File Manager sector lookup on disk $\to$ Memory Manager loading executable into RAM $\to$ CPU instruction execution $\to$ secondary storage writeback $\to$ UI rendering.

### 1.3 [[Y2S1/CCA201 Operating Systems#1.5 Taxonomy and Classifications of Operating Systems|OS Taxonomy & Classifications]]
- **Classification Criteria**: Categorized based on **Response Time** and **Method of Data Entry**:
  - **Batch Systems**: [[Y2S1/CCA201 Operating Systems#1.5.1 Batch Systems|Sequential job bundling; throughput-driven; hours to days turnaround]].
  - **Interactive Systems**: [[Y2S1/CCA201 Operating Systems#1.5.2 Interactive Systems|Direct terminal conversational engagement; time-sliced CPU sharing; seconds to minutes turnaround]].
  - **Real-Time Systems (RTOS)**: [[Y2S1/CCA201 Operating Systems#1.5.3 Real-Time Operating Systems (RTOS)|Predictable time-bounded determinism]]. Differentiated into **Hard RTOS** (deadline failure causes catastrophic system destruction) vs **Soft RTOS** (deadline failure results in degraded service quality).
  - **Hybrid & Embedded Systems**: [[Y2S1/CCA201 Operating Systems#1.5.4 Hybrid and Embedded Systems|Foreground interactive with background batch]]; [[Y2S1/CCA201 Operating Systems#1.5.4 Hybrid and Embedded Systems|Embedded ROM microkernels with non-interchangeable software]].

### 1.4 [[Y2S1/CCA201 Operating Systems#2.2 Four Foundational Early Memory Allocation Schemes|Foundational Memory Allocation Schemes]]
- **Single-User Contiguous**: [[Y2S1/CCA201 Operating Systems#2.2.1 Scheme 1: Single-User Contiguous Allocation|Monolithic single-job execution; zero multiprogramming support]].
- **Fixed Partitions (Static)**: [[Y2S1/CCA201 Operating Systems#2.2.2 Scheme 2: Fixed Partitions|Static division supporting multiprogramming]]. Suffers from **Internal Fragmentation** (wasted memory *inside* an allocated block due to job size mismatch).
- **Dynamic Partitions (Variable)**: [[Y2S1/CCA201 Operating Systems#2.2.3 Scheme 3: Dynamic Partitions|Jobs allocated exact memory requested]]. Eliminates internal fragmentation but produces **External Fragmentation** (scattered non-contiguous holes *between* allocated blocks preventing new jobs from loading).

### 1.5 [[Y2S1/CCA201 Operating Systems#2.3 Partition Allocation Algorithms: First-Fit vs. Best-Fit|Allocation Algorithms: First-Fit vs. Best-Fit]]
- **First-Fit Allocation**: [[Y2S1/CCA201 Operating Systems#2.3.1 Comparative Analysis: First-Fit vs. Best-Fit|Free list ordered by memory address (low to high)]]; allocates the very first block with sufficient size; fast execution with minimal scan overhead.
- **Best-Fit Allocation**: [[Y2S1/CCA201 Operating Systems#2.3.1 Comparative Analysis: First-Fit vs. Best-Fit|Free list ordered by block size (smallest to largest)]]; searches the entire table to allocate the smallest fitting block; minimizes immediate wasted space but creates microscopic unusable slivers and incurs high search overhead.

### 1.6 [[Y2S1/CCA201 Operating Systems#2.4 Deallocation Mechanics in Dynamic Partition Systems|Dynamic Deallocation Mechanics]]
- **The Three Topological Cases**:
  1. *Case 1 (Adjacent to 1 Free Block)*: [[Y2S1/CCA201 Operating Systems#2.4.1 Case 1: Joining Two Free Blocks|Merge released space with neighboring free block; adjust start address and sum sizes]].
  2. *Case 2 (Between 2 Free Blocks)*: [[Y2S1/CCA201 Operating Systems#2.4.2 Case 2: Joining Three Free Blocks|Consolidate all three blocks into one unified entry; mark redundant table slot as null]].
  3. *Case 3 (Isolated Block)*: [[Y2S1/CCA201 Operating Systems#2.4.3 Case 3: Deallocating an Isolated Block|Surrounded by busy allocations; allocate a fresh slot in the Free List]].

### 1.7 [[Y2S1/CCA201 Operating Systems#2.5 Relocatable Dynamic Partitions: Compaction & Hardware Registers|Compaction & Hardware Address Translation]]
- **Compaction (Defragmentation)**: [[Y2S1/CCA201 Operating Systems#2.5.1 Memory Compaction (Defragmentation)|Reclaiming external fragmentation by shifting active programs toward one boundary to create a single large free partition]].
- **Hardware Register Pair**:
  - **Bounds Register**: [[Y2S1/CCA201 Operating Systems#2.5.2 Hardware Assistance: Bounds & Relocation Registers|Stores maximum legal logical address; traps out-of-bounds violations to prevent memory corruption]].
  - **Relocation Register**: [[Y2S1/CCA201 Operating Systems#2.5.2 Hardware Assistance: Bounds & Relocation Registers|Stores physical base address]]; hardware dynamically computes:
    $$\text{Physical Address} = \text{Logical Address} + \text{Relocation Register}$$

### 1.8 [[Y2S1/CCA201 Operating Systems#Topic 3: Virtual Memory Management: Paging, Segmentation, and Caching|Virtual Memory: Paged & Demand Paging Allocation]]
- **Paged Memory Allocation**: [[Y2S1/CCA201 Operating Systems#3.1 Paged Memory Allocation|Divides jobs into fixed Pages and RAM into Page Frames; eliminates external fragmentation and compaction; internal fragmentation confined to final page]].
- **Mathematical Address Translation**:
  $$\text{Page Number} = \left\lfloor \frac{\text{Logical Address}}{\text{Page Size}} \right\rfloor, \quad \text{Displacement} = \text{Logical Address} \pmod{\text{Page Size}}$$
  $$\text{Physical Address} = (\text{Page Frame Number} \times \text{Page Frame Size}) + \text{Displacement}$$
- **Demand Paging Mechanics**: [[Y2S1/CCA201 Operating Systems#3.2 Demand Paging Memory Allocation|Loads pages on demand; Page Fault interrupt triggers Page Fault Handler; PMT tracks Status, Modified (Dirty), and Referenced bits across 4 operational states; Thrashing occurs when excessive swapping starves the CPU]].

### 1.9 [[Y2S1/CCA201 Operating Systems#3.3 Page Replacement Policies|Page Replacement Policies & Memory Sizing]]
- **FIFO & Belady's Anomaly**: [[Y2S1/CCA201 Operating Systems#3.3.1 First-In, First-Out (FIFO) & Belady's Anomaly|Evicts oldest page in memory; susceptible to Belady's Anomaly where allocating more page frames increases page faults]].
- **Least Recently Used (LRU)**: [[Y2S1/CCA201 Operating Systems#3.3.2 Least Recently Used (LRU) Replacement|Stack algorithm immune to Belady's Anomaly; hardware approximations: Clock Replacement (circular queue with second-chance reference bit) and Bit-Shifting (8-bit aging register)]].
- **Denning's Working Set**: [[Y2S1/CCA201 Operating Systems#3.3.3 The Working Set Concept (Peter Denning)|Set of pages referenced during time window $\Delta$; prevents thrashing in time-sharing systems]].

### 1.10 [[Y2S1/CCA201 Operating Systems#3.4 Segmented Memory Allocation|Segmented & Segmented/Demand Paged Allocation]]
- **Segmented Memory Allocation**: [[Y2S1/CCA201 Operating Systems#3.4 Segmented Memory Allocation|Divides jobs into variable-sized logical code modules (main program, subroutines); 2D addressing $(\text{Segment}, \text{Displacement})$; SMT tracking; eliminates internal fragmentation but creates external fragmentation]].
- **Segmented Paging**: [[Y2S1/CCA201 Operating Systems#3.5 Segmented/Demand Paged Memory Allocation|Subdivides logical segments into equal-sized pages; unites logical modularity with zero external fragmentation; 3D addressing $(\text{Segment}, \text{Page}, \text{Displacement})$; four tables (JT, SMT, PMT, MMT); hardware accelerated by Associative Memory (TLB)]].
- **Cache Memory Models**: [[Y2S1/CCA201 Operating Systems#3.7 Cache Memory Architecture and Mathematical Models|L1/L2 on-chip SRAM; Hit Ratio and Average Memory Access Time (AMAT)]]:
  $$\text{AMAT} = \text{Avg\_Cache\_AccessTime} + (1 - \text{Hit Ratio}) \times \text{Avg\_MainMem\_AccTime}$$

### 1.11 [[Y2S1/CCA201 Operating Systems#Topic 4: Processor Management: Job Scheduling, Process Dispatching, State Models, and CPU Scheduling Algorithms|Processor Management & Multi-Level Scheduling]]
- **Core Entities**: [[Y2S1/CCA201 Operating Systems#4.1.2 Foundational Definitions and Taxonomies|Processor (hardware) vs. Program/Job (passive file) vs. Process/Task (active entity) vs. Thread (schedulable execution unit)]].
- **Interrupts & Context Switching**: [[Y2S1/CCA201 Operating Systems#4.1.3 Interrupts and Context Switching|Hardware traps saving/restoring CPU registers and PC into PCB; dual-task analogy]].
- **Hierarchical Schedulers**: [[Y2S1/CCA201 Operating Systems#4.2 The Two-Tier (and Three-Tier) Scheduling Hierarchy|Job Scheduler (high-level spooler-to-READY admission), Process Scheduler (low-level CPU dispatcher), and Mid-Level Scheduler (swapping overloaded processes to disk)]].
- **State Models**:
  - *Process State Model (5 States)*: [[Y2S1/CCA201 Operating Systems#4.3 Job and Process State Machine|HOLD $\to$ READY $\to$ RUNNING $\to$ WAITING $\to$ FINISHED]].
  - *Thread State Model (5 States)*: [[Y2S1/CCA201 Operating Systems#4.4 Thread States and OS Thread Lifecycle|READY, RUNNING, WAITING, DELAYED, BLOCKED]].
- **Control Blocks & Queues**: [[Y2S1/CCA201 Operating Systems#4.5 Process Control Blocks (PCB) and Queue Topologies|Process Control Block (PCB) and TCB; system queues operate as lightweight linked lists of PCB pointers]].
- **Scheduling Policies**: [[Y2S1/CCA201 Operating Systems#4.6 Process Scheduling Policies and Optimization Criteria|Six criteria: Throughput, Turnaround, Response, Waiting, CPU Utilization, Fairness; Preemptive (time-sliced quantum) vs. Non-Preemptive policies]].

### 1.12 [[Y2S1/CCA201 Operating Systems#4.7 Foundations of Processor Scheduling Policies|CPU Scheduling Algorithms & Interrupt Management]]
- **Algorithmic Taxonomies**: [[Y2S1/CCA201 Operating Systems#4.7 Foundations of Processor Scheduling Policies|Preemptive vs. Non-Preemptive policies]]; balancing throughput, turnaround time, response time, and fairness across batch, interactive, and real-time systems.
- **First-Come, First-Served (FCFS)**: [[Y2S1/CCA201 Operating Systems#4.8 First-Come, First-Served (FCFS) Scheduling|Non-preemptive FIFO queue]]; suffers from unpredictable turnaround times and the **Convoy Effect** (short jobs blocked behind large CPU-bound jobs); optimal arrival sequence probability is $1/n!$.
- **Shortest Job Next (SJN / SJF)**: [[Y2S1/CCA201 Operating Systems#4.9 Shortest Job Next (SJN) Scheduling|Non-preemptive allocation to job with shortest burst]]; provably optimal turnaround via Rearrangement Inequality ($\sum (n - i + 1) t_{(i)}$); limited to batch systems where run times are known in advance.
- **Priority Scheduling**: [[Y2S1/CCA201 Operating Systems#4.10 Priority Scheduling|Preferential execution based on assigned importance]]; mitigated against starvation via **Aging** (progressively decrementing priority integer as queue wait time elapses).
- **Shortest Remaining Time (SRT)**: [[Y2S1/CCA201 Operating Systems#4.11 Shortest Remaining Time (SRT) Scheduling|Preemptive variant of SJN]]; preempts running process if newcomer has shorter remaining burst; minimizes turnaround at the cost of continuous PCB context switching overhead.
- **Round Robin (RR)**: [[Y2S1/CCA201 Operating Systems#4.12 Round Robin (RR) Scheduling|Preemptive time-sharing backbone based on fixed time quantum $q$]]; bounds response time; governed by the **80% Rule** ($80\%$ of bursts complete in $1$ quantum) and **100x Context Switch Rule** ($q \ge 100 \times t_{\text{context\_switch}}$).
- **Multilevel Feedback Queues (MLFQ)**: [[Y2S1/CCA201 Operating Systems#4.13 Multiple-Level Queues and Feedback Mechanisms|Dynamic queue migration]]; demotes CPU-bound jobs down tiers with exponentially doubling quanta ($q, 2q, \text{FCFS}$) and promotes aging jobs to prevent indefinite postponement.
- **Earliest Deadline First (EDF)**: [[Y2S1/CCA201 Operating Systems#4.14 Earliest Deadline First (EDF) Real-Time Scheduling|Dynamic priority preemptive RTOS algorithm]]; priority inversely proportional to absolute deadline ($\text{Priority} \propto 1/\text{Deadline}$); vulnerable to cascading deadline collapse (domino effect) under transient overload.
- **Interrupt Management & ISR Architecture**: [[Y2S1/CCA201 Operating Systems#4.15 Operating System Interrupt Management|Synchronous exceptions (divide by zero, illegal instruction) vs. Asynchronous hardware interrupts (page faults, timer ticks, I/O signals)]]; Interrupt Service Routine atomic PCB state save, vector dispatch, and unrecoverable fault remediation.

### 1.13 [[Y2S1/CCA201 Operating Systems#Topic 5: Process Management: Concurrency, Deadlocks, and Synchronization Models|Concurrency, Deadlocks & Synchronization Models]]
- **Synchronization Pathologies**: [[Y2S1/CCA201 Operating Systems#5.1 Synchronization Foundations and the Concurrency Problem|Narrow Staircase Analogy]]; contrasts **Deadlock** (complete freeze on stairs, $0\%$ progress), **Livelock** (active mirroring on landing, high CPU cycles, zero progress), and **Starvation** (indefinite waiting on landing for break that never comes).
- **Directed Graph Modeling (Holt Graphs)**: [[Y2S1/CCA201 Operating Systems#5.2 Directed Graph Modeling of Deadlocks (Holt Graphs)|Richard Holt (1972) Resource Allocation Graph (RAG)]]; Process circles, Resource squares, solid allocation edges ($R_j \to P_i$), and dashed request edges ($P_i \dashrightarrow R_j$); a directed cycle in single-instance graphs indicates deadlock.
- **Six System Deadlock Domains**:
  - *File Requests*: [[Y2S1/CCA201 Operating Systems#5.3.1 Case 1: Deadlocks in File Sharing and Exclusive Locks|Exclusive locks on Inventory ($F_1$) and Supplier ($F_2$) files causing mutual blocking]].
  - *Databases & Race Conditions*: [[Y2S1/CCA201 Operating Systems#5.3.2 Case 2: Deadlocks in Databases and Transaction Granularity|Three locking tiers (database, table, row)]]; trade-off between deadlocks and [[Y2S1/CCA201 Operating Systems#5.3.3 The Concurrency Dilemma: Race Conditions and the Lost Update Anomaly|Race Conditions / Lost Update Anomaly (Jones GPA vs. Address overwrite)]].
  - *Dedicated Devices*: [[Y2S1/CCA201 Operating Systems#5.3.4 Case 3: Deadlocks in Dedicated Device Contention|Contention over audio recorders and projectors (Chris & Jay)]].
  - *Multiple Peripheral Allocation*: [[Y2S1/CCA201 Operating Systems#5.3.5 Case 4: Multiple Peripheral Allocation and Circular Blocking|3-process 3-device cycle across Scanner, Printer, and Plotter]].
  - *Spooling Systems*: [[Y2S1/CCA201 Operating Systems#5.3.6 Case 5: Spooling Subsystem Deadlocks and Disk Buffer Exhaustion|Partial print file deadlock when intermediate disk buffer fills before any job finishes]].
  - *Disk Sharing & Livelock*: [[Y2S1/CCA201 Operating Systems#5.3.7 Case 6: Livelock in Shared Disk Arm Scheduling and Physical HDD Mechanics|Actuator arm oscillating continuously between Track 20 and Track 310]]; resolved via directional SCAN / Elevator scheduling.
- **The Four Coffman Conditions**: [[Y2S1/CCA201 Operating Systems#5.4 The Four Necessary Conditions for Deadlock (Coffman Conditions)|Mutual Exclusion, Resource Holding (Hold and Wait), No Preemption, and Circular Wait (Coffman et al., 1971)]]; all 4 must hold simultaneously; invalidating any single condition guarantees deadlock prevention (e.g., linear global resource ordering $\neg \text{Circular Wait}$).
- **Graph Scenario Evaluation**: [[Y2S1/CCA201 Operating Systems#5.5 Algorithmic Analysis of Resource Allocation Graphs|Orderly release (no deadlock), Circular wait closure (deadlock), and Timely deallocation (deadlock avoided)]].

---

## 2. 🗄️ [[Y2S1/CCA202 Database Fundamentals|CCA202: Database Fundamentals]]

Covers the evolution of enterprise data management from traditional file processing to modern relational and NoSQL architectures, business rules translation, relational schema design, and the ANSI/SPARC 4-tier data abstraction model.

```mermaid
flowchart TD
    subgraph DataAbstraction["ANSI/SPARC 4 Levels of Data Abstraction"]
        direction TB
        Ext["External Model (End-User Subschemas & Departmental ERDs)"]
        Conc["Conceptual Model (Global Integrated ERD — Hardware & Software Independent)"]
        Int["Internal Model (DBMS-Specific Relational Schema — SQL Tables & Keys)"]
        Phys["Physical Model (Storage Media Blocks, B+ Trees, Sector Clustered Files)"]
        Ext --> Conc --> Int --> Phys
    end
```

### 2.1 [[Y2S1/CCA202 Database Fundamentals#1.1 The Ubiquity of Databases: Everyday Systems & Operations|Ubiquity of Databases & Core Engineering Mandates]]
- **Everyday Systems**: Modern digital society relies on databases as persistent operational backbones across e-commerce, social media, flight/hotel booking, and healthcare/pharmacy workflows.
- **The Five Core Mandates**: [[Y2S1/CCA202 Database Fundamentals#1.1.1 The Five Core Operational Mandates: Why Databases Are Needed|Safe durable storage]], [[Y2S1/CCA202 Database Fundamentals#1.1.1 The Five Core Operational Mandates: Why Databases Are Needed|sub-second indexed searching]], [[Y2S1/CCA202 Database Fundamentals#1.1.1 The Five Core Operational Mandates: Why Databases Are Needed|accurate synchronized updates]], [[Y2S1/CCA202 Database Fundamentals#1.1.1 The Five Core Operational Mandates: Why Databases Are Needed|chronological transaction audit logging (WAL)]], and [[Y2S1/CCA202 Database Fundamentals#1.1.1 The Five Core Operational Mandates: Why Databases Are Needed|integrity constraint enforcement]].

### 2.2 [[Y2S1/CCA202 Database Fundamentals#1.2 Data vs. Information: The Foundations of Knowledge|Data, Information & Metadata Architecture]]
- **Data vs. Information**: [[Y2S1/CCA202 Database Fundamentals#1.2 Data vs. Information: The Foundations of Knowledge|Raw Data (atomic unprocessed facts)]] transformed via contextual processing into [[Y2S1/CCA202 Database Fundamentals#1.2 Data vs. Information: The Foundations of Knowledge|Information (accurate, relevant, and timely insights)]] within the DIKW hierarchy.
- **Database & Metadata**: A database stores end-user data alongside [[Y2S1/CCA202 Database Fundamentals#1.3 Introducing the Database & The Foundational Role of Metadata|Metadata (data about data)]], manifesting across three tiers:
  1. *Tabular / Spreadsheet Tier*: Column schema definitions & cell notes vs row data values.
  2. *Operating System / File Tier*: File attributes (type, size, dimensions) vs raw pixel/binary payload.
  3. *DBMS Architecture Tier*: [[Y2S1/CCA202 Database Fundamentals#1.3.2 Concrete Multi-Tier Manifestations of Metadata vs. Data|Data Dictionary (system catalog)]] vs underlying user tables.

### 2.3 [[Y2S1/CCA202 Database Fundamentals#1.4 Database Management Systems (DBMS): Architecture, Roles & Intermediation|DBMS Architecture, Roles & Intermediation]]
- **The Intermediary Role**: The DBMS shields applications from physical storage complexities, coordinates concurrent sharing, translates declarative queries into physical disk I/O, and presents unified logical views.
- **Departmental Roles**: Arbitrates distinct role-based access for [[Y2S1/CCA202 Database Fundamentals#1.4.2 Departmental User Roles & Centralized DBMS Access|Payroll Officers (staff details), Customer Service Advisors (accounts), and Sales Managers (inventory)]].
- **DBMS Interaction Subsystems**: [[Y2S1/CCA202 Database Fundamentals#1.4.4 The DBMS Interaction Model & Internal Subsystems|Query Processing, Storage & Buffer Management, Security/RBAC, Backup & Crash Recovery, Concurrency Control, Transaction ACID Management, and Data Dictionary Catalog]].
- **Three-Tier Advantages**: [[Y2S1/CCA202 Database Fundamentals#1.4.5 Comprehensive Advantages of Implementing a DBMS|1. Data integration & reduced inconsistency; 2. Increased end-user productivity; 3. Improved sharing, security, access, decision-making, and data quality]].

### 2.4 [[Y2S1/CCA202 Database Fundamentals#1.5 Comprehensive Taxonomy and Classification of Databases|Taxonomy and Classifications of Databases]]
- **Five Classification Dimensions**:
  - *User Concurrency*: Single-User (Desktop) vs Multi-User (Workgroup $< 50$ vs Enterprise $> 1000$).
  - *Geographic Location*: Centralized vs Distributed vs Cloud-Native Managed Services (SLA-driven).
  - *Data Domain*: General-Purpose (multidisciplinary, e.g. LexisNexis, ProQuest) vs Discipline-Specific (GIS, CompuStat, GenBank).
  - *Intended Data Usage*: Operational (OLTP - day-to-day transactions) vs Analytical (OLAP - multidimensional cubes, Data Warehouses, Business Intelligence).
  - *Data Structuring*: Unstructured (raw audio/video) vs Structured (relational tables) vs Semi-Structured (XML, JSON).

### 2.5 [[Y2S1/CCA202 Database Fundamentals#1.6 The Critical Importance of Database Design & Normalization Case Study|Database Design Imperatives & Normalization Case Study]]
- **The Five Fatal Flaws of Poor Flat Design**: Walkthrough of Figure 1.5 employee skills table:
  1. *Orphan Records / Blank Rows*: Violates entity integrity.
  2. *Non-Atomic Name Formatting*: Inconsistent string conventions prevent alphabetical sorting by surname.
  3. *Scattered Multi-Valued Attributes*: Repeating skills across columns (`Skill1`, `Skill2`, `Skill3`) forces cumbersome `OR` queries.
  4. *Semantic Inconsistencies & Synonyms*: Discrepant naming (`Basic Database Manipulation` vs `Basic DB manipulation`) breaks aggregations.
  5. *Schema Rigidity & Column Bloat*: Adding a 4th certification forces schema alterations, sparse nulls, and application rewrites.
- **Relational Normalization Resolution**: Decomposing into database `Programmer` with [[Y2S1/CCA202 Database Fundamentals#1.6.2 The Relational Solution: Normalization into Database Programmer|EMPLOYEE, standardized SKILL catalog (13 codes), and CERTIFIED associative bridge entity]].

### 2.6 [[Y2S1/CCA202 Database Fundamentals#1.7 Evolution of Data Processing: From File Systems to Databases|File System Evolution & Foundational Terminology]]
- **Historical Timeline**: [[Y2S1/CCA202 Database Fundamentals#1.7 Evolution of Data Processing: From File Systems to Databases|Manual File Systems (1950s) ➔ Computerized 3GL File Systems (1960s) ➔ Spreadsheet Redux (1980s) ➔ Modern Centralized DBMS (1970s-Present)]].
- **Siloed Departmental Architecture**: Separate departmental files (Sales vs. Personnel) creating isolated islands of information.
- **Foundational File Terminology**: [[Y2S1/CCA202 Database Fundamentals#1.7.2 Foundational File Processing Terminology|Data (raw symbols) ➔ Field (meaningful attribute) ➔ Record (logically connected tuple) ➔ File (collection of related records)]].

### 2.7 [[Y2S1/CCA202 Database Fundamentals#1.8 Critical Flaws of File Systems & The Three Fundamental Data Anomalies|File System Pitfalls & The Three Fundamental Data Anomalies]]
- **Dependence Hazards**:
  - *Structural Dependence*: Hardcoded file offsets require rewriting all application programs upon schema alterations.
  - *Data Dependence*: Code coupled to storage formatting (byte order, integer width).
- **Data Redundancy Triad**: Causes poor data security, severe data inconsistency, and elevated data-entry errors.
- **The Three Critical Data Anomalies**:
  1. *Update Anomaly*: Updating redundant data inconsistently (e.g., Leah's phone typo `615-882-2144` vs `615-882-1244`) creates contradictory records.
  2. *Insertion Anomaly*: Inability to record an independent entity (e.g., new agent Mahan) without dummy customer policy data.
  3. *Deletion Anomaly*: Deleting one record (customer Anne) inadvertently purges the sole record of the associated agent.

### 2.8 [[Y2S1/CCA202 Database Fundamentals#1.9 Modern Database Systems Architecture & The Five Environment Components|Database System Environment & DBMS Core Functions]]
- **The Five Major Environment Components**:
  1. *Hardware*: Physical servers, NVMe storage arrays, networking.
  2. *Software*: Operating system, DBMS engine, utilities, application programs.
  3. *People*: System Administrator, DBA, Database Designer, Analysts/Programmers, End Users.
  4. *Procedures*: Security rules, operational standards, backup/recovery protocols.
  5. *Data*: End-user tables and integrated system catalog metadata.
- **The Nine Core DBMS Functions**: [[Y2S1/CCA202 Database Fundamentals#1.10 The Nine Core Functions of a Modern DBMS|1. Data Dictionary Management; 2. Storage Management & Performance Tuning; 3. Data Transformation & Presentation; 4. Security Management; 5. Multi-User Access Control; 6. Backup & Recovery Management; 7. Data Integrity Management; 8. Database Access Languages & APIs (SQL DDL/DML); 9. Database Communication Interfaces]].

### 2.9 [[Y2S1/CCA202 Database Fundamentals#1.11 Inherent Trade-Offs and Disadvantages of Database Systems|Strategic Trade-Offs of Database Systems]]
- **Inherent Trade-Offs**: [[Y2S1/CCA202 Database Fundamentals#1.11 Inherent Trade-Offs and Disadvantages of Database Systems|Increased licensing costs, DBA management complexity, continuous patching/currency, vendor lock-in, and rapid hardware upgrade cycles]].

### 2.10 [[Y2S1/CCA202 Database Fundamentals#2.1 Fundamentals of Data Modeling & The Importance of Blueprints|Data Modeling Foundations & Core Building Blocks]]
- **Data Modeling Foundations**: An iterative, progressive engineering process creating abstract graphical blueprints of real-world constructs; essential for communication between non-technical stakeholders and database architects.
- **The Four Semantic Data Models**: Relational (tabular), Entity-Relationship (conceptual ERD standard), Object-Based (classes & encapsulation), and Semi-Structured (XML & JSON markup).
- **Core Building Blocks**:
  - *Entities*: Unique, distinct real-world objects or abstractions (physical like `CUSTOMER` vs abstract like `FLIGHT_ROUTE`).
  - *Attributes*: Characteristics of entities (equivalent to fields; e.g., `AGENT_CODE`, `AGENT_PHONE`).
  - *Relationships*: Bidirectional associations ($1:M$, $M:N$, $1:1$).
  - *Constraints*: Explicit integrity restrictions placed on data (e.g., student CGPA between $0.00$ and $4.00$; working hours $\ge 0.00$).

### 2.11 [[Y2S1/CCA202 Database Fundamentals#2.3 Business Rules: Formulation, Governance & Structural Translation|Business Rules: Governance, Naming Conventions & Structural Translation]]
- **Business Rule Definition**: Brief, precise, unambiguous organizational policy statements establishing the entities, attributes, relationships, and constraints of a problem domain.
- **Five Primary Sources**: Company managers, policy makers, department managers, written operational documentation, and direct end-user interviews.
- **Structural Linguistic Decomposition**:
  - Nouns $\to$ **Entities** (e.g., `STUDENT`, `SUBJECT`).
  - Verbs $\to$ **Relationships** (e.g., `registers`, `teaches`).
  - Descriptors / Adjectives $\to$ **Attributes** and **Constraints**.
- **Two-Question Diagnostic**: Determining connectivity ($1:M, M:N, 1:1$) by interrogating bidirectional cardinality:
  1. *How many instances of B are related to one instance of A?*
  2. *How many instances of A are related to one instance of B?*
- **Naming Conventions**: Descriptive, unambiguous, and standardized terminology (e.g., `STUDENT_FNAME`, `BOOK_ISBN`) promoting self-documenting schemas.

### 2.12 [[Y2S1/CCA202 Database Fundamentals#2.4 Chronological Evolution of Data Models: Early Navigational Models|Early Navigational Models: Hierarchical & Network Architectures]]
- **Hierarchical Model (1960s - North American Rockwell / IBM IMS)**:
  - *Inverted Tree Structure*: Root segment with parent-child segments; strictly $1:M$ relationships; each child has exactly one parent.
  - *Pavement Case Study*: `Pavement Improvement` $\to$ `Reconstruction`, `Maintenance`, `Rehabilitation` $\to$ `Routine`, `Corrective`, `Preventive`.
  - *Trade-offs*: Promotes 1:M conceptual simplicity and DBMS-enforced integrity; but requires low-level physical disk knowledge, rigid pointer navigation, and lacks ad-hoc queries.
- **Network Model (Late 1960s – 1970s - CODASYL DBTG)**:
  - *Arbitrary Graph Topology*: Permits record types to have multiple parents, natively supporting complex $M:N$ associations.
  - *Maintenance Case Study*: `Joint Seal` and `Crack Seal` shared across `Rigid Pavement` and `Flexible Pavement`, converging onto `Silicone Sealant` and `Asphalt Sealant`.
  - *DBTG Standard Concepts*: Introduced foundational constructs still used today: **Schema** (global DBA view), **Subschema** (application view), **DDL** (`CREATE, ALTER, DROP`), and **DML** (`SELECT, INSERT, UPDATE, DELETE`).

### 2.13 [[Y2S1/CCA202 Database Fundamentals#2.5 The Relational Database Model & SQL Architecture|The Relational Database Model & SQL Architecture]]
- **Mathematical Foundations (E.F. Codd, 1970)**: Represents data logically in two-dimensional **relations (tables)** of intersecting rows (**tuples**) and columns (**attributes**), completely isolating users from physical disk layouts.
- **Shared Common Attributes**: Tables are linked logically through common keys (e.g., `AGENT` $\parallel$——o{ `CUSTOMER` linked via `AGENT_CODE`), promoting complete **structural independence**.
- **Three-Tier Application Architecture**: End-user Interface $\leftrightarrow$ Independent Stored Tables $\leftrightarrow$ Declarative SQL Query Engine.
- **Trade-offs**: Tabular simplicity and declarative SQL ad-hoc querying; requires substantial hardware/system software overhead and risk of unmanaged end-user application sprawl.

### 2.14 [[Y2S1/CCA202 Database Fundamentals#2.6 The Entity-Relationship (ER) Model & Notation Systems|The Entity-Relationship (ER) Model & Notation Systems]]
- **Conceptual Visual Bridge (Peter Chen, 1976)**: Graphical representation of entities, attributes, and relationships (connectivity) complementing the relational model.
- **Notation Master Comparison across Connectivities**:
  - *One-to-Many (1:M)*: Chen (`1` to `M` diamond `paints`) vs. Crow's Foot (`||` to `}|` `PAINTER` paints `PAINTING`) vs. UML Class (`1..1` to `1..*`).
  - *Many-to-Many (M:N)*: Chen (`M` to `N` diamond `learns`) vs. Crow's Foot (`}|` to `|{` `EMPLOYEE` learns `SKILL`) vs. UML Class (`1..*` to `1..*`).
  - *One-to-One (1:1)*: Chen (`1` to `1` diamond `manages`) vs. Crow's Foot (`||` to `||` `EMPLOYEE` manages `STORE`) vs. UML Class (`1..1` to `1..1`).
- **Trade-offs**: Highly effective visual communication tool integrated with relational designs; limited native constraint expression and information loss if attributes are suppressed to prevent crowded diagrams.

### 2.15 [[Y2S1/CCA202 Database Fundamentals#2.7 Object-Oriented (OODM) & Extended Relational (ORDBMS) Models|Object-Oriented (OODM) & Extended Relational (ORDBMS) Models]]
- **Object-Oriented Data Model (OODM)**:
  - *Objects & Methods*: Combines data attributes and operational behavior (methods: `hire()`, `fire()`, `assignproject()`) within encapsulated objects.
  - *Class Hierarchy & Inheritance*: Upside-down tree where each class has only one parent; objects inherit parent attributes and methods.
  - *UML Class Diagrams & Multiplicity Ranges*: Association multiplicity explicitly specified: Optional ($0..1$), Exactly One ($1$ or $1..1$), Zero or more ($0..*$ or $*$), One or more ($1..*$), Specific bounded range ($2..6$).
- **Object/Relational Database Management Systems (ORDBMS / ERDM)**: Extended relational model blending OO inheritance and complex objects with relational table simplicity; native support for semi-structured **XML** (`<studentsList>`, `<student id="...">`) for interoperable data exchange.

### 2.16 [[Y2S1/CCA202 Database Fundamentals#2.8 The Big Data Era & NoSQL Database Architectures|The Big Data Era & NoSQL Database Architectures]]
- **The Big Data Imperative**: Addressing the **3 Vs** (Volume: massive petabyte scale; Velocity: real-time streaming processing; Variety: highly disparate formats).
- **NoSQL Architectural Characteristics**: Non-relational, distributed cluster architectures; horizontal scale-out; eventual consistency prioritized over strict ACID transactions; native support for sparse data via **Key-Value stores**.
- **Case Study (Trucks-R-Us Driver 2732)**: Contrasts traditional relational tables (plagued by sparse empty `NULL` columns for variable driver certifications `CERT1`, `CERT2`, `CERT3`) against key-value pairs (`(2732, CERT1, 80)`, `(2732, CERT3, 95)`), achieving maximum storage efficiency and schema agility.
- **Big Data Technology Ecosystem**: Interconnected stack uniting **Hadoop**, **HDFS (Hadoop Distributed File System)** for fault-tolerant distributed storage, **MapReduce** for parallel batch compute, and **NoSQL** engines.

### 2.17 [[Y2S1/CCA202 Database Fundamentals#2.9 Master Comparative Synthesis of Data Models|Master Comparative Synthesis of Data Models]]
- **Semantics vs. Timeline Evolution**: Progression from low semantics/structural dependency (Hierarchical & Network, 1960s) $\to$ Structural independence with ad-hoc SQL (Relational, 1970) $\to$ Visual conceptual abstraction (ER, 1976) $\to$ Rich semantic objects & XML exchange (OO & O/R, 1985–1990s) $\to$ High-performance schema-less Big Data stores (NoSQL, 2009).
- **Master Terminology Cross-Reference Across Paradigms**:
  - *Vendor Filing Cabinet*: Real-World Group $\to$ File Processing **File** $\to$ Hierarchical **Segment type** $\to$ Network **Record type** $\to$ Relational **Table** $\to$ ER **Entity set** $\to$ OO **Class**.
  - *Global Supplies Inc.*: Real-World Single Entity $\to$ File Processing **Record** $\to$ Hierarchical **Segment occurrence** $\to$ Network **Current record** $\to$ Relational **Row (Tuple)** $\to$ ER **Entity occurrence** $\to$ OO **Object instance**.
  - *Contact Name*: Real-World Property $\to$ File Processing **Field** $\to$ Hierarchical **Segment field** $\to$ Network **Record field** $\to$ Relational **Table attribute** $\to$ ER **Entity attribute** $\to$ OO **Object attribute**.
  - *Vendor ID (G12987)*: Real-World Identifier $\to$ File Processing **Index** $\to$ Hierarchical **Sequence field** $\to$ Network **Record key** $\to$ Relational **Primary Key** $\to$ ER **Entity identifier** $\to$ OO **Object identifier (OID)**.

### 2.18 [[Y2S1/CCA202 Database Fundamentals#2.10 The ANSI/SPARC Four Levels of Data Abstraction|The ANSI/SPARC Four Levels of Data Abstraction]]
- **Degrees of Abstraction Spectrum**:
  - *High Abstraction*: **Object-Oriented Model** (Hardware-Independent, Software-Independent).
  - *Medium Abstraction*: **Relational Model** (Hardware-Independent, Software-Dependent).
  - *Low Abstraction*: **Network & Hierarchical Models** (Hardware-Dependent, Software-Dependent).
- **The Four Tier Architecture**:
  1. *External Model*: Tailored end-user views and departmental subschemas (e.g., Student Registration View with $0..6$ classes per student and $35$ seat limit; Class Scheduling View with $0..3$ classes per professor).
  2. *Conceptual Model*: Global, enterprise-wide integrated schema; hardware and software independent; produced via **logical design**.
  3. *Internal Model*: Concrete mapping of conceptual schema to chosen DBMS constructs (e.g., SQL DDL `CREATE TABLE PROFESSOR`, `CLASS`, `ROOM`, `COURSE`); software dependent, hardware independent.
  4. *Physical Model*: Lowest level governing disk blocks, sector geometry, and secondary storage media access paths; hardware and software dependent.
- **Architectural Data Independence Principles**:
  - *Logical Data Independence*: Modifying internal schema (table structures, indexes) does not alter the conceptual model or external user views.
  - *Physical Data Independence*: Modifying physical storage devices (NVMe migrations, block sizes) does not impact the internal schema or SQL queries.

### 2.19 [[Y2S1/CCA202 Database Fundamentals#Chapter 3: The Relational Database Model: Structure, Operators, and Integrity|The Relational Database Model: Structure, Operators, and Integrity]]
- **Relational Architecture & Relvars**: [[Y2S1/CCA202 Database Fundamentals#3.1 Logical View of Data and Relational Table Anatomy|Logical representation decoupling storage physics]]; [[Y2S1/CCA202 Database Fundamentals#3.1.2 The TinyCollege STUDENT Table Case Study|TinyCollege STUDENT Case Study (12 attributes, 8 tuples, domain boundaries)]]; [[Y2S1/CCA202 Database Fundamentals#3.1.3 Entities, Entity Types, and Entity Sets|Taxonomy of Entity, Entity Type, and Entity Set]]; [[Y2S1/CCA202 Database Fundamentals#3.1.5 Relation vs. Relvar (C.J. Date Formulation)|C.J. Date Relvar container vs. immutable relation value dynamics]].
- **Determination & Key Taxonomy**:
  - *Determination & Functional Dependence*: [[Y2S1/CCA202 Database Fundamentals#3.2.1 The Concept and Mathematical Foundations of Determination|Principle of determination ($A \to B$) and asymmetry]]; [[Y2S1/CCA202 Database Fundamentals#3.2.2 Functional Dependence vs. Full Functional Dependence|Full Functional Dependence where dependent requires complete composite determinant (e.g. `(StudentID, CourseID) -> CourseGrade`)]].
  - *Key Hierarchy*: [[Y2S1/CCA202 Database Fundamentals#3.2.3 Comprehensive Taxonomy of Relational Database Keys|Concentric ring model: Superkey (identifies row) $\supset$ Candidate Key (minimal/irreducible) $\supset$ Primary Key (selected identifier)]]; [[Y2S1/CCA202 Database Fundamentals#3.2.4 Real-World Case Walkthrough: The TinyCollege and Employee Key Analysis|Foreign Key (referential link), Secondary Key (search index)]]; [[Y2S1/CCA202 Database Fundamentals#3.2.5 Concept Check Exercises: Superkeys vs. Candidate Keys (With Solutions)|Superkey vs Candidate Key evaluations]].
- **Relational Integrity Rules & Null Management**:
  - *Entity Integrity*: [[Y2S1/CCA202 Database Fundamentals#3.3.1 Entity Integrity: Primary Key Requirements and Uniqueness|Primary key must be strictly unique and non-null]].
  - *Referential Integrity*: [[Y2S1/CCA202 Database Fundamentals#3.3.2 Referential Integrity: Foreign Keys and Parent-Child Coordination|Foreign key must match parent PK or be null]]; [[Y2S1/CCA202 Database Fundamentals#3.3.3 The Concept of Controlled Redundancy: Why Common Attributes Make RDBMS Work|Controlled redundancy enabling relational links]].
  - *Integrity Diagnostics & Null Flags*: [[Y2S1/CCA202 Database Fundamentals#3.3.4 Diagnosing Referential Integrity: Real-World Case Studies|Detecting phantom references (Order #003) vs permissible nulls (Customer Olowski)]]; [[Y2S1/CCA202 Database Fundamentals#3.3.5 Proper Handling of Null Values: Operational Problems, Flags, and Table Constraints|Dummy variable flags (`AGENT_CODE = -99`), `NOT NULL`, and `UNIQUE` constraints]].
- **Relational Algebra Operators (Closure Property)**:
  - *Theoretical Basis*: [[Y2S1/CCA202 Database Fundamentals#3.4.1 Theoretical Foundations of Relational Algebra and the Property of Closure|Property of Closure producing new relations for query chaining]].
  - *Unary Operators*: [[Y2S1/CCA202 Database Fundamentals#3.4.2 Unary Operators: SELECT (Sigma) and PROJECT (Pi) Walkthroughs|SELECT / RESTRICT ($\sigma$ horizontal row slice) and PROJECT ($\pi$ vertical attribute slice)]].
  - *Binary Set Operators*: [[Y2S1/CCA202 Database Fundamentals#3.4.3 Binary Set Operators and Union-Compatibility: UNION, INTERSECT, and DIFFERENCE|UNION ($\cup$), INTERSECT ($\cap$), and DIFFERENCE ($-$) requiring strict Union-Compatibility]].
  - *Product & Joins*: [[Y2S1/CCA202 Database Fundamentals#3.4.4 The PRODUCT (Cartesian Product) Operator Mechanics|PRODUCT ($\times$ yielding $|R| \times |S|$ rows)]]; [[Y2S1/CCA202 Database Fundamentals#3.4.5 The Family of JOIN Operators: Inner vs. Outer Joins|Join taxonomy]]; [[Y2S1/CCA202 Database Fundamentals#3.4.6 The Three-Stage Mathematical Mechanics of a Natural Join|Natural Join 3-stage derivation: Product $\to$ Select common key $\to$ Project duplicate column]]; [[Y2S1/CCA202 Database Fundamentals#3.4.7 EQUIJOIN and THETA JOIN Comparisons|Equijoin ($=$) retaining duplicate columns vs. Theta Join ($\bowtie_\theta$ inequalities)]]; [[Y2S1/CCA202 Database Fundamentals#3.4.8 OUTER JOINS for Diagnosing Referential Integrity Anomalies|Left/Right Outer Joins preserving unmatched tuples with NULLs to audit broken foreign keys]].
  - *Division Operator*: [[Y2S1/CCA202 Database Fundamentals#3.4.9 The DIVIDE Operator (Division) and Universal Qualification Queries|DIVIDE ($\div$) resolving universal qualification ("all") queries]].
- **Metadata, Relationship Implementation & Indexing**:
  - *Data Dictionary & System Catalog*: [[Y2S1/CCA202 Database Fundamentals#3.5.1 The Data Dictionary: "The Database Designer's Database"|Data dictionary recording types, formats, nullability and constraints]]; [[Y2S1/CCA202 Database Fundamentals#3.5.2 The System Catalog: Structural and Environmental Metadata|System catalog managing dynamic metadata queryable via SQL]]; [[Y2S1/CCA202 Database Fundamentals#3.5.3 Resolving Semantic Confusion: Homonyms and Synonyms|Homonyms vs. Synonyms disambiguation]].
  - *Relationship Implementation Patterns*: [[Y2S1/CCA202 Database Fundamentals#3.5.4 Implementing 1:M Relationships: The Painter and Painting Case Study|1:M (PK on "1" side becomes FK on "many" side)]]; [[Y2S1/CCA202 Database Fundamentals#3.5.5 Implementing 1:1 Relationships: The Professor and Department Null-Minimization Principle|1:1 Null-Minimization Principle (placing FK in DEPARTMENT)]]; [[Y2S1/CCA202 Database Fundamentals#3.5.6 Resolving M:N Relationships: Bridge Entities and Composite Keys|M:N resolution via Bridge Entity with Composite PK (`ENROLL`)]].
  - *Historical Accuracy & Indexing*: [[Y2S1/CCA202 Database Fundamentals#3.6.1 Controlled Redundancy for Historical Accuracy: The Order Invoice Line Price Case Study|Controlled redundancy freezing past transaction pricing (`LINE_PRICE` vs `PROD_PRICE`)]]; [[Y2S1/CCA202 Database Fundamentals#3.6.2 Physical and Logical Indexing Mechanics: Keys, Pointers, and B-Trees|B+ Tree index keys and storage pointers transforming $O(N)$ linear scans into $O(\log N)$ searches]]; [[Y2S1/CCA202 Database Fundamentals#3.6.3 Unique vs. Non-Unique Indexes: Structure and Performance Impact|Unique vs. Non-Unique Index pointer structures]].
  - *Codd's 12 Rules*: [[Y2S1/CCA202 Database Fundamentals#3.7 Dr. E. F. Codd's Twelve Relational Database Rules (1985)|Dr. E. F. Codd's 12 Relational Database Rules (Rule 0 through Rule 12) benchmark]].

### 2.20 [[Y2S1/CCA202 Database Fundamentals#Chapter 4: Entity-Relationship (ER) Modeling: Concepts, Cardinality, and Schema Design|Entity-Relationship (ER) Modeling: Concepts, Cardinality, and Schema Design]]
- **ER Model vs. Relational Model**: [[Y2S1/CCA202 Database Fundamentals#4.1 Foundations of the Entity-Relationship (ER) Model|Conceptual visual abstraction vs. logical relational implementation]]; [[Y2S1/CCA202 Database Fundamentals#4.1.2 Side-by-Side Implementation Comparison: Sales Transactions in RDBMS vs. ERD|Sales transactions in RDBMS (Transaction, Product, Customer tables) vs. Crow's Foot ERD]]; [[Y2S1/CCA202 Database Fundamentals#4.1.3 Relational Keys in ER Schema Implementation: Candidate, Alternate, and Superkeys|Candidate, Alternate, Primary, and Superkeys]]; [[Y2S1/CCA202 Database Fundamentals#4.1.4 SQL Table Definition and Unique Constraints|SQL `PRIMARY KEY` vs `UNIQUE` constraints (Roll_number vs Citizen_ID)]]; [[Y2S1/CCA202 Database Fundamentals#4.1.5 Entity Definitions: Entity Set vs. Entity Instance|Entity Set (Table) vs Entity Instance (Row)]].
- **Attribute Taxonomy & Multi-Valued Resolution**:
  - *Core Attribute Dimensions*: [[Y2S1/CCA202 Database Fundamentals#4.2.1 Required vs. Optional Attributes (The Student Entity Case Study)|Required vs. Optional (Chen ovals vs. Crow's Foot)]]; [[Y2S1/CCA202 Database Fundamentals#4.2.2 Attribute Domains and Identifiers: Single and Composite Identifiers|Single vs. Composite Identifiers (`CLASS_CODE` vs `CRS_CODE + CLASS_SECTION`)]]; [[Y2S1/CCA202 Database Fundamentals#4.2.3 Structural Decomposition: Simple vs. Composite Attributes|Simple vs. Composite attributes (Address, Phone Number)]]; [[Y2S1/CCA202 Database Fundamentals#4.2.4 Value Cardinality: Single-Valued vs. Multi-Valued Attributes|Single-Valued vs. Multi-Valued attributes]].
  - *Resolving Multi-Valued Attributes*: [[Y2S1/CCA202 Database Fundamentals#4.2.5 Resolving Multi-Valued Attributes: Structural Rigidity vs. Relational Child Entities|Option 1 multiple columns (structural rigidity flaw) vs. Option 2 1:M identifying child entity `CAR_COLOR` (optimal standard)]].
  - *Derived Attributes & Trade-Offs*: [[Y2S1/CCA202 Database Fundamentals#4.2.6 Derived and Computed Attributes (The Employee Age Case Study)|Derived attributes (`EMP_AGE = CurrentDate - DOB`)]]; [[Y2S1/CCA202 Database Fundamentals#4.2.7 Storage Trade-Offs: The Stored vs. Not Stored Decision Matrix|Stored vs. Not Stored decision matrix (CPU vs storage vs freshness)]]; [[Y2S1/CCA202 Database Fundamentals#4.2.8 Practice Exercise Walkthrough: Boston College Student-Professor Advising System|Boston College advising exercise]].
- **Relationships, Connectivity & Existence**:
  - *Semantics & Directionality*: [[Y2S1/CCA202 Database Fundamentals#4.3.1 Relationship Semantics: Participants, Verbs, and Bidirectional Traversal|Active verbs and mandatory bidirectional operations]]; [[Y2S1/CCA202 Database Fundamentals#4.3.2 Establishing Connectivities: The Division Management Business Rule Dilemma|The Division Management business rule dilemma (1:1 vs 1:M)]].
  - *Cardinality Bounds*: [[Y2S1/CCA202 Database Fundamentals#4.3.3 Connectivity vs. Cardinality: Quantifying Minimum and Maximum Bounds|$(min, max)$ constraints (`PROFESSOR teaches CLASS (1, 4)`)]].
  - *Existence Independence*: [[Y2S1/CCA202 Database Fundamentals#4.3.4 Existence Dependence vs. Existence Independence: Strong vs. Weak Entities|Existence-dependent vs. Strong/Regular entities]]; [[Y2S1/CCA202 Database Fundamentals#4.3.5 The Industrial Parts Scenario: In-House vs. Vendor Supply|XYZ Corporation in-house parts vs. vendor supply]].
- **Relationship Strength, Weak Entities & Participation**:
  - *Relationship Strength*: [[Y2S1/CCA202 Database Fundamentals#4.4.1 Relationship Strength: Weak (Non-Identifying) vs. Strong (Identifying) Relationships|Weak/Non-Identifying (dashed line, child PK lacks parent PK) vs. Strong/Identifying (solid line, child PK inherits parent PK)]]; [[Y2S1/CCA202 Database Fundamentals#4.4.2 Course and Class Strength Variations: Dashed Line vs. Solid Line|Course/Class dashed vs solid line models]]; [[Y2S1/CCA202 Database Fundamentals#4.4.3 Customer and Order Strength Analysis|Customer/Order strength analysis]].
  - *Weak Entity Criteria & Case Studies*: [[Y2S1/CCA202 Database Fundamentals#4.4.4 Formal Criteria for Weak Entities|Existence-dependent + Derived PK rules]]; [[Y2S1/CCA202 Database Fundamentals#4.4.5 Weak Entity Case Study: Employee and Dependent (Ch04_ShortCo Walkthrough)|Ch04_ShortCo `EMPLOYEE` and `DEPENDENT` real table data]]; [[Y2S1/CCA202 Database Fundamentals#4.4.6 Weak Entity Architectural Case Study: Building and Room|`BUILDING` and `ROOM` weak entity mapping]].
  - *Participation & Symbols*: [[Y2S1/CCA202 Database Fundamentals#4.5.1 Optional vs. Mandatory Participation Semantics|Optional ($0$) vs. Mandatory ($\ge 1$) participation]]; [[Y2S1/CCA202 Database Fundamentals#4.5.2 Optional Participation Walkthroughs|Course catalog class generation and research faculty]]; [[Y2S1/CCA202 Database Fundamentals#4.5.3 Mandatory Participation Walkthroughs|Class existence and faculty assignments]]; [[Y2S1/CCA202 Database Fundamentals#4.5.4 Comprehensive Reference Table of Crow's Foot Cardinality Symbols|Table 4.3 Crow's Foot symbols (`O{`, `|{`, `||`, `O|`)]].
- **Relationship Degrees, Recursive Topologies & M:N Resolution**:
  - *Degrees & Recursive Topologies*: [[Y2S1/CCA202 Database Fundamentals#4.6.1 Classification of Relationship Degrees: Unary, Binary, and Ternary|Unary, Binary, and Ternary associations]]; [[Y2S1/CCA202 Database Fundamentals#4.6.2 Recursive Topologies: 1:1, 1:M, and M:N|Recursive topologies (1:1 Marriage, 1:M Management hierarchy, M:N Course prerequisites)]]; [[Y2S1/CCA202 Database Fundamentals#4.6.3 Ternary Relationships: Conceptual Triad vs. Relational Decomposition|Ternary relational decomposition (`DOCTOR`, `PATIENT`, `DRUG` via `PRESCRIPTION` table)]].
  - *Resolving M:N Relationships*: [[Y2S1/CCA202 Database Fundamentals#4.7.1 Why Relational Engines Reject Direct M:N Relationships|1NF multi-valued cell violations]]; [[Y2S1/CCA202 Database Fundamentals#4.7.2 The Bridge Entity Pattern: Decomposing M:N into Two 1:M Relationships|The Bridge Entity pattern (Associative/Composite entity)]]; [[Y2S1/CCA202 Database Fundamentals#4.7.3 Structural Anatomy of Bridge Entities|Composite PKs and transactional payload attributes]]; [[Y2S1/CCA202 Database Fundamentals#4.7.4 Concrete Data Walkthrough: TinyCollege Student Enrollment in Class Sections|TinyCollege student enrollment walkthrough (`STUDENT`, `CLASS`, `ENROLL`)]].
  - *Enterprise ERD Methodology & Master Matrix*: [[Y2S1/CCA202 Database Fundamentals#4.8.1 The Six-Step Enterprise ERD Engineering Methodology|Six-step enterprise design protocol]]; [[Y2S1/CCA202 Database Fundamentals#4.8.2 Comprehensive Entity-Relationship Matrix of Tiny College (The 12 Enterprise Relationships Blueprint)|Tiny College 12-relationship master architecture matrix]].

---

## 3. 🏛️ [[Y2S1/CKS221 Software Architecture and Design|CKS221: Software Architecture and Design]]

Covers software architecture structures, views (Kruchten's 4+1), and styles (Module, C&C, Allocation), alongside software design fundamentals (Moore's 6 techniques, SOLID, KISS/YAGNI/DRY), distributed design issues, quality analysis & evaluation, humanising HCI, quantitative design measures (LOC, Function Points, Cyclomatic Complexity), and static/dynamic software design notations.

```mermaid
flowchart TD
    subgraph KruchtenModel["Philippe Kruchten's 4+1 View Model (1995)"]
        direction TB
        subgraph TopTiers["Static & Conceptual"]
            direction LR
            LV["Logical View<br/>(Classes, Objects, Domain Vocab)"]
            DV["Development View<br/>(Packages, Modules, Subsystems)"]
        end
        UC["+1: Use Case / Scenario View<br/>(Binds, Validates & Verifies All 4 Views)"]
        subgraph BottomTiers["Runtime & Infrastructure"]
            direction LR
            PV["Process View<br/>(Concurrency, Threads, Tasks, IPC)"]
            PhV["Physical View<br/>(Hardware Nodes, Networks, VMs)"]
        end
        LV --- UC
        DV --- UC
        UC --- PV
        UC --- PhV
    end
```

### 3.1 [[Y2S1/CKS221 Software Architecture and Design#1.1 The Discipline and Foundations of Software Architecture|Foundations & The Four Tenets of Architecture]]
- **Building Analogy**: [[Y2S1/CKS221 Software Architecture and Design#1.1.1 The Building Architecture Analogy|Civil engineering blueprints govern physical construction just as software architecture blueprints govern code assembly and evolution]].
- **Formal Definition**: [[Y2S1/CKS221 Software Architecture and Design#1.1.2 Formal Definition of Software Architecture|Set of structures needed to reason about the system, comprising software elements, relations among them, and properties of both]].
- **The Four Inviolable Tenets**:
  1. *Architecture is a Set of Structures*: [[Y2S1/CKS221 Software Architecture and Design#1.1.3 The Four Foundational Tenets|Multiple orthogonal structures coexist simultaneously]].
  2. *Architecture is an Abstraction*: [[Y2S1/CKS221 Software Architecture and Design#1.1.3 The Four Foundational Tenets|Focuses on public interfaces; deliberately suppresses private implementation details]].
  3. *Every System Has an Architecture*: [[Y2S1/CKS221 Software Architecture and Design#1.1.3 The Four Foundational Tenets|Present in all software, whether intentionally planned or accidental]].
  4. *Not All Architectures Are Good*: [[Y2S1/CKS221 Software Architecture and Design#1.1.3 The Four Foundational Tenets|Descriptive definition; a system may possess a rigid, vulnerable architecture]].

### 3.2 [[Y2S1/CKS221 Software Architecture and Design#1.3 Architectural Structures vs. Architectural Views|Structures vs. Views: The Essential Distinction]]
- **Structure**: [[Y2S1/CKS221 Software Architecture and Design#1.3 Architectural Structures vs. Architectural Views|The actual set of elements as they exist in software or hardware in reality]].
- **View**: [[Y2S1/CKS221 Software Architecture and Design#1.3 Architectural Structures vs. Architectural Views|A representation of a coherent set of architectural elements written and read by system stakeholders]].
- **Core Axiom**: *"Architects design structures. They document views of those structures."*
- **Human Body Analogy**: [[Y2S1/CKS221 Software Architecture and Design#1.3.1 The Human Body Analogy|Skeletal, vascular, and X-ray views all describe different aspects of the same unified human anatomy]].

### 3.3 [[Y2S1/CKS221 Software Architecture and Design#1.4 The Three Primary Categories of Architectural Structures|The Three Primary Categories of Architectural Structures]]
- **Module Structures (Static Code Units)**: [[Y2S1/CKS221 Software Architecture and Design#1.4.1 1. Module Structures (Static Code Units)|Implementation units (packages, classes); relationships: `is-a`, `is-part-of`, `depends-on`; primary tool for reasoning about **modifiability**]].
- **Component-and-Connector (C&C) Structures (Runtime Dynamics)**: [[Y2S1/CKS221 Software Architecture and Design#1.4.2 2. Component-and-Connector (C&C) Structures (Runtime Dynamics)|Runtime computational elements (components) and interaction pathways (connectors); ports and roles; primary tool for reasoning about **performance**, **security**, and **concurrency**]].
- **Allocation Structures (Environment Mappings)**:
  - *Deployment Structure*: [[Y2S1/CKS221 Software Architecture and Design#1.4.3 3. Allocation Structures (Software-to-Environment Mappings)|Mapping software components to hardware nodes and networks]].
  - *Implementation Structure*: [[Y2S1/CKS221 Software Architecture and Design#1.4.3 3. Allocation Structures (Software-to-Environment Mappings)|Mapping modules to directory hierarchies and repositories]].
  - *Work Assignment Structure*: [[Y2S1/CKS221 Software Architecture and Design#1.4.3 3. Allocation Structures (Software-to-Environment Mappings)|Assigning development tasks to engineering teams and contractors]].

### 3.4 [[Y2S1/CKS221 Software Architecture and Design#1.7 Quality Attributes (Non-Functional Requirements)|Architectural Quality Attributes]]
- **Architecture as Primary Determinant**: Non-functional system qualities are fundamentally determined by structural architecture, not localized coding tricks.
- **Core Attributes**:
  - **Performance**: [[Y2S1/CKS221 Software Architecture and Design#1.7 Quality Attributes (Non-Functional Requirements)|Latency, throughput, resource sharing, communication overhead]].
  - **Security**: [[Y2S1/CKS221 Software Architecture and Design#1.7 Quality Attributes (Non-Functional Requirements)|Authentication, authorization, confidentiality, attack surface reduction]].
  - **Modifiability**: [[Y2S1/CKS221 Software Architecture and Design#1.7 Quality Attributes (Non-Functional Requirements)|Decoupling, information hiding, single-point change impact]].
  - **Scalability**: [[Y2S1/CKS221 Software Architecture and Design#1.7 Quality Attributes (Non-Functional Requirements)|Horizontal scale-out vs vertical scale-up; eliminating hardcoded limits]].

### 3.5 [[Y2S1/CKS221 Software Architecture and Design#1.8 The Rationale and Practice of Architecture Documentation|Rationale & Practice of Architecture Documentation]]
- **The Britt Principle**: [[Y2S1/CKS221 Software Architecture and Design#1.8 The Rationale and Practice of Architecture Documentation|Designing without documentation is like winking in the dark; nobody knows what you are doing]].
- **The Three Fundamental Uses**:
  1. *Means of Education*: [[Y2S1/CKS221 Software Architecture and Design#1.8.1 The Three Fundamental Uses of Architecture Documentation|Onboarding new developers, architects, and funding sponsors]].
  2. *Stakeholder Communication*: [[Y2S1/CKS221 Software Architecture and Design#1.8.1 The Three Fundamental Uses of Architecture Documentation|Reconciling divergent priorities and benchmarking progress]].
  3. *Basis for Construction & Analysis*: [[Y2S1/CKS221 Software Architecture and Design#1.8.1 The Three Fundamental Uses of Architecture Documentation|Binding technical contracts for implementers and evaluators]].

### 3.6 [[Y2S1/CKS221 Software Architecture and Design#1.9 Philippe Kruchten's "4+1" Architectural View Model|Kruchten's "4+1" Architectural View Model]]
- **Logical View**: [[Y2S1/CKS221 Software Architecture and Design#1.9.1 1. The Logical View|Captures domain vocabulary using classes and objects; class, object, sequence diagrams]].
- **Process View**: [[Y2S1/CKS221 Software Architecture and Design#1.9.2 2. The Process View|Addresses runtime concurrency, threads, tasks, and synchronization; control/data flowcharts]].
- **Development View**: [[Y2S1/CKS221 Software Architecture and Design#1.9.3 3. The Development View (Implementation View)|Organizes physical codebase modules, packages, and third-party libraries; package diagrams]].
- **Physical View**: [[Y2S1/CKS221 Software Architecture and Design#1.9.4 4. The Physical View (Deployment View)|Maps components to hardware processors, virtual machines, and network topology; deployment diagrams]].
- **+1 Use Case View**: [[Y2S1/CKS221 Software Architecture and Design#1.9.5 +1. The Use Case View (Scenario View)|Binds, exercises, and validates all four views using concrete user scenarios; use case diagrams]].

### 3.7 [[Y2S1/CKS221 Software Architecture and Design#1.11 Foundations of Architectural Styles|Architectural Styles and Design Patterns]]
- **Definition & Anatomy**: [[Y2S1/CKS221 Software Architecture and Design#1.11.1 Formal Definition of an Architectural Style|Specialization of element and relation types with constraints; consists of Components, Connectors, Topological Constraints, and Semantic Models]].
- **Nine Core Architectural Styles**:
  1. *Client-Server*: [[Y2S1/CKS221 Software Architecture and Design#1.12.1 1. Client-Server Architecture|Partitions system into service requestors and providers across 2-tier, 3-tier, n-tier, or cloud topologies; centralized data management and client flexibility]].
  2. *Peer-to-Peer (P2P)*: [[Y2S1/CKS221 Software Architecture and Design#1.12.2 2. Peer-to-Peer (P2P) Architecture|Symmetrical nodes acting as both client and server; decentralized, fault-tolerant, distributed processing (BitTorrent, Blockchain)]].
  3. *Data-Centered (Repository)*: [[Y2S1/CKS221 Software Architecture and Design#1.12.3 3. Data-Centered Architecture (Repository / Blackboard)|Centralized persistent data store accessed by independent client components; promotes integrability and decoupled additions]].
  4. *Event-Driven Architecture (EDA)*: [[Y2S1/CKS221 Software Architecture and Design#1.12.4 4. Event-Driven Architecture (EDA)|Asynchronous decoupling around state-change events; 4 components: Event, Event Producer, Event Broker (Kafka, RabbitMQ), Event Consumer]].
  5. *Layered Pattern*: [[Y2S1/CKS221 Software Architecture and Design#1.12.5 5. Layered Pattern Architecture|Horizontal stacked layers with cohesive interfaces; ERP case study (UI, functionality, business rules, core, database)]].
  6. *Service-Oriented Architecture (SOA)*: [[Y2S1/CKS221 Software Architecture and Design#1.12.6 6. Service-Oriented Architecture (SOA)|Enterprise reusable services communicating over an Enterprise Service Bus (ESB)]].
  7. *Microservice Architecture*: [[Y2S1/CKS221 Software Architecture and Design#1.12.7 7. Microservice Architecture|Autonomous, independently deployable services organized around business capabilities with Database-per-Service isolation]].
  8. *Data Flow (Pipe-and-Filter)*: [[Y2S1/CKS221 Software Architecture and Design#1.12.8 8. Data Flow Architecture (Pipe-and-Filter)|Progressive data stream transformation through stateless Filters connected by data transmission Pipes]].
  9. *Main Program / Subprogram*: [[Y2S1/CKS221 Software Architecture and Design#1.12.9 9. Main Program and Subprogram Architecture|Hierarchical procedural call-and-return control structure]].

### 3.8 [[Y2S1/CKS221 Software Architecture and Design#2.1 Foundations of Module Views|Module Views and Module Styles]]
- **Anatomy & Properties**: [[Y2S1/CKS221 Software Architecture and Design#2.1.1 Overview and Elements of Module Views|Implementation units with coherent responsibilities; Modules vs. Subsystems (Mars Rover case study); properties include responsibilities, visibility, revision history]].
- **Three Foundational Relations**: [[Y2S1/CKS221 Software Architecture and Design#2.1.2 Relations in Module Views|`is-part-of` (part-whole aggregation), `depends-on` (operational reliance), `is-a` (generalization/specialization)]].
- **Core Module Styles**:
  - *Decomposition Style*: [[Y2S1/CKS221 Software Architecture and Design#2.2.1 1. The Decomposition Style|`is-part-of` hierarchy; strictly acyclic and single-parent rules; blueprints work breakdown structure]].
  - *Uses Style*: [[Y2S1/CKS221 Software Architecture and Design#2.2.2 2. The Uses Style|`uses` relation (A requires correct B); essential for planning incremental delivery subsets and test isolation (ATIA-M case study)]].
  - *Generalization Style*: [[Y2S1/CKS221 Software Architecture and Design#2.2.3 3. The Generalization Style|`is-a` inheritance hierarchy capturing commonalities and variations for reuse and polymorphism (PetStore case study)]].
  - *Layered Style*: [[Y2S1/CKS221 Software Architecture and Design#2.2.4 4. The Layered Style|Unidirectional `allowed-to-use` relation; strictly acyclic; modifiability and separation of concerns]].
  - *Aspects Style*: [[Y2S1/CKS221 Software Architecture and Design#2.2.6 5. The Aspects Style|Encapsulates cross-cutting concerns via `crosscuts` binding; eliminates code tangling and code scattering through compilation/runtime weaving; UML stereotyped classes with pointcut predicate comments (IkeWiki case study)]].
  - *Data Model Style*: [[Y2S1/CKS221 Software Architecture and Design#2.2.7 6. The Data Model Style|Static entities, attributes, and relationships; normalization eliminates update anomalies; Crow's Foot ERD vs UML class diagram notations (PetShop and Library domain models)]].
- **Notational Innovations in Layered Architecture**: [[Y2S1/CKS221 Software Architecture and Design#2.2.5 Notational Variations and Geometry in Layered Architecture|Five visual representations: Stack of boxes, Segmented layers, Concentric Rings (innermost = lowest kernel, multi-way geometric adjacency), Layers with a Sidecar (cross-cutting platform utilities), Size and Color cues]].
- **Architectural Critique: Flowcharts vs. Architecture**: [[Y2S1/CKS221 Software Architecture and Design#2.2.8 Architectural Critique: Flowcharts vs. Architectural Views|Flowcharts depict sequential programmatic control flow/algorithms rather than structural elements, interfaces, connectors, or views]].
- **Six Module Styles Summary**: [[Y2S1/CKS221 Software Architecture and Design#2.2.9 Comprehensive Summary Matrix of the Six Module Styles|Comparative taxonomy matrix cross-referencing primary elements, relations, topological constraints, and target quality attributes across all 6 module styles]].

### 3.9 [[Y2S1/CKS221 Software Architecture and Design#2.3 Foundations of Component-and-Connector (C&C) Views|Component-and-Connector (C&C) Views and Styles]]
- **Foundations & Runtime Architecture**: [[Y2S1/CKS221 Software Architecture and Design#2.3.1 Overview and Nature of C&C Views|Dynamic execution behavior of software in motion; components and connectors]].
- **Constituent Elements & The Attachment Relation**:
  - *Components & Ports*: [[Y2S1/CKS221 Software Architecture and Design#2.3.2 The Constituent Elements: Components and Connectors|Principal runtime computational units and data stores; expose interaction ports]].
  - *Connectors & Roles*: [[Y2S1/CKS221 Software Architecture and Design#2.3.2 The Constituent Elements: Components and Connectors|Communication pathways mediating data and control flow; expose behavioral roles]].
  - *The Attachment Relation*: [[Y2S1/CKS221 Software Architecture and Design#2.3.3 The Single Foundational Relation: Attachment|The sole structural relation in C&C views, binding component ports to connector roles to establish runtime topology]].
- **UML 2.0 C&C Notations**: [[Y2S1/CKS221 Software Architecture and Design#2.3.6 UML Notations for Component-and-Connector Views|Structured classifiers, boundary ports, provided interfaces (balls), required interfaces (sockets), ball-and-socket assembly connectors, and internal delegation connectors]].
- **Four Major C&C Style Families**:
  - *Call-Return Family*: [[Y2S1/CKS221 Software Architecture and Design#2.5.1 Architectural Principles of Call-Return|Synchronous control-and-data transfer]]; Client-Server style with request/reply roles ([[Y2S1/CKS221 Software Architecture and Design#2.5.2 The Client-Server Style|ATM Banking Case Study]]) and Service-Oriented Architecture (SOA) with ESB orchestration ([[Y2S1/CKS221 Software Architecture and Design#2.5.4 Service-Oriented Architecture (SOA) Style|Adventure Builder Case Study]]).
  - *Data Flow Family (Pipe-and-Filter)*: [[Y2S1/CKS221 Software Architecture and Design#2.6.1 Architectural Principles and Mathematical Form|Serial functional stream transformations y = C(B(A(x)))]]; independent stateless filters connected by unidirectional pipes; buffer capacity backpressure and EOT signaling ([[Y2S1/CKS221 Software Architecture and Design#2.6.4 Enterprise Case Study: Direct Deposit and Payment Pipeline|Payroll & Direct Deposit Case Study]]).
  - *Event-Based Family (Publish-Subscribe)*: [[Y2S1/CKS221 Software Architecture and Design#2.7.1 Architectural Principles of Publish-Subscribe|Asynchronous event announcements via event distributors (event buses)]]; complete temporal and spatial decoupling between producers and unknown consumers.
  - *Repository Family (Shared Data)*: [[Y2S1/CKS221 Software Architecture and Design#2.8.1 Architectural Principles of Shared Data|Centralized persistent storage accessed concurrently by independent data accessors via read/write connectors; Centralized Security Realm Case Study]].
- **Formative C&C Principles Evaluated**: [[Y2S1/CKS221 Software Architecture and Design#2.9 Formative Assessment: C&C Architectural Principles Evaluated|Comprehensive True/False analysis assessing port/role attachments, server capacity bounds, asynchronous event decoupling, and SOA co-location]].

### 3.10 [[Y2S1/CKS221 Software Architecture and Design#2.10 Foundations of Allocation Views|Allocation Views and Allocation Styles]]
- **Foundations of Allocation**: [[Y2S1/CKS221 Software Architecture and Design#2.10.1 Overview and Nature of Allocation Views|Documents mapping between software elements (Module and C&C) and non-software environmental elements (hardware, file systems, organizational teams)]].
- **The Triad of Allocation Styles**:
  - *Deployment Style*: [[Y2S1/CKS221 Software Architecture and Design#2.11.1 Architectural Elements of the Deployment Style|Maps C&C processes to computing hardware]]; relations: `allocated-to`, `migrates-to`, and `copy-migrates-to`; UML deployment diagrams with 3D device nodes and communication paths; evaluated for latency, availability, and security attack surfaces.
  - *Install Style*: [[Y2S1/CKS221 Software Architecture and Design#2.12.1 Architectural Principles and Elements|Maps software components and libraries to file system directory trees and archives]]; relations: `allocated-to` and `containment`; UML artifact manifestation diagrams (`«manifest»`); automates CI/CD packaging and configuration triage ([[Y2S1/CKS221 Software Architecture and Design#2.12.4 Enterprise Case Study: DukesBankApp.ear Manifest (Slide 48)|Duke's Bank Application Case Study]]).
  - *Work Assignment Style*: [[Y2S1/CKS221 Software Architecture and Design#2.13.1 Architectural Elements and Principles|Maps source code modules to developers, teams, and contractors]]; relations: `allocated-to` / `assigned-to`; governs Work Breakdown Structures (WBS), cost estimation, and Conway's Law alignment ([[Y2S1/CKS221 Software Architecture and Design#2.13.3 Enterprise Case Study: NASA Earth Observing System (EOS)|NASA Earth Observing System Case Study]]).

### 3.11 [[Y2S1/CKS221 Software Architecture and Design#2.14 The Master Triad: Structures, Views, and Styles|Comprehensive Course Synthesis: Structures, Views, and Styles]]
- **The Master Triad**: [[Y2S1/CKS221 Software Architecture and Design#2.14 The Master Triad: Structures, Views, and Styles|Structures (reality: Module, C&C, Allocation) <===> Views (documented representations for stakeholders) <===> Styles (proven recurring design templates)]].
- **Cross-Structure Mapping**: [[Y2S1/CKS221 Software Architecture and Design#2.15 Cross-Structure Mapping: Modules, C&C, and Allocations|Static modules compile and package into runtime C&C components, which deploy onto physical allocation environments and map to organizational engineering squads]].

### 3.12 [[Y2S1/CKS221 Software Architecture and Design#3.1 Bridging Software Architecture and Software Design|Software Design Process, Context & Problem Solving]]
- **Architecture vs. Design**: [[Y2S1/CKS221 Software Architecture and Design#3.1.1 Software Architecture vs. Software Design|Design translates architectural blueprints into classes, interfaces, data models, patterns, and algorithms]].
- **Interleaved Design Model**: [[Y2S1/CKS221 Software Architecture and Design#3.1.3 General Model of the Software Design Process|Inputs (platform, requirements, data) feed four interdependent activities (architectural, interface, database, component design) with continuous feedback loops]].
- **Four-Stage Problem-Solving Cycle**: [[Y2S1/CKS221 Software Architecture and Design#3.2 General Design Concepts and Problem Solving|Set goals/constraints $\to$ Identify main problems $\to$ Find alternatives $\to$ Evaluate solutions (`i-learn` AI assistant case study)]].
- **SDLC Placement**: [[Y2S1/CKS221 Software Architecture and Design#3.4.3 Positioning Design Activities Within the SDLC|System Architectural Design executes between Planning and Analysis to lock in performance, reliability, and security before detailed analysis]].

### 3.13 [[Y2S1/CKS221 Software Architecture and Design#3.5 Software Design Principles and Fundamental Techniques|Moore's 6 Design Techniques, SOLID & Pragmatic Principles]]
- **Moore's Six Techniques (2006)**:
  1. *Abstraction*: [[Y2S1/CKS221 Software Architecture and Design#3.5.2 Technique 1: Abstraction|Removing irrelevant detail via generalisation/specialisation hierarchies (`Car` superclass $\to$ `NormalCar`, `SuvCar`, `MpvCar`)]].
  2. *Encapsulation & Information Hiding*: [[Y2S1/CKS221 Software Architecture and Design#3.5.3 Technique 2: Encapsulation and Information Hiding|Bundling state/methods and restricting visibility (`private` fields) to isolate change ripples]].
  3. *Coupling & Cohesion*: [[Y2S1/CKS221 Software Architecture and Design#3.5.4 Technique 3: Coupling and Cohesion|Maximizing intra-module functional relatedness (high cohesion) while minimizing cross-module dependencies (low coupling); anti-pattern `DownloadAndStore`]].
  4. *Decomposition & Modularisation*: [[Y2S1/CKS221 Software Architecture and Design#3.5.5 Technique 4: Decomposition and Modularisation|Partitioning complex systems (`Grabby MIS` $\to$ `HRS`, `CRS`, `AMS` $\to$ packages) for parallel team work and reuse]].
  5. *Separation of Interface & Implementation*: [[Y2S1/CKS221 Software Architecture and Design#3.5.6 Technique 5: Separation of Interface and Implementation|3-level separation (`Interface` $\to$ `ProblemDomain` $\to$ `Database`) eliminating cross-tier ripple effects]].
  6. *Sufficiency, Completeness & Primitiveness (SCP)*: [[Y2S1/CKS221 Software Architecture and Design#3.5.7 Technique 6: Sufficiency, Completeness, and Primitiveness (SCP)|Capturing sufficient domain data without redundant derived attributes (e.g., deriving `totalPay` and `age`) ]].
- **SOLID & Pragmatic Principles**: [[Y2S1/CKS221 Software Architecture and Design#3.6 SOLID Object-Oriented Design Principles|SRP, OCP, LSP, ISP, and DIP]] paired with [[Y2S1/CKS221 Software Architecture and Design#3.7 Pragmatic Software Engineering Principles: KISS, YAGNI, and DRY|KISS, YAGNI, and DRY]].

### 3.14 [[Y2S1/CKS221 Software Architecture and Design#3.8 Other Software Design Issues and Distributed Systems|Distributed Systems & The Six Systemic Design Issues]]
- **Distributed Systems**: [[Y2S1/CKS221 Software Architecture and Design#3.8.1 Distributed Systems Foundations and Examples|Collection of independent computers appearing as one coherent system; enables resource sharing, concurrency, and fault tolerance across latency/reliability constraints]].
- **Six Design Issues**:
  1. *Concurrency*: [[Y2S1/CKS221 Software Architecture and Design#3.9 Issue 1: Concurrency|UML Activity fork nodes, C&C runtime views, and timed sequence constraints (`CRS` 2-min transaction / 30-sec payment callback)]].
  2. *Control & Events*: [[Y2S1/CKS221 Software Architecture and Design#3.10 Issue 2: Control and Handling of Events|External user events vs. temporal date-triggered transitions modeled via UML State Machine diagrams (`In Process` $\to$ `Rented` $\to$ `Available`)]].
  3. *Distribution of Components*: [[Y2S1/CKS221 Software Architecture and Design#3.11 Issue 3: Distribution of Components|Reusable libraries/components, ORB middleware (`X-Rent` Johor/KL/Langkawi), and multitasking logical processors vs. multi-processor real-time systems]].
  4. *Error & Exception Handling*: [[Y2S1/CKS221 Software Architecture and Design#3.12 Issue 4: Error and Exception Handling|Informative messages with next actions covering user action failures, software failures, and field type/constraint violations]].
  5. *Interaction & Presentation*: [[Y2S1/CKS221 Software Architecture and Design#3.13 Issue 5: Interaction and Presentation|Dialogue metaphor and Bennett et al.'s 4 characteristics (Consistency, Appropriate User Support, Adequate Feedback, Minimal User Input)]].
  6. *Data Persistence*: [[Y2S1/CKS221 Software Architecture and Design#3.14 Issue 6: Data Persistence|Persistent DB records vs. volatile RAM calculations; space vs. execution-time trade-off linked to primitiveness]].

### 3.15 [[Y2S1/CKS221 Software Architecture and Design#4.1 Software Quality, Quality Attributes, and Quality Models|Quality Models & Quality Evaluation Techniques]]
- **Attributes, Requirements & Models**: [[Y2S1/CKS221 Software Architecture and Design#4.1.1 Quality Attributes (WHAT?) vs. Quality Requirements (HOW?)|Objective measurable attributes vs. acceptable target values]]; [[Y2S1/CKS221 Software Architecture and Design#4.1.2 Survey of Classical and Standard Quality Models|McCall, Boehm, ISO/IEC 9126-1:2001, and Moore's 3-category Quality Model]] applied to X-Rent CRS.
- **Evaluation Triad**:
  - *Design Reviews (SDR)*: [[Y2S1/CKS221 Software Architecture and Design#4.3 Technique A: Software Design Reviews (SDR)|Formality hierarchy from Informal Review (XP) and Walkthroughs (Requirements, Design, Code, Test Plan) to Technical Reviews and formal Inspections with Log Forms]].
  - *Static Analysis*: [[Y2S1/CKS221 Software Architecture and Design#4.4 Technique B: Static Analysis|Non-executable checking (compilers, ESLint, SonarQube, Pylint, SAST) via normalized syntax trees executed **before** manual reviews]].
  - *Simulation & Prototyping*: [[Y2S1/CKS221 Software Architecture and Design#4.5 Technique C: Simulation and Prototyping|Dynamic behavioral simulation for critical systems vs. evolutionary and throw-away prototyping (Sketch $\to$ Paper $\to$ Digital Mockup $\to$ Working Prototype)]].

### 3.16 [[Y2S1/CKS221 Software Architecture and Design#4.6 Humanising Interfaces in Design (Social Cues, Culture, and Care)|Humanising Interfaces: Social Cues, Culture & Care]]
- **Theoretical Basis**: [[Y2S1/CKS221 Software Architecture and Design#4.6.2 Pillar 1: Social Cues in User Interfaces|CASA (Nass et al.) to MASA (Lombard & Xu) across anthropomorphic design (Ask Bo), conversational language (Maybank), emotional design (ZUS Catch), and empathetic feedback (GrabFood)]].
- **Cultural Interaction**: [[Y2S1/CKS221 Software Architecture and Design#4.6.3 Pillar 2: Culture in Interaction|Hall's High- vs. Low-Context communication (Shopee MY vs. LinkedIn), Hofstede's Power Distance (Mentimeter/Zoom) and Uncertainty Avoidance (Apple minimalism vs. Taobao maximalism), seasonality, and honorifics]].
- **Care via Nielsen's Heuristics**: [[Y2S1/CKS221 Software Architecture and Design#4.6.4 Pillar 3: Care in Design via Nielsen's 10 Usability Heuristics|Mapping Nielsen's 10 Usability Heuristics across Accessibility, Privacy, and Safety]].

### 3.17 [[Y2S1/CKS221 Software Architecture and Design#4.8 Size-Related Metrics: Lines of Code (LOC) and Function Points (FP)|Software Design Measures: Size-Related Metrics (LOC & FP)]]
- **Code Size Variants**: [[Y2S1/CKS221 Software Architecture and Design#4.8.1 Lines of Code (LOC) and Code-Size Variants|Bytes, Lines, physical LOC (excluding comments/blanks), eLOC, and LLOC; exact LOC requires finished code]].
- **Function Points (Albrecht, 1981 / IFPUG)**: [[Y2S1/CKS221 Software Architecture and Design#4.8.2 Function Points (FP): Concept and Architecture|Design-time size estimation across 5 components (`EI`, `EO`, `EQ`, `ILF`, `EIF`) weighted via `RET`, `DET`, and `FUR`]]; $\text{VAF} = 0.65 + [\sum_{i=1}^{14} C_i / 100]$, $\text{FP} = \text{UFP} \times \text{VAF}$ driving effort, schedule, and cost estimation.

### 3.18 [[Y2S1/CKS221 Software Architecture and Design#4.9 Complexity Metrics: Cyclomatic Complexity (CC) and Extended CC (ECC)|Complexity Metrics: Cyclomatic Complexity, ECC & OO Suite]]
- **McCabe's Cyclomatic Complexity (1976)**: [[Y2S1/CKS221 Software Architecture and Design#4.9.2 McCabe's Cyclomatic Complexity (CC)|$V(G) = e - n + 2$ over Control Flow Graphs; determines minimum path-coverage test cases and risk tiers ($<20$ low/moderate, $20$–$50$ complex, $>50$ very high)]].
- **Myers' Extended CC (1977)**: [[Y2S1/CKS221 Software Architecture and Design#4.9.4 Extended Cyclomatic Complexity (ECC)|$eV(G) = P_e + 1$ weighting compound Boolean predicates (`AND`/`OR`)]].
- **Object-Oriented Complexity Suite (Pezzè & Young, 2008)**: [[Y2S1/CKS221 Software Architecture and Design#4.10 Object-Oriented Complexity Metrics (Pezzè & Young, 2008)|`WMC`, `DIT`, `NOC`, `RFC`, `CBO`, and `LCOM`]].

### 3.19 [[Y2S1/CKS221 Software Architecture and Design#5.1 Foundations of Models and Standard Design Notations|Software Design Notations: Models & Structural (Static) Views]]
- **Models & Abstraction Spectrum**: [[Y2S1/CKS221 Software Architecture and Design#5.1.3 Reality, Models, and the Expressive-to-Informal Spectrum|Models abstract reality via modeling notations and textual specs, spanning informal package diagrams, expressive UML class models, and formal math specifications]].
- **Class & Object Diagrams**: [[Y2S1/CKS221 Software Architecture and Design#5.2 Class and Object Diagrams|Class diagrams specify attributes, operations, visibility (`+`/`-`/`#`), and relationships (generalization, association, aggregation vs. composition, dependency), while Object diagrams capture instance snapshots acting as test cases]].
- **Component & Deployment Diagrams**: [[Y2S1/CKS221 Software Architecture and Design#5.3 Component Diagrams|Component diagrams bind compiled artifacts via `«manifest»` dependencies and provided/required interfaces]]; [[Y2S1/CKS221 Software Architecture and Design#5.4 Deployment Diagrams|Deployment diagrams map executable artifacts onto physical/OS nodes]].
- **CRC Cards & ERDs**: [[Y2S1/CKS221 Software Architecture and Design#5.5 Class Responsibility Collaborator (CRC) Cards|15 cm $\times$ 8 cm CRC index cards capture Class, Responsibilities, and Collaborators during OO workshops]]; [[Y2S1/CKS221 Software Architecture and Design#5.6 Entity-Relationship Diagrams (ERD)|ERDs model persistent data entities, verb relationships, and business-rule multiplicities (`1..*`, `1..5`) for structured systems]].

### 3.20 [[Y2S1/CKS221 Software Architecture and Design#5.7 Activity Diagrams|Behavioural (Dynamic) Design Notations & Paradigm Selection]]
- **Control Flow & Object Interaction**: [[Y2S1/CKS221 Software Architecture and Design#5.7 Activity Diagrams|Activity diagrams model conditional/loop control flows]]; [[Y2S1/CKS221 Software Architecture and Design#5.8 Collaboration (Communication) Diagrams|Collaboration diagrams emphasize structural links and numbered messages]]; [[Y2S1/CKS221 Software Architecture and Design#5.9 Sequence Diagrams|Sequence diagrams emphasize vertical time-ordering of messages across analysis and design]].
- **State Machines**: [[Y2S1/CKS221 Software Architecture and Design#5.10 State Transition and State-Chart Diagrams|State-chart diagrams track state changes, guard conditions, and triggers, omitting activities that do not alter object state]].
- **Data Flow Diagrams (DFDs) & Decision Tables**: [[Y2S1/CKS221 Software Architecture and Design#5.11 Data Flow Diagrams (DFD)|DFDs model structured data pipelines across Context, Level 0, and Level 1 abstractions under the rule that every flow must start or end at a process]]; [[Y2S1/CKS221 Software Architecture and Design#5.12 Decision Tables and Diagrams|Decision tables map binary conditions (`Y`/`N`) across rule columns to triggered actions (`X`)]].
- **Paradigm & SDLC Alignment**: [[Y2S1/CKS221 Software Architecture and Design#5.13 Master Summary: Static vs. Dynamic Design Notations|Classifies all 11 static and dynamic notations across Structured (`S`) vs. OO (`O`) paradigms, UML 2.0 membership, and Analysis (`A`) vs. Design (`D`) stages]].

---

## 4. 🔄 [[Y2S1/CKS222 Software Process and Life Cycle|CKS222: Software Process and Life Cycle]]

Focuses on the empirical discipline of software engineering, descriptive process modeling methodologies, lifecycle models, verification vs validation, and quantitative project governance using Earned Value Management (EVM) Triads and Monte Carlo risk simulations.

```mermaid
flowchart LR
    Inputs["Requirements & Business Scope"] --> BigFive["The Big 5 Engineering Activities<br/>(Requirements, Architecture, Implementation, Testing, Maintenance)"]
    BigFive --> Governance["Quantitative Governance & Auditing<br/>(EVM Triads, A-SPSRI 22 Scope Elements, Monte Carlo Simulations)"]
    Governance --> VerifiedDelivery["Verified, High-Assurance Software Deliverables"]
```

### 4.1 [[Y2S1/CKS222 Software Process and Life Cycle#1.2 Software Engineering Foundations and Industry Reality|Software Process Foundations & Failure Dynamics]]
- **Formal Definition (ISO/IEC/IEEE 24765)**: [[Y2S1/CKS222 Software Process and Life Cycle#1.2.1 The ISO/IEC/IEEE 24765:2017 Standard Definition|Systematic application of scientific and technological knowledge, methods, and experience to software design, implementation, testing, and documentation]].
- **The CHAOS Failure Findings**: [[Y2S1/CKS222 Software Process and Life Cycle#1.2.2 Empirical Evidence: The Standish Group CHAOS Report|Over 25,000 projects studied; general failure rates 17%-22%, with 40%-50% challenged]]. Large Waterfall projects suffer a **42% total cancellation rate** due to requirements volatility, contrasted with 23% in Agile.
- **Socio-Technical Dimension**: [[Y2S1/CKS222 Software Process and Life Cycle#1.2.3 Software Development as a Team-Centric Social Activity|Primacy of trust, psychological safety, and interpersonal soft skills over raw syntax proficiency]].

### 4.2 [[Y2S1/CKS222 Software Process and Life Cycle#1.7 Classical Prescriptive Lifecycle Process Models|Lifecycle Models: Waterfall to Agile]]
- **Royce Waterfall (1970)**: [[Y2S1/CKS222 Software Process and Life Cycle#1.7.1 Winston Royce's Waterfall Model (1970)|Linear sequential execution; late defect discovery and catastrophic vulnerability to requirements volatility]].
- **Basili Iterative Enhancement (1975)**: [[Y2S1/CKS222 Software Process and Life Cycle#1.7.2 Basili and Turner's Iterative Enhancement Model (1975)|Pioneered multi-pass evolutionary increments]].
- **Boehm Spiral Model (1986)**: [[Y2S1/CKS222 Software Process and Life Cycle#1.7.3 Barry Boehm's Spiral Model (1986)|Risk-driven cyclic model combining prototyping with milestone gates]].
- **Agile & Scrum**: [[Y2S1/CKS222 Software Process and Life Cycle#4.2 The Scrum Framework|Cross-functional self-organizing teams, 2-4 week sprints, sprint backlog, daily scrums, and inspect-and-adapt retrospectives]].

### 4.3 [[Y2S1/CKS222 Software Process and Life Cycle#2.2 Descriptive Process Modeling Approach|Descriptive Process Modeling (The 8-Step Methodology)]]
- **Set-up Phase**:
  1. *Step 1*: [[Y2S1/CKS222 Software Process and Life Cycle#2.2.1 Step 1 Stating Explicit Objectives and Scope|Stating explicit objectives and scope]].
  2. *Step 2*: [[Y2S1/CKS222 Software Process and Life Cycle#2.2.3 Step 2 Defining the Process Schema|Defining the process schema (activities, artifacts, roles, resources)]].
  3. *Step 3*: [[Y2S1/CKS222 Software Process and Life Cycle#2.2.4 Step 3 Selecting Process Modeling Formalisms|Selecting formalisms (Role-Activity Diagrams, Petri nets, BPMN)]].
  4. *Step 4*: [[Y2S1/CKS222 Software Process and Life Cycle#2.2 Descriptive Process Modeling Approach|Information gathering and elicitation planning]].
- **Execution & Consolidation Phase**:
  5. *Step 5*: [[Y2S1/CKS222 Software Process and Life Cycle#2.2.5 Step 5 Process Elicitation Techniques and Best Practices|Process elicitation (interviews, observation, artifact inspection)]].
  6. *Step 6*: [[Y2S1/CKS222 Software Process and Life Cycle#2.2.7 Multi-View Modeling and Systematic View Integration|Multi-view modeling and reconciliation of discrepancies]].
  7. *Step 7*: [[Y2S1/CKS222 Software Process and Life Cycle#2.2.6 Step 7 Process Model Analysis and Defect Detection|Process model analysis (consistency and defect checks)]].
  8. *Step 8*: [[Y2S1/CKS222 Software Process and Life Cycle#2.6 Tool Authoring and Process Variability with EPF Composer|Packaging, release, and continuous process maintenance via MVP-L, SPEM 2.0, and EPF Composer]].

### 4.4 [[Y2S1/CKS222 Software Process and Life Cycle#3.1 The Software Product Lifecycle Across Five Key SDLC Stages|The Big 5 Lifecycle Activities & V&V]]
- **Requirements Engineering**: [[Y2S1/CKS222 Software Process and Life Cycle#3.1.1 Requirements Elicitation and Stakeholder Dimensions|Managing the Three Cognitive Dilemmas: tacit knowledge, volatile desires, and linguistic translation ambiguities]].
- **Software Architecture & UML**: [[Y2S1/CKS222 Software Process and Life Cycle#3.1.2 Design Modeling with UML Architecture Diagrams|Balancing completeness against cognitive load; avoiding UML detail bloat]].
- **Component-Based Construction**: [[Y2S1/CKS222 Software Process and Life Cycle#3.1.3 Code Implementation and Reusable Components|Maximizing reuse of commercial components while supporting developer autonomy]].
- **Verification vs. Validation (V&V)**:
  - *Verification*: [[Y2S1/CKS222 Software Process and Life Cycle#3.1.4 Verification and Validation Testing|"Are we building the product right?" (Conformance to specifications)]].
  - *Validation*: [[Y2S1/CKS222 Software Process and Life Cycle#3.1.4 Verification and Validation Testing|"Are we building the right product?" (Fulfilling true user operational needs)]].
- **Software Evolution & Lehman's Laws**: [[Y2S1/CKS222 Software Process and Life Cycle#3.1.5 Maintenance, Technical Debt, and Code Refactoring|Continuous change (Law I) and increasing complexity (Law II) unless actively refactored]].

### 4.5 [[Y2S1/CKS222 Software Process and Life Cycle#3.4 Advanced Quantitative Project Auditing: EVM, Earned Schedule, and EVM Triads|Quantitative Project Governance: EVM Triads & A-SPSRI]]
- **Traditional EVM Blind Spot**: [[Y2S1/CKS222 Software Process and Life Cycle#3.4.2 Agile Earned Schedule and Late-Stage Metric Collapse|Traditional EVM ($PV, EV, AC, CPI, SPI$) measures financial expenditure and task progress, but is blind to unmanaged scope creep and unstable requirements]].
- **EVM Triads**: Joint evaluation across three parameters:
  $$\text{EVM Triad} = \left( x\%, S_{xj}, C_{xj} \right)$$
  - $x\%$: Physical completion milestone.
  - $S_{xj}$: Scope completeness score measured via the **Agile Software Project Scope Rating Index (A-SPSRI)** across 22 critical elements (Bucket 1: Requirements; Bucket 2: Architecture; Bucket 3: Verification Readiness).
  - $C_{xj}$: Accumulated financial expenditure.
- **Monte Carlo Simulations**: [[Y2S1/CKS222 Software Process and Life Cycle#3.4.4 EVM Triads, A-SPSRI Scope Scoring, and Monte Carlo Forecasting|Generates joint probability distributions to forecast project cost overruns ($P_{c90}$) and delivery dates before construction begins]].

### 4.6 [[Y2S1/CKS222 Software Process and Life Cycle#Chapter 4: Agile and Lean Development Processes|Agile & Lean Methodologies, XP, and Continuous Security]]
- **Agile Philosophy & Industrial Adoption**: [[Y2S1/CKS222 Software Process and Life Cycle#4.1 The Agile Philosophy and Industrial Adoption|Four core values of the Agile Manifesto; HP empirical survey of 601 organizations demonstrating 54% collaboration boost, 52% software quality rise, and 42% cost reduction]].
- **The Scrum Framework**:
  - *Empiricism & Cadence*: [[Y2S1/CKS222 Software Process and Life Cycle#4.2.1 Sprint Iterations and Empirical Process Control|Transparency, inspection, and adaptation; 2-to-4 week timeboxed Sprints defeating the planning fallacy]].
  - *Core Roles*: [[Y2S1/CKS222 Software Process and Life Cycle#4.2.2 Core Scrum Roles|Product Owner (value & backlog owner), Scrum Master (process coach & obstacle remover), Developers (usable Increment creators)]].
  - *Events & Artifacts*: [[Y2S1/CKS222 Software Process and Life Cycle#4.2.3 The Five Structured Scrum Events|Sprint Planning, Daily Scrum (15-min), Sprint Review, Retrospective; Product Backlog, Sprint Backlog, Product Increment]].
- **Agile Requirements & Definition of Done**:
  - *User Stories & The 3 Cs*: [[Y2S1/CKS222 Software Process and Life Cycle#4.3.1 User Story Templates and the Three Cs|Canonical user story template; Ron Jeffries' Card, Conversation, and Confirmation]].
  - *The INVEST Framework*: [[Y2S1/CKS222 Software Process and Life Cycle#4.3.2 The INVEST Quality Framework|Independent, Negotiable, Valuable, Estimable, Small, Testable requirements standards]].
  - *Definition of Done (DoD)*: [[Y2S1/CKS222 Software Process and Life Cycle#4.3.3 Given-When-Then Acceptance Criteria and Definition of Done|Given-When-Then criteria; three mandatory layers: Story acceptance, process/code review compliance, and absolute integration/regression verification]].
- **Extreme Programming (XP)**:
  - *Feedback Loops & Refactoring*: [[Y2S1/CKS222 Software Process and Life Cycle#4.4.1 XP Philosophy and Twin-Track Feedback Loops|Weekly user story cycles and quarterly strategic theme cycles; continuous architecture refactoring replacing upfront design phases]].
  - *Social Practices*: [[Y2S1/CKS222 Software Process and Life Cycle#4.4.2 Primary Social Practices in Co-located Teams|Sit Together (co-location), Whole Team (cross-functional), informative workspaces with project slack]].
  - *Defect Prevention Triad*: [[Y2S1/CKS222 Software Process and Life Cycle#4.4.3 Advanced Technical Coding Practices|Test-Driven Development (TDD: Red-Green-Refactor), Pair Programming (Driver/Navigator), and Continuous Integration with the 10-Minute Build mandate]].
- **Lean Software Development & Waste Elimination**:
  - *Lean Philosophy*: [[Y2S1/CKS222 Software Process and Life Cycle#4.5.1 Lean Philosophy, Core Capabilities, and Standardization|Adapted from Toyota Production System (TPS); 4 core organizational capabilities and proactive standardization]].
  - *The 3 Software Wastes (Muda)*: [[Y2S1/CKS222 Software Process and Life Cycle#4.5.2 Eliminating the Three Major Software Wastes|Defects & Rework (production bugs cost 80% more), Overproduction/Gold Plating (bloated unrequested features), and Waiting/Handoff friction]].
- **Integrating Security: SDL-Agile & OWASP SAMM**:
  - *Microsoft SDL-Agile*: [[Y2S1/CKS222 Software Process and Life Cycle#4.6.2 SDL-Agile Structured Project Timelines|Reconciles security rigor with agile speed via One-Time kickoff tasks, Every-Sprint mandatory automated SAST/threat modeling, and rotating Bucket requirements (Planning, Design, Verification); embedded Security Champions]].
  - *OWASP SAMM*: [[Y2S1/CKS222 Software Process and Life Cycle#4.6.3 OWASP Software Assurance Maturity Model|Assesses security posture across 5 business functions (Governance, Design, Implementation, Verification, Operations) across 3 maturity levels (Initial, Defined, Optimizing)]].

### 4.7 [[Y2S1/CKS222 Software Process and Life Cycle#Chapter 5: Software Process Methodologies (Part 1)|Prescriptive & Early Evolutionary Methodologies]]
- **Prescriptive Checkpoint Governance**: [[Y2S1/CKS222 Software Process and Life Cycle#5.1.2 Traditional Prescriptive Lifecycles: Strengths and Limitations|Stage-gate architecture bounding activities by defined inputs, standard task sets, formal work products, and verified exit criteria]]; essential for contractual and regulatory compliance (ECSS Standards, IEC 61508, IEC 62304, ISO 26262).
- **Royce Waterfall Architecture (1970)**: [[Y2S1/CKS222 Software Process and Life Cycle#5.2.1 Royce's Original 1970 Waterfall Model|Sequential progression from requirements to operations]]; [[Y2S1/CKS222 Software Process and Life Cycle#5.2.2 Waterfall Trade-offs and Architectural Risks|Royce explicitly debunked single-pass linear models, incorporating adjacent feedback loops, warning against catastrophic multi-phase backtracking, and mandating preliminary pilot prototyping]].
- **Symmetrical V-Model & Verification Mapping**:
  - *Symmetrical Architecture & Parallel Test Engineering*: [[Y2S1/CKS222 Software Process and Life Cycle#5.2.3 The V-Model: Symmetrical Design-to-Testing Mapping|Pairs constructive design activities on the left branch with analytical verification phases on the right branch, drafting test plans concurrently with design (Requirements <-> Acceptance, Architecture <-> Integration, Detailed Design <-> Unit)]].
- **Rapid Prototyping & RAD Execution**:
  - *Prototyping Engine*: [[Y2S1/CKS222 Software Process and Life Cycle#5.3.1 Throwaway Prototyping and Fidelity Spectra|Continuum from low-fidelity paper wireframes to high-fidelity executable pilots driven by the 3-step iterative prototyping loop and think-aloud protocols]].
  - *The Prototyping Illusion*: [[Y2S1/CKS222 Software Process and Life Cycle#5.3.2 The Prototyping Illusion and Nonfunctional Quality Risks|Surface polish triggers management 'Ship It' pressure, resulting in unmaintainable technical debt and bypassed nonfunctional constraints (reliability, security, performance)]].
  - *Rapid Application Development (RAD)*: [[Y2S1/CKS222 Software Process and Life Cycle#5.3.3 Rapid Application Development (RAD)|James Martin's 4-phase model (Requirements Planning/JAD $\rightarrow$ User Design $\rightarrow$ Construction $\rightarrow$ Cutover) constrained by rigid 60-to-90-day timeboxes, CASE tooling, and massive component reuse]].
- **Evolutionary vs. Modular Staged Paradigms**:
  - *Iterative Enhancement*: [[Y2S1/CKS222 Software Process and Life Cycle#5.4.1 Basili and Turner's Iterative Enhancement Model (1975)|Basili & Turner's lifecycle initiating with an executable functional kernel, expanding via planned local waterfall cycles]], coupled with [[Y2S1/CKS222 Software Process and Life Cycle#5.4.2 Iterative Enhancement: Advantages vs. Architectural Challenges|mandatory architectural consolidation phases]] to refactor interfaces and prevent structural decay.
  - *Incremental Delivery*: [[Y2S1/CKS222 Software Process and Life Cycle#5.4.3 The Incremental Model: Requirements-Based Modular Partitioning|Deconstructs system scope upfront into fixed functional modules (Module A, B, C) delivered sequentially as production-ready increments]].
  - *Component-Based Development (CBD)*: [[Y2S1/CKS222 Software Process and Life Cycle#5.4.4 Component-Based Development (CBD)|Assembles pre-engineered software assets via standardized interface contracts]].
- **Governance, RACI Modeling & Conformance Audits**:
  - *RACI Matrix*: [[Y2S1/CKS222 Software Process and Life Cycle#5.5.1 Role Specialization and RACI Responsibility Matrices|Structures specialized engineering profiles (Architect, SQA, Developer, Tester) with a strict 'Single Accountable' rule to eliminate plausible deniability]].
  - *Process Conformance Audits*: [[Y2S1/CKS222 Software Process and Life Cycle#5.5.2 Process Conformance Audits and Quality Gate Checklists|Independent SQA audits executed every 3 months against the Electronic Process Guide (EPG) verifying traceability, peer reviews, baselining, and exit criteria]].
- **Process Tailoring & Defect Economics**:
  - *Münch's 4 Ps Framework*: [[Y2S1/CKS222 Software Process and Life Cycle#5.5.3 Strategic Process Tailoring: Münch's 4 Ps|Systematic customization across Problem (complexity), Project (budget/schedule), People (skills/culture), and Product (criticality/reliability)]].
  - *Exponential Defect Multiplier Curve*: [[Y2S1/CKS222 Software Process and Life Cycle#5.6.1 Exponential Cost of Defect Correction Across the SDLC|Boehm's cost escalation curve ($C(t) \propto k^t$): Inception ($1\times$), Coding ($10\times-15\times$), Production ($100\times-1000\times$); illustrated by the \$125 million NASA Mars Climate Orbiter unit mismatch disaster]].
  - *DocVault Case Study*: [[Y2S1/CKS222 Software Process and Life Cycle#5.6.2 Case Study: DocVault Mitigates Defect Slippage|Stabilized defect leakage with a 20% reduction in slippage by moving from ad-hoc chaos to parallel test engineering]].

### 4.8 [[Y2S1/CKS222 Software Process and Life Cycle#Chapter 6: Software Process Methodologies (Part 2) — Evolutionary, Formal, and Continuous Paradigms|Evolutionary, Formal, and Continuous Software Process Methodologies]]
- **Boehm's Risk-Driven Spiral Model & Theory W**:
  - *Four Iterative Quadrants*: [[Y2S1/CKS222 Software Process and Life Cycle#6.1.1 Boehm's 1986 Spiral Model and Its Four Quadrants|Every outward cycle navigates Plan (determine objectives/alternatives/constraints), Analyze (evaluate alternatives, identify/resolve risks), Engineering (develop/verify product increment), and Next Phase (review & plan next spiral)]].
  - *Theory W & Win-Win Negotiation*: [[Y2S1/CKS222 Software Process and Life Cycle#6.1.2 The Win-Win Spiral Model and Theory W|"Making every key stakeholder a winner"; reconciles conflicting customer goals (low cost, high features) and developer goals (stable tech, solid margins) through collaborative negotiation]].
  - *Three Anchor Milestones*: [[Y2S1/CKS222 Software Process and Life Cycle#6.1.3 The Three Anchor Milestones (LCO, LCA, IOC)|LCO (Life-Cycle Objectives: scope & feasibility concurrence), LCA (Life-Cycle Architecture: validated executable architecture baseline eliminating technical risks), and IOC (Initial Operational Capability: deployment-state software & verified operational readiness)]].
- **Incremental Commitment Spiral Model (ICSM)**:
  - *Concurrent Engineering & Four Exit Gates*: [[Y2S1/CKS222 Software Process and Life Cycle#6.2.1 Concurrent Engineering, Evidence-Based Reviews, and the Four Exit Gates|Concurrently evaluates hardware, software, human factors, and business economics via evidence-based reviews across Green (Proceed), Fast-Track (Skip), Yellow (Re-evaluate), and Red (Terminate) gates]].
  - *Roulette vs. Blackjack Analogy*: [[Y2S1/CKS222 Software Process and Life Cycle#6.2.2 Commitment Risk Analogy: Roulette vs. Blackjack|Roulette places total development budget upfront on an unproven architecture; Blackjack commits small fractional bets, inspects empirical evidence, and exercises early bailout options to preserve capital]].
- **Cleanroom Software Engineering**:
  - *Mathematical Correctness Proofs & Symmetrical Split*: [[Y2S1/CKS222 Software Process and Life Cycle#6.3.1 Mathematical Correctness Proofs and the Symmetrical Process Split|Harlan Mills et al. (1987); Development Team proves correctness over Finite Program Functions without executing code, strictly separated from the Certification Team]].
  - *Statistical Testing via Markov Usage Models*: [[Y2S1/CKS222 Software Process and Life Cycle#6.3.2 Statistical Testing and Markov Chain Usage Models|Operational profiles and Markov chain state transition models automatically generate realistic test suites mirroring actual operational density; certifies Mean Time to Failure (MTTF)]].
  - *Industrial Evaluation*: [[Y2S1/CKS222 Software Process and Life Cycle#6.3.3 Quality Achievements vs. Industrial Scalability Barriers|Unmatched defect reduction countered by discrete math skill scarcity, requirements document explosion, and limited scalability (100k-400k LOC)]].
- **The Unified Process (UP)**:
  - *Three Architectural Pillars*: [[Y2S1/CKS222 Software Process and Life Cycle#6.4.1 Core Principles: Use-Case Driven, Architecture-Centric, and Iterative|Jacobson, Booch, Rumbaugh (1999); Use-Case Driven (function), Architecture-Centric (form co-engineered in parallel), and Iterative & Incremental]].
  - *Four Core Phases & Milestones*: [[Y2S1/CKS222 Software Process and Life Cycle#6.4.2 The Four Sequential UP Phases and Deliverable Milestones|Inception (LCO), Elaboration (LCA), Construction (IOC), and Transition (Full Product Release)]].
  - *Dynamic Workflow Effort Intensity*: [[Y2S1/CKS222 Software Process and Life Cycle#6.4.3 Concurrent Core Process Workflows and Dynamic Effort Intensity|Five core disciplines (Requirements, Analysis, Design, Implementation, Test) active concurrently in every iteration with dynamic effort shifts across phases]].
- **Scaled Agile & Extreme Programming (XP)**:
  - *Dual Nested Planning Loops*: [[Y2S1/CKS222 Software Process and Life Cycle#6.5.1 XP Dual Nested Iterative Cycles|Kent Beck; Quarterly Theme Cycle for strategic release foresight and Weekly Story Cycle for 1-to-3-day task execution]].
  - *Social & Sustainable Execution*: [[Y2S1/CKS222 Software Process and Life Cycle#6.5.2 XP Social and Workspace Practices|Co-located workspace (Sit Together, Informative Workspace), cross-functional Whole Team, and sustainable pace with sprint slack]].
  - *Core Engineering Disciplines*: [[Y2S1/CKS222 Software Process and Life Cycle#6.5.3 XP Engineering Practices for Code-Level Technical Excellence|Pair Programming, Test-First TDD, Continuous Integration with 10-minute builds, and Incremental Design via continuous refactoring]].
  - *Enterprise Scaling*: [[Y2S1/CKS222 Software Process and Life Cycle#6.5.4 Scaling Agility: Industrial XP, Architected Agile, and Scrum-of-Scrums|Industrial XP (business-aligned roles), Architected Agile (formal upfront component/interface design + XP loops), and Scrum-of-Scrums (~100 people)]].
- **DevOps & Site Reliability Engineering (SRE)**:
  - *DevOps Culture & CI/CD Loop*: [[Y2S1/CKS222 Software Process and Life Cycle#6.6.1 DevOps Culture and the Continuous CI/CD Lifecycle Loop|Unifies Development and Operations across the 8-phase loop (Plan $\rightarrow$ Code $\rightarrow$ Build $\rightarrow$ Test $\rightarrow$ Release $\rightarrow$ Deploy $\rightarrow$ Operate $\rightarrow$ Monitor)]].
  - *SRE & Error Budget Release Governance*: [[Y2S1/CKS222 Software Process and Life Cycle#6.6.2 Site Reliability Engineering (SRE) vs. DevOps Philosophy|Google's quantitative engineering discipline regulating systems via SLIs, SLOs, and Error Budgets ($\text{Error Budget} = 100\% - \text{SLO}$)]].
- **Multi-Release Reliability Modeling**:
  - *NHPP & GMWD Stochastic Modeling*: [[Y2S1/CKS222 Software Process and Life Cycle#6.7.1 Non-Homogeneous Poisson Process (NHPP) and GMWD Failure Distribution|Stochastic failure counting process modeling decreasing failure intensity using Generalized Modified Weibull Distribution]].
  - *Cascading Defect Accumulation*: [[Y2S1/CKS222 Software Process and Life Cycle#6.7.2 Mathematical Formulation of Successive Release Fault Removal|Release 1: $u_1(t) = \Lambda_1 \cdot F_1(t)$; Release 2: $u_2(t) = (\Lambda_2 + (\Lambda_1 - u_1(t))) \cdot F_2(t)$; General Release $i$: $u_i(t) = (\Lambda_i + (\Lambda_{i-1} - u_{i-1}(t))) \cdot F_i(t)$]].

### 4.9 [[Y2S1/CKS222 Software Process and Life Cycle#Chapter 7: Governance, Standards, Process Deployment, and Software Process Improvement|International Life Cycle Standards, Safety-Critical Regulations & SPI Governance]]
- **ISO/IEC 12207:2008 Standard**: [[Y2S1/CKS222 Software Process and Life Cycle#7.2.2 Core Process Groups of ISO/IEC 12207:2008|44 distinct lifecycle processes organized across 7 logical process groups (4 System Context groups: Agreement, Organizational Project-Enabling, Project, Technical; 3 Software-Specific groups: Implementation, Support, Reuse)]].
- **Safety-Critical Regulations**: [[Y2S1/CKS222 Software Process and Life Cycle#7.3.1 IEC 61508: Functional Safety Paradigm and Governance Tasks|IEC 61508 (EUC, E/E/PE, Safety Plan, Controlled Docs, Safety SCM, SIL 1-4 via FMEA/FTA/HAZOP)]], [[Y2S1/CKS222 Software Process and Life Cycle#7.3.4 ISO 26262: Automotive Road Vehicles and ASIL Classification|ISO 26262 (10-part automotive architecture, ASIL A-D via Severity/Exposure/Controllability)]], and [[Y2S1/CKS222 Software Process and Life Cycle#7.3.5 IEC 62304: Medical Device Software Lifecycles and Standards Landscape|IEC 62304 (medical device SW lifecycle, post-delivery maintenance, ISO 14971 risk management & SOUP)]].
- **Process Guidance & Deployment**: [[Y2S1/CKS222 Software Process and Life Cycle#7.4.1 Process Handbooks vs. Electronic Process Guides|Process Handbooks (static auditable manuals) vs. EPGs (interactive intranet portals compiled via EPF Composer)]]; [[Y2S1/CKS222 Software Process and Life Cycle#7.4.2 Process Deployment Pipeline and Quality Gate 1|Quality Gate 1 validates Documentation, Education & Tools, and Feedback Loops prior to piloting]].
- **Continuous SPI & Goal Measurement**: [[Y2S1/CKS222 Software Process and Life Cycle#7.6.1 Quality Improvement Paradigm and Dual Learning Loops|Basili's 6-step QIP decoupled via the Experience Factory]]; [[Y2S1/CKS222 Software Process and Life Cycle#7.7.1 Goal-Question-Metric Paradigm and Goal Definition Template|GQM 5-part template]] and [[Y2S1/CKS222 Software Process and Life Cycle#7.7.2 Balanced Scorecard and the GQM+Strategies Grid Approach|GQM+Strategies Grid linking Balanced Scorecard goals to project metrics]].
- **Outsourced GSD Human Factors (AHP)**: [[Y2S1/CKS222 Software Process and Life Cycle#7.8.2 AHP Prioritization of HR Success Factors in Outsourced GSD|Analytic Hierarchy Process (AHP) prioritizes 13 HR factors across Procurement, Organization (3Cs, BTK), Reliance, and Quality clusters]].

### 4.10 [[Y2S1/CKS222 Software Process and Life Cycle#Chapter 8: Software Process Assessment and Capability Evaluation|Software Process Assessment and Capability Evaluation]]
- **Assessment vs. Audit vs. Appraisal**: [[Y2S1/CKS222 Software Process and Life Cycle#8.2 Conceptual Taxonomy: Assessment vs. Audit vs. Appraisal|Assessment (constructive internal improvement), Audit (external regulatory/contractual compliance), and Appraisal (formal benchmarking via SCAMPI)]].
- **ISO/IEC 33000 (SPICE) 2D Architecture**: [[Y2S1/CKS222 Software Process and Life Cycle#8.3.1 Two-Dimensional Architecture: PRM vs. PAM|Separates Process Dimension (PRM: WHAT is evaluated, e.g., ISO/IEC 12207) from Capability Dimension (PAM: HOW capability is measured across Levels 0 to 5 via PA 1.1 to PA 5.2)]].
- **N-P-L-F Rating & Step-Up Rule**: [[Y2S1/CKS222 Software Process and Life Cycle#8.3.4 The N-P-L-F Rating Scale and Step-Up Rules|Four-point scale (N: 0-15%, P: >15-50%, L: >50-85%, F: >85-100%); reaching Level N requires all Level N-1 PAs rated Fully (F) and Level N PAs at least Largely (L)]].
- **CMMI SCAMPI & Evidence Triangulation**: [[Y2S1/CKS222 Software Process and Life Cycle#8.4.1 SCAMPI Classes A, B, and C Comparison|Class A (benchmark, 2-3 weeks), Class B (diagnostic, 1 week), Class C (quick check, 1-2 days)]]; [[Y2S1/CKS222 Software Process and Life Cycle#8.4.2 SCAMPI Evidence Triangulation|mandates triangulating Direct Work Products, Indirect Work Products, and Affirmations]].
- **SGA, Lightweight Frameworks & DX-HRSD**: [[Y2S1/CKS222 Software Process and Life Cycle#8.5.3 Structured Gap Analysis Pipeline|4-stage SGA pipeline (Baseline -> Standard Comparison -> Evidence Scoring -> Weakness Profiling)]]; [[Y2S1/CKS222 Software Process and Life Cycle#8.6.1 Lightweight SME Frameworks: RAPID and MARES|RAPID (SMEs, 8 ISO 12207 processes, 1-2 days) and MARES (micro-entities <10 devs, ISO/IEC 29110)]]; [[Y2S1/CKS222 Software Process and Life Cycle#8.6.2 Human Capital and Skill Assessment: The DX-HRSD Model|DX-HRSD maps personnel skills to e-CF (EN 16234)]].
- **Assessor Reliability, Ethics & SPI Handoff**: [[Y2S1/CKS222 Software Process and Life Cycle#8.7.1 Quantitative Assessor Bias and Reliability Controls|Fleiss' Kappa (>0.75), Lead Assessor Moderation, and Strict Triangulation]]; [[Y2S1/CKS222 Software Process and Life Cycle#8.8.2 The 3-Step Assessment-Improvement Handoff|hands off findings to SEPG to seed CMMI Staging, ReMo, and QIP]].

### 4.11 [[Y2S1/CKS222 Software Process and Life Cycle#Chapter 9: Software Process Improvement (Part 1) — Model-Based SPI, CMMI v1.3, IDEAL, and ReMo|Software Process Improvement (Part 1): CMMI, IDEAL & ReMo]]
- **Top-Down vs. Bottom-Up SPI**: [[Y2S1/CKS222 Software Process and Life Cycle#9.1.2 Top-Down Model-Based vs. Bottom-Up Continuous SPI|Contrasts external benchmark standardization (CMMI/SPICE) against internal goal-driven continuous cycles (QIP/GQM/PDCA)]].
- **CMMI-DEV v1.3 Staged & Continuous**: [[Y2S1/CKS222 Software Process and Life Cycle#9.2.1 Staged Representation Architecture across Maturity Levels 1 to 5|Maturity Levels 1 (Initial) to 5 (Optimizing), anchored by 7 Project PAs at Level 2 and 11 Organizational PAs at Level 3]]; [[Y2S1/CKS222 Software Process and Life Cycle#9.2.5 Continuous Representation and Staged vs. Continuous Equivalence|Staged Level 2/3 equivalence rules for targeted Capability Levels]].
- **IDEAL Model & The ReMo Model**: [[Y2S1/CKS222 Software Process and Life Cycle#9.3.1 Five Phases and Continuous Evolution Loop|5-phase SPI lifecycle (Initiating, Diagnosing, Establishing, Acting, Learning)]]; [[Y2S1/CKS222 Software Process and Life Cycle#9.4.2 ReMo Model Architecture|ReMo bridges the 78% traditional recommendation failure rate via Correlation Analysis, Multi-View Refinement (Org, Lifecycle, Model, Business Value), and Action Package Synthesis (+29.7% coverage gain)]].
- **SPI Economics & Agile Integration**: [[Y2S1/CKS222 Software Process and Life Cycle#9.5.1 Cost of Quality Categories and ROI Formula|Prevention (CoGQ) reduces rework (CoPQ), yielding 4:1 to 8:1 3-year ROI]]; [[Y2S1/CKS222 Software Process and Life Cycle#9.6.1 Harmonizing CMMI Level 2 and 3 Process Areas with Agile and Scrum|maps PP, PMC, REQM, VER, VAL, and PPQA directly to Scrum events, User Stories, CI, and DoD]].

### 4.12 [[Y2S1/CKS222 Software Process and Life Cycle#Chapter 10: Software Process Improvement Part 2 - Continuous SPI, QIP, Experience Factory & GQM+Strategies|Software Process Improvement (Part 2): Continuous SPI, QIP, Experience Factory & GQM+Strategies]]
- **Continuous SPI, PDCA, TQM & Six Sigma**: [[Y2S1/CKS222 Software Process and Life Cycle#10.1.2 The Premise for SPI: Persistent Chaos & Process vs. Product Quality Matrix|Escapes the Heroic Effort Trap and Rigid Bureaucracy toward Mature SW-Engineering]]; [[Y2S1/CKS222 Software Process and Life Cycle#10.1.4 Shewhart/Deming PDCA Cycle & Evolution of Total Quality Management|Shewhart/Deming PDCA (Plan-Do-Check-Act) and 4-stage TQM evolution (Inspection -> QC -> QA -> TQM)]]; [[Y2S1/CKS222 Software Process and Life Cycle#10.1.5 Six Sigma DMAIC & Philip Crosby's Zero Defect Mathematics|Six Sigma DMAIC targets 3.4 DPMO (~2,000x better than 4 Sigma) grounded in Crosby's 4 Zero-Defect principles]].
- **Basili's Quality Improvement Paradigm (QIP)**: [[Y2S1/CKS222 Software Process and Life Cycle#10.2.1 The Six-Step QIP Improvement Cycle & Three Phases|6-step empirical cycle across Planning (Characterize, Set Goals, Choose Process), Performing (Execute), and Evaluation (Analyze, Package)]]; [[Y2S1/CKS222 Software Process and Life Cycle#10.2.2 Symmetrical QIP Loops: Project Control Cycle vs. Corporate Capitalization Cycle|nested Short-Term Project Control and Long-Term Corporate Capitalization feedback loops]].
- **Experience Factory & Knowledge Management**: [[Y2S1/CKS222 Software Process and Life Cycle#10.3.1 Structural Separation of Concerns: Project Organization vs. Experience Organization|Rombach & Basili's structural separation isolates delivery teams (Steps 1-4) from dedicated process/metrics specialists (Steps 5-6) via DATA IN <-> PACKAGED MODELS OUT]]; [[Y2S1/CKS222 Software Process and Life Cycle#10.3.2 Four Experience Base Asset Classes|4 asset classes (Data Assets, Resource Models, Process Models, Product Models)]]; [[Y2S1/CKS222 Software Process and Life Cycle#10.3.3 Knowledge Management, Organizational Memory & Access Mechanics|codifies tacit knowledge into explicit EPGs/wikis to prevent turnover knowledge loss]].
- **Value Advocacy, Balanced Scorecard & GQM+Strategies**: [[Y2S1/CKS222 Software Process and Life Cycle#10.4.1 The Value Advocacy Problem & Kaplan-Norton Balanced Scorecard|Solves the Value Advocacy Problem via quantitative alignment across Financial, Customer, Internal Processes, and Learning & Growth perspectives]]; [[Y2S1/CKS222 Software Process and Life Cycle#10.4.3 GQM+Strategies Grid Architecture & Derivation Steps|4-level Grid (Business Goal -> Strategy -> GQM 5-tuple Software Goal -> Metrics) guaranteeing vertical alignment and horizontal consistency]].
- **Human Factors, Agile/DevOps SPI & Empirical Proof**: [[Y2S1/CKS222 Software Process and Life Cycle#10.5.1 Human Resistance & Kotter's 8-Step Change Model|Kotter's 8-Step Change Model and blameless learning culture]]; [[Y2S1/CKS222 Software Process and Life Cycle#10.5.2 Global Software Development (GSD) Human Factors & Fuzzy-AHP|Fuzzy-AHP ranks GSD trust, communication protocols, and cultural awareness]]; [[Y2S1/CKS222 Software Process and Life Cycle#10.5.3 Continuous SPI in Agile & DevOps Environments|Sprint Retrospectives as micro-QIP and Blameless Post-Mortems]]; [[Y2S1/CKS222 Software Process and Life Cycle#10.6.1 Case Study: NASA Software Engineering Lab (SEL)|NASA SEL 15-year proof (-75% defect density, +35% productivity)]] and [[Y2S1/CKS222 Software Process and Life Cycle#10.6.2 Case Study: GQM+Strategies in Telecommunications SaaS|Telecom SaaS (-40% time-to-market)]].

---

# 🔗 Part II: Cross-Disciplinary Synthesis & Master Concept Matrix

---

## 5. Direct Conceptual Mappings Across Year 2 Subjects

```mermaid
flowchart LR
    subgraph CrossLinkages["Inter-Subject Conceptual Bridges"]
        direction TB
        B1["CCA201 File & Memory Managers<br/>(Cluster I/O & RAM Allocations)"] <===>|Buffer Tuning & Disk Spooling| B2["CCA202 DBMS Storage Engine<br/>(Data Dictionary & File Organization)"]
        B3["CCA202 Conceptual ERDs & Relational Tables"] <===>|Data Models as Logical & C&C Views| B4["CKS221 Architectural Views<br/>(Logical & C&C Structures)"]
        B5["CKS221 Quality Attributes & Architecture Contracts"] <===>|Scope Elements in A-SPSRI Bucket 2| B6["CKS222 Quantitative Controls<br/>(EVM Triads & Defect Cost Curves)"]
    end
```

| Domain / Concept | Source Subject & Topic | Destination Subject & Topic | Direct Interdisciplinary Synthesis |
| :--- | :--- | :--- | :--- |
| **Physical Storage vs. Logical Model** | [[Y2S1/CCA201 Operating Systems#1.2.4 File Manager\|CCA201: File Manager]] | [[Y2S1/CCA202 Database Fundamentals#2.10 The ANSI/SPARC Four Levels of Data Abstraction\|CCA202: ANSI/SPARC Physical Model]] | The OS File Manager manages raw secondary storage sector allocations, while the DBMS Physical Model translates relational tables into OS file blocks without exposing disk mechanics to end users. |
| **Process Concurrency & Mutual Exclusion** | [[Y2S1/CCA201 Operating Systems#1.2.2 Processor Manager\|CCA201: Processor Manager]] | [[Y2S1/CKS221 Software Architecture and Design#1.9 Philippe Kruchten's "4+1" Architectural View Model\|CKS221: Process View]] | Operating system CPU scheduling and thread state transitions form the concrete runtime infrastructure modeled abstractly in Kruchten's architectural Process View. |
| **CPU Scheduling & Real-Time Deadlines** | [[Y2S1/CCA201 Operating Systems#4.14 Earliest Deadline First (EDF) Real-Time Scheduling\|CCA201: Real-Time Schedulers]] | [[Y2S1/CKS221 Software Architecture and Design#1.7 Quality Attributes (Non-Functional Requirements)\|CKS221: Performance Quality Attribute]] | OS dispatching algorithms (EDF, Round Robin) establish the deterministic latency and response time guarantees modeled architecturally in CKS221 performance tactics. |
| **Database Deadlocks & Lost Updates** | [[Y2S1/CCA201 Operating Systems#5.3.2 Case 2: Deadlocks in Databases and Transaction Granularity\|CCA201: Database Deadlocks]] | [[Y2S1/CCA202 Database Fundamentals#1.8 Critical Flaws of File Systems & The Three Fundamental Data Anomalies\|CCA202: Concurrency & Anomalies]] | Operating system multi-process concurrency exposes the exact race condition dilemma (Jones GPA update overwritten) that relational DBMS engines mitigate through serializable transactions and two-phase locking. |
| **Data Integrity & Anomalies** | [[Y2S1/CCA202 Database Fundamentals#1.8 Critical Flaws of File Systems & The Three Fundamental Data Anomalies\|CCA202: File System Data Anomalies]] | [[Y2S1/CKS222 Software Process and Life Cycle#4.5.2 Eliminating the Three Major Software Wastes\|CKS222: Defect Taxonomies]] | Failure to enforce structural independence and normalization in database schemas introduces latent human **faults** that manifest as runtime **errors** (contradictory records) and commercial system **failures**. |
| **Architectural Specifications as Project Controls** | [[Y2S1/CKS221 Software Architecture and Design#1.4 The Three Primary Categories of Architectural Structures\|CKS221: Module & Allocation Structures]] | [[Y2S1/CKS222 Software Process and Life Cycle#3.4 Advanced Quantitative Project Auditing: EVM, Earned Schedule, and EVM Triads\|CKS222: A-SPSRI Scope Bucket 2]] | Documenting Module and C&C structures directly satisfies the 7 architectural completeness criteria of the A-SPSRI rating index, preventing downstream defect cascades. |
| **Quality Attributes vs. Non-Functional Constraints** | [[Y2S1/CKS221 Software Architecture and Design#1.7 Quality Attributes (Non-Functional Requirements)\|CKS221: Quality Attributes]] | [[Y2S1/CKS222 Software Process and Life Cycle#3.1.1 Requirements Elicitation and Stakeholder Dimensions\|CKS222: Requirements Dilemmas]] | Architectural quality attributes (performance, modifiability, security) provide the rigorous mathematical targets required to resolve volatile user desires during requirements engineering. |
| **Continuous Integration & Quality Gating** | [[Y2S1/CKS222 Software Process and Life Cycle#4.4.3 Advanced Technical Coding Practices\|CKS222: XP CI & 10-Minute Build]] | [[Y2S1/CKS221 Software Architecture and Design#1.9.3 3. The Development View (Implementation View)\|CKS221: Development View]] | XP's automated 10-minute continuous integration builds enforce structural constraints documented in Kruchten's Development View at commit time. |
| **Security Architecture vs. SDL-Agile Pipelines** | [[Y2S1/CKS221 Software Architecture and Design#1.7 Quality Attributes (Non-Functional Requirements)\|CKS221: Security Quality Attribute]] | [[Y2S1/CKS222 Software Process and Life Cycle#4.6.2 SDL-Agile Structured Project Timelines\|CKS222: SDL-Agile Requirements]] | Architectural security attack surfaces and cryptographic protocols are verified dynamically across SDL-Agile's Every-Sprint and Bucket verification pipelines. |
| **Symmetrical Verification vs. Architectural Specifications** | [[Y2S1/CKS221 Software Architecture and Design#1.1 The Discipline and Foundations of Software Architecture\|CKS221: Software Architecture Foundations]] | [[Y2S1/CKS222 Software Process and Life Cycle#5.2.3 The V-Model: Symmetrical Design-to-Testing Mapping\|CKS222: Symmetrical V-Model]] | CKS221 constructs architectural component decompositions and module interfaces, while CKS222's V-Model binds these constructive models symmetrically to analytical integration and system verification plans drafted in parallel. |
| **Defect Economics & Fault Prevention vs. Quality Scenarios** | [[Y2S1/CKS221 Software Architecture and Design#1.7 Quality Attributes (Non-Functional Requirements)\|CKS221: Quality Attributes]] | [[Y2S1/CKS222 Software Process and Life Cycle#5.6.1 Exponential Cost of Defect Correction Across the SDLC\|CKS222: Defect Cost Multiplier]] | CKS221 designs constructive architectural tactics to fulfill quality attributes (availability, fault tolerance), mitigating the exponential $100\times-1000\times$ defect cost escalation exposed in CKS222 when latent bugs reach production. |
| **Executable Architecture vs. Architectural Baseline** | [[Y2S1/CKS221 Software Architecture and Design#1.4 The Three Primary Categories of Architectural Structures\|CKS221: Module & C&C Views]] | [[Y2S1/CKS222 Software Process and Life Cycle#6.1.3 The Three Anchor Milestones (LCO, LCA, IOC)\|CKS222: LCA Anchor Milestone]] | CKS221 defines the structural module decompositions and runtime C&C topologies required to pass CKS222's Life-Cycle Architecture (LCA) milestone gate with an executable, risk-validated baseline. |
| **Availability Tactics vs. SRE Error Budgets** | [[Y2S1/CKS221 Software Architecture and Design#1.7 Quality Attributes (Non-Functional Requirements)\|CKS221: Quality Attributes]] | [[Y2S1/CKS222 Software Process and Life Cycle#6.6.2 Site Reliability Engineering (SRE) vs. DevOps Philosophy\|CKS222: SRE Error Budgets]] | CKS221 fault-detection and recovery tactics directly ensure system availability, preventing the depletion of CKS222 SRE error budgets and avoiding automated feature release freezes. |
| **Development View vs. DevOps Continuous Integration Pipeline** | [[Y2S1/CKS221 Software Architecture and Design#1.9 Philippe Kruchten's "4+1" Architectural View Model\|CKS221: Development View]] | [[Y2S1/CKS222 Software Process and Life Cycle#6.6.1 DevOps Culture and the Continuous CI/CD Lifecycle Loop\|CKS222: DevOps CI/CD Loop]] | The package and module dependency hierarchies established in Kruchten's Development View dictate the compilation ordering, container packaging, and automated test pipelines in CKS222's continuous lifecycle loop. |
| **Primitiveness & Data Persistence vs. Derived Attributes** | [[Y2S1/CKS221 Software Architecture and Design#3.5.7 Technique 6: Sufficiency, Completeness, and Primitiveness (SCP)\|CKS221: Primitiveness & Space-Time Trade-Off]] | [[Y2S1/CCA202 Database Fundamentals#4.2 Attributes Classification in ER Models\|CCA202: Derived Attributes]] | CKS221's primitiveness principle and persistent-vs.-volatile storage trade-off directly mirror CCA202's Stored vs. Not Stored decision matrix for derived attributes like `Age` or `totalPay`. |
| **Multiple Processes vs. Multiple Processors** | [[Y2S1/CKS221 Software Architecture and Design#3.11.3 Multiple Processes vs. Multiple Processors\|CKS221: Concurrent Processes & Real-Time Schedulers]] | [[Y2S1/CCA201 Operating Systems#4.14 Earliest Deadline First (EDF) Real-Time Scheduling\|CCA201: Real-Time & Multitasking Scheduling]] | CKS221 distinguishes single-CPU logical time-slicing from dedicated multi-processor real-time execution, directly relying on CCA201's schedulers (RR, MLFQ, EDF) to satisfy strict timing deadlines. |
| **Design Reviews, Static Analysis & Path Testing** | [[Y2S1/CKS221 Software Architecture and Design#4.3 Technique A: Software Design Reviews (SDR)\|CKS221: SDR, Static Analysis & Cyclomatic Complexity]] | [[Y2S1/CKS222 Software Process and Life Cycle#5.2.3 The V-Model: Symmetrical Design-to-Testing Mapping\|CKS222: V-Model Verification & SDL-Agile SAST]] | CKS221's formal inspections, SAST static pipelines, and McCabe's $V(G)$ test-case bounds provide the concrete analytical verification techniques enforced across CKS222's V-Model and SDL-Agile gates. |
| **Strategic Goal Alignment & Architectural Knowledge Reuse** | [[Y2S1/CKS222 Software Process and Life Cycle#10.4.3 GQM+Strategies Grid Architecture & Derivation Steps\|CKS222: GQM+Strategies & Experience Factory]] | [[Y2S1/CKS221 Software Architecture and Design#1.7 Quality Attributes (Non-Functional Requirements)\|CKS221: Quality Attributes & Microservice Patterns]] | GQM+Strategies links corporate reliability/revenue goals directly to measurable architectural quality attributes (e.g., canary crash rate, MTTR), while Experience Bases codify tacit microservice decoupling patterns into explicit reusable templates. |
| **Data Flow & Schema Modeling (DFD vs. ERD)** | [[Y2S1/CKS221 Software Architecture and Design#5.11 Data Flow Diagrams (DFD)\|CKS221: Data Flow Diagrams & ERD]] | [[Y2S1/CCA202 Database Fundamentals#2.3 Business Rules: Formulation, Governance & Structural Translation\|CCA202: Business Rules & Conceptual ERDs]] | CKS221 pairs structured Data Flow Diagrams (moving data through processes and data stores) with ERDs whose multiplicities (`1..*`, `1..5`) directly operationalize CCA202 business rules into persistent database schemas. |
| **Static & Dynamic Notations in Lifecycle Modeling** | [[Y2S1/CKS221 Software Architecture and Design#5.13 Master Summary: Static vs. Dynamic Design Notations\|CKS221: 11 Design Notations Matrix]] | [[Y2S1/CKS222 Software Process and Life Cycle#3.1.2 Design Modeling with UML Architecture Diagrams\|CKS222: UML Architecture Modeling]] | CKS221 classifies static (Class, Object, Component, Deployment, CRC, ERD) and dynamic (Activity, Collaboration, Sequence, State-Chart, DFD, Decision Table) notations by paradigm and SDLC stage, guiding CKS222 teams on balancing UML completeness without cognitive overload. |

---

## 6. Master Glossary of Core Terminology (Year 2)

- **[[Y2S1/CKS222 Software Process and Life Cycle#3.4 Advanced Quantitative Project Auditing: EVM, Earned Schedule, and EVM Triads|A-SPSRI (Agile Software Project Scope Rating Index)]]**: A 22-element quantitative audit framework measuring requirements, architectural, and verification completeness on a 0–100 scale to govern project risk.
- **[[Y2S1/CCA202 Database Fundamentals#2.10 The ANSI/SPARC Four Levels of Data Abstraction|ANSI/SPARC Framework]]**: A four-tier architectural database modeling framework (External, Conceptual, Internal, Physical) guaranteeing structural and data independence.
- **[[Y2S1/CKS222 Software Process and Life Cycle#5.4.2 Iterative Enhancement: Advantages vs. Architectural Challenges|Architectural Consolidation]]**: The mandatory refactoring and restructuring phase between iterative increments in Basili and Turner's lifecycle, addressing technical debt, decoupling accumulated dependencies, and tuning performance prior to new scope additions.
- **[[Y2S1/CKS221 Software Architecture and Design#1.11.1 Formal Definition of an Architectural Style|Architectural Style]]**: A specialization of element and relation types, together with a set of constraints on how they can be used, encompassing components, connectors, topological constraints, and semantic models.
- **[[Y2S1/CKS221 Software Architecture and Design#2.3.3 The Single Foundational Relation: Attachment|Attachment Relation]]**: The single foundational structural relation in C&C views, binding component ports to connector roles to establish the executing software topology.
- **[[Y2S1/CCA202 Database Fundamentals#4.7 Resolving M:N Relationships with Associative (Bridge) Entities|Associative Entity (Bridge Entity)]]**: An entity used to transform a conceptual M:N relationship into two 1:M relationships, with a composite primary key formed from the parent entities' foreign keys.
- **[[Y2S1/CKS222 Software Process and Life Cycle#10.4.1 The Value Advocacy Problem & Kaplan-Norton Balanced Scorecard|Balanced Scorecard (Kaplan & Norton)]]**: A top-level strategic management framework balancing Financial, Customer, Internal Processes, and Learning & Growth perspectives to align operational engineering metrics with corporate strategy.
- **[[Y2S1/CCA201 Operating Systems#3.3.1 First-In, First-Out (FIFO) & Belady's Anomaly|Belady's Anomaly (FIFO Anomaly)]]**: The counter-intuitive phenomenon under FIFO page replacement where increasing the number of physical memory frames allocated to a process results in an increase in page faults.
- **[[Y2S1/CCA201 Operating Systems#2.3 Partition Allocation Algorithms: First-Fit vs. Best-Fit|Best-Fit Allocation]]**: A memory management algorithm that searches the entire free list to assign the smallest memory block with sufficient size, minimizing immediate wasted space.
- **[[Y2S1/CCA201 Operating Systems#2.5 Relocatable Dynamic Partitions: Compaction & Hardware Registers|Bounds Register]]**: A hardware processor register storing the maximum legal address of a partition, halting out-of-bounds memory accesses via hardware protection faults.
- **[[Y2S1/CCA202 Database Fundamentals#2.3 Business Rules: Formulation, Governance & Structural Translation|Business Rule]]**: A brief, precise, unambiguous policy statement that establishes entity definitions, attributes, and relationship constraints in a data model.
- **[[Y2S1/CCA201 Operating Systems#3.7.2 Mathematical Caching Models|Cache Hit Ratio]]**: The percentage of memory access requests satisfied directly by high-speed cache memory rather than querying slower main RAM.
- **[[Y2S1/CCA202 Database Fundamentals#3.2.3 Comprehensive Taxonomy of Relational Database Keys|Candidate Key]]**: A minimal superkey without unnecessary or redundant attributes, based on full functional dependency and eligible for selection as the primary key.
- **[[Y2S1/CKS222 Software Process and Life Cycle#6.3.1 Mathematical Correctness Proofs and the Symmetrical Process Split|Cleanroom Software Engineering]]**: A formal engineering method (Mills, Dyer, Linger 1987) preventing defect injection via mathematical correctness proofs over Finite Program Functions, strictly forbidding developer debugging and relying on independent statistical usage testing to certify reliability (MTTF).
- **[[Y2S1/CCA201 Operating Systems#5.4 The Four Necessary Conditions for Deadlock (Coffman Conditions)|Circular Wait]]**: The fourth Coffman condition where a closed directed chain of processes exists such that each process holds at least one resource required by the next.
- **[[Y2S1/CKS221 Software Architecture and Design#5.5 Class Responsibility Collaborator (CRC) Cards|Class Responsibility Collaborator (CRC) Card]]**: A 15 cm $\times$ 8 cm index card brainstorming tool recording a class's accountable responsibilities and collaborating classes during OO workshops.
- **[[Y2S1/CCA202 Database Fundamentals#3.7 Dr. E. F. Codd's Twelve Relational Database Rules (1985)|Codd's 12 Rules]]**: A set of twelve foundational principles formulated by Dr. E.F. Codd in 1985 to benchmark and define true relational database management systems.
- **[[Y2S1/CCA201 Operating Systems#5.4 The Four Necessary Conditions for Deadlock (Coffman Conditions)|Coffman Conditions]]**: The four simultaneous structural conditions (Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait) proven by Edward G. Coffman Jr. (1971) as necessary and sufficient for operating system deadlock.
- **[[Y2S1/CCA201 Operating Systems#2.5 Relocatable Dynamic Partitions: Compaction & Hardware Registers|Compaction (Defragmentation)]]**: The operating system process of shifting active programs in memory to consolidate scattered free holes into a single contiguous partition.
- **[[Y2S1/CKS222 Software Process and Life Cycle#5.6.1 Exponential Cost of Defect Correction Across the SDLC|Constructive vs. Analytical QA]]**: Constructive QA builds quality into software upfront through architectural modeling, coding standards, and formal design reviews (defect prevention); Analytical QA evaluates built code dynamically through testing suites (defect detection).
- **[[Y2S1/CKS222 Software Process and Life Cycle#5.6.1 Exponential Cost of Defect Correction Across the SDLC|Defect Cost Multiplier]]**: Barry Boehm's empirical curve demonstrating that the economic cost to fix a defect grows exponentially across SDLC phases ($1\times$ requirements $\to$ $10\times-15\times$ coding $\to$ $100\times-1000\times$ live production).
- **[[Y2S1/CKS221 Software Architecture and Design#2.12 2. The Install Style|Install Style]]**: An allocation architectural style mapping software components and artifacts to file system directory hierarchies, packaging archives, and configuration items.
- **[[Y2S1/CCA201 Operating Systems#4.15.2 Interrupt Service Routine (ISR) Architecture and State Transition Cycle|Interrupt Service Routine (ISR)]]**: A privileged kernel control routine invoked by an interrupt vector to preserve machine state, process hardware or software events, and resume or terminate executing processes.
- **[[Y2S1/CKS221 Software Architecture and Design#1.4 The Three Primary Categories of Architectural Structures|Component-and-Connector (C&C) Structure]]**: An architectural structure consisting of runtime execution entities (components) and interaction pathways (connectors), governing performance and concurrency.
- **[[Y2S1/CKS221 Software Architecture and Design#2.3.2 The Constituent Elements: Components and Connectors|Component (C&C)]]**: A principal unit of runtime software execution or data storage that performs computation and exposes interaction ports to the environment.
- **[[Y2S1/CKS221 Software Architecture and Design#2.3.2 The Constituent Elements: Components and Connectors|Connector (C&C)]]**: An architectural mechanism that mediates, coordinates, and facilitates interaction, data transfer, and control flow among components, exposing behavioral roles.
- **[[Y2S1/CKS221 Software Architecture and Design#3.5.4 Technique 3: Coupling and Cohesion|Coupling and Cohesion]]**: Complementary modular design metrics measuring cross-module interdependence (Coupling, minimized) and intra-module functional relatedness (Cohesion, maximized).
- **[[Y2S1/CKS221 Software Architecture and Design#4.9.2 McCabe's Cyclomatic Complexity (CC)|Cyclomatic Complexity (CC)]]**: Thomas McCabe's (1976) metric $V(G) = e - n + 2$ counting linearly independent paths through a control flow graph to bound minimum path-coverage test cases and structural risk.
- **[[Y2S1/CCA202 Database Fundamentals#4.2 Attributes Classification in ER Models|Composite Attribute]]**: An attribute that can be subdivided into smaller meaningful component attributes (e.g., Address into Street, City, State, Zip).
- **[[Y2S1/CCA201 Operating Systems#4.1.3 Interrupts and Context Switching|Context Switch]]**: The operating system mechanism of saving the CPU register state, program counter, and memory mappings of an active process into its PCB and restoring the state of another.
- **[[Y2S1/CCA202 Database Fundamentals#3.6.1 Controlled Redundancy for Historical Accuracy: The Order Invoice Line Price Case Study|Controlled Redundancy]]**: The intentional, managed replication of data attributes (such as Foreign Keys or historical price snapshots) to enforce relational links and preserve point-in-time accuracy without creating unmanaged anomalies.
- **[[Y2S1/CCA201 Operating Systems#4.8.2 Comparative Sequence Analysis: Convoy Effect and Turnaround Time|Convoy Effect]]**: A performance pathology in FCFS scheduling where multiple short I/O-bound processes wait behind a long CPU-bound process, degrading device utilization and ballooning turnaround times.
- **[[Y2S1/CCA202 Database Fundamentals#1.8 Critical Flaws of File Systems & The Three Fundamental Data Anomalies|Data Anomaly]]**: A condition developing in unnormalized or redundant data systems where updates, insertions, or deletions generate contradictory records or unintended data loss.
- **[[Y2S1/CKS221 Software Architecture and Design#5.11 Data Flow Diagrams (DFD)|Data Flow Diagram (DFD)]]**: A structured dynamic design notation depicting data movement across external agents, processes, and data stores through Context, Level 0, and Level 1 abstractions.
- **[[Y2S1/CCA202 Database Fundamentals#1.8.4 Data Redundancy & "Islands of Information"|Data Redundancy]]**: The unnecessary duplication of identical data across multiple scattered departmental locations, leading to islands of information, data inconsistency, and entry errors.
- **[[Y2S1/CCA201 Operating Systems#5.1 Synchronization Foundations and the Concurrency Problem|Deadlock]]**: A pathological operating system condition where two or more concurrent processes are permanently blocked because each holds non-preemptable resources needed by another in a circular chain.
- **[[Y2S1/CCA202 Database Fundamentals#1.4 Database Management Systems (DBMS): Architecture, Roles & Intermediation|DBMS (Database Management System)]]**: A software suite that manages database structures, controls access, enforces ACID consistency, and abstracts physical storage complexity.
- **[[Y2S1/CKS221 Software Architecture and Design#5.12 Decision Tables and Diagrams|Decision Table]]**: A tabular notation mapping combinations of Boolean conditions (`Y`/`N`) across rule columns to triggered system actions (`X`).
- **[[Y2S1/CKS221 Software Architecture and Design#2.2.1 1. The Decomposition Style|Decomposition Style]]**: A module architectural style showing how system responsibilities are partitioned hierarchically into submodules via the `is-part-of` relation, constrained to be strictly acyclic with single parents.
- **[[Y2S1/CKS221 Software Architecture and Design#2.11 1. The Deployment Style|Deployment Style]]**: An allocation architectural style mapping runtime C&C components and connectors to physical/virtual hardware computing nodes, network routers, and execution environments.
- **[[Y2S1/CKS222 Software Process and Life Cycle#4.3.3 Given-When-Then Acceptance Criteria and Definition of Done|Definition of Done (DoD)]]**: A formal, agreed-upon checklist of quality and technical standards (story acceptance, code refactoring, peer review, test pass rate, integration) that every backlog item must satisfy before being considered complete.
- **[[Y2S1/CCA201 Operating Systems#3.2 Demand Paging Memory Allocation|Demand Paging]]**: A virtual memory scheme that loads pages into physical memory frames only when actively requested by the CPU during execution, backed by secondary storage swapping.
- **[[Y2S1/CCA202 Database Fundamentals#4.2 Attributes Classification in ER Models|Derived Attribute]]**: An attribute whose value is not stored physically in persistent media but is computed dynamically on demand using an algorithm or existing stored attributes (e.g., Age from DOB).
- **[[Y2S1/CKS222 Software Process and Life Cycle#2.2 Descriptive Process Modeling Approach|Descriptive Process Modeling]]**: The empirical engineering science of capturing, formulating, and standardizing the actual "As-Is" workflows enacted by software teams.
- **[[Y2S1/CCA201 Operating Systems#4.14 Earliest Deadline First (EDF) Real-Time Scheduling|Earliest Deadline First (EDF)]]**: An optimal dynamic-priority preemptive real-time scheduling algorithm where task priorities are inversely proportional to their absolute deadlines.
- **[[Y2S1/CCA202 Database Fundamentals#3.2.1 The Concept and Mathematical Foundations of Determination|Determination]]**: The state in which knowing the value of one attribute (the determinant) uniquely identifies the value of another attribute (the dependent), denoted $A \to B$.
- **[[Y2S1/CCA201 Operating Systems#2.2 Four Foundational Early Memory Allocation Schemes|Dynamic Partitions]]**: A memory allocation scheme where jobs are allocated the exact memory requested upon arrival, eliminating internal fragmentation but introducing external fragmentation.
- **[[Y2S1/CCA202 Database Fundamentals#3.4.7 EQUIJOIN and THETA JOIN Comparisons|Equijoin]]**: A relational join operation linking tables based on an equality comparison operator ($=$), preserving duplicate comparison columns in the output relation.
- **[[Y2S1/CKS222 Software Process and Life Cycle#6.6.2 Site Reliability Engineering (SRE) vs. DevOps Philosophy|Error Budget (SRE)]]**: The mathematical failure headroom ($100\% - \text{SLO}$) allowed for feature releases; when depleted by outages, automated feature freezes are triggered until system reliability is restored.
- **[[Y2S1/CKS221 Software Architecture and Design#1.12.4 4. Event-Driven Architecture (EDA)|Event-Driven Architecture (EDA)]]**: An architectural style decoupling producers and consumers asynchronously around discrete state changes (events) via intermediary message brokers.
- **[[Y2S1/CKS222 Software Process and Life Cycle#3.4 Advanced Quantitative Project Auditing: EVM, Earned Schedule, and EVM Triads|EVM Triad]]**: A multi-dimensional project governance metric $(x\%, S_{xj}, C_{xj})$ integrating physical completion, A-SPSRI scope score, and actual costs to detect project failure.
- **[[Y2S1/CKS222 Software Process and Life Cycle#10.3.1 Structural Separation of Concerns: Project Organization vs. Experience Organization|Experience Factory (EF)]]**: Rombach and Basili's organizational architecture separating product delivery (Project Organization, QIP Steps 1–4) from dedicated organizational learning and asset packaging (Experience Organization, QIP Steps 5–6) backed by an Experience Base.
- **[[Y2S1/CCA201 Operating Systems#2.2 Four Foundational Early Memory Allocation Schemes|External Fragmentation]]**: Memory waste occurring between allocated partitions when total free memory is sufficient, but fragmented into scattered non-contiguous blocks.
- **[[Y2S1/CCA201 Operating Systems#4.8 First-Come, First-Served (FCFS) Scheduling|First-Come, First-Served (FCFS)]]**: A non-preemptive processor scheduling algorithm that dispatches jobs strictly in the chronological order of their arrival in the READY queue.
- **[[Y2S1/CKS222 Software Process and Life Cycle#4.4 Extreme Programming|Extreme Programming (XP)]]**: A disciplined, code-centric agile development method pushing beneficial software engineering practices to extreme levels (continuous refactoring, TDD, pair programming, 10-minute builds).
- **[[Y2S1/CKS221 Software Architecture and Design#4.9.4 Extended Cyclomatic Complexity (ECC)|Extended Cyclomatic Complexity (ECC)]]**: Glenford Myers' (1977) refinement $eV(G) = P_e + 1$ weighting compound Boolean conditions (`AND`/`OR`) within decision predicates.
- **[[Y2S1/CCA201 Operating Systems#2.3 Partition Allocation Algorithms: First-Fit vs. Best-Fit|First-Fit Allocation]]**: A memory management algorithm that scans memory sequentially by address and allocates the very first block of sufficient size.
- **[[Y2S1/CCA201 Operating Systems#2.2 Four Foundational Early Memory Allocation Schemes|Fixed Partitions]]**: A static memory allocation scheme dividing RAM into predetermined slots supporting multiprogramming, susceptible to internal fragmentation.
- **[[Y2S1/CCA202 Database Fundamentals#3.2.2 Functional Dependence vs. Full Functional Dependence|Full Functional Dependence]]**: A condition in which a dependent attribute is determined by the entirety of a composite determinant and is not functionally dependent on any proper subset of it.
- **[[Y2S1/CCA202 Database Fundamentals#3.2.1 The Concept and Mathematical Foundations of Determination|Functional Dependence]]**: The relationship where the value of one or more attributes uniquely determines the value of one or more other attributes in a table.
- **[[Y2S1/CKS221 Software Architecture and Design#4.8.2 Function Points (FP): Concept and Architecture|Function Points (FP)]]**: Allan Albrecht's (1981) design-time software size metric quantifying business functionality across five component types (`EI`, `EO`, `EQ`, `ILF`, `EIF`) adjusted by 14 general system characteristics ($\text{FP} = \text{UFP} \times \text{VAF}$).
- **[[Y2S1/CKS221 Software Architecture and Design#2.2.3 3. The Generalization Style|Generalization Style]]**: A module style capturing commonalities and variations across modules via the `is-a` generalization/specialization relation to support reuse and evolution.
- **[[Y2S1/CKS222 Software Process and Life Cycle#10.4.3 GQM+Strategies Grid Architecture & Derivation Steps|GQM+Strategies]]**: A strategic extension of Basili's Goal/Question/Metric paradigm using a 4-level Grid (Business Goal, Strategy, Software Goal GQM 5-tuples, Metric Level) to guarantee vertical alignment and horizontal consistency across an enterprise.
- **[[Y2S1/CCA202 Database Fundamentals#2.8 The Big Data Era & NoSQL Database Architectures|HDFS (Hadoop Distributed File System)]]**: A distributed, fault-tolerant file system designed to store massive datasets across clusters of commodity hardware, working in tandem with MapReduce and NoSQL engines.
- **[[Y2S1/CKS221 Software Architecture and Design#4.6 Humanising Interfaces in Design (Social Cues, Culture, and Care)|Humanising Interfaces (CASA/MASA & Care)]]**: Designing interactive systems around Social Cues (CASA/MASA, microcopy), Cultural signals (Hall's context, Hofstede's dimensions), and Care practices (Accessibility, Privacy, Safety via Nielsen's 10 heuristics).
- **[[Y2S1/CKS222 Software Process and Life Cycle#6.2.1 Concurrent Engineering, Evidence-Based Reviews, and the Four Exit Gates|Incremental Commitment Spiral Model (ICSM)]]**: An evolution of the Spiral Model for large-scale systems engineering integrating hardware, software, human factors, and economics concurrently, governed by four dynamic exit gates (Green, Fast-Track, Yellow, Red).
- **[[Y2S1/CCA202 Database Fundamentals#3.6.2 Physical and Logical Indexing Mechanics: Keys, Pointers, and B-Trees|Index (Database)]]**: An ordered auxiliary search structure comprising index keys and physical memory/disk pointers designed to accelerate row retrieval from $O(N)$ to $O(\log N)$ or $O(1)$.
- **[[Y2S1/CKS222 Software Process and Life Cycle#6.1.3 The Three Anchor Milestones (LCO, LCA, IOC)|Initial Operational Capability (IOC)]]**: The third anchor milestone in Spiral and UP models establishing the software system in its actual deployment state with verified configuration baselines, operations readiness, and beta trials.
- **[[Y2S1/CKS222 Software Process and Life Cycle#4.3.2 The INVEST Quality Framework|INVEST Framework]]**: A quality validation standard created by Bill Wake for agile user stories: Independent, Negotiable, Valuable, Estimable, Small, and Testable.
- **[[Y2S1/CCA201 Operating Systems#2.2 Four Foundational Early Memory Allocation Schemes|Internal Fragmentation]]**: Unusable memory space left inside an allocated partition when the partition assigned to a job exceeds the job's actual memory requirement.
- **[[Y2S1/CKS222 Software Process and Life Cycle#5.4.1 Basili and Turner's Iterative Enhancement Model (1975)|Iterative Enhancement]]**: Basili and Turner's (1975) process lifecycle initiating with an executable functional kernel and expanding functionality over planned, timeboxed iterations executed as local waterfall cycles.
- **[[Y2S1/CCA201 Operating Systems#4.2 The Two-Tier (and Three-Tier) Scheduling Hierarchy|Job Scheduler]]**: The high-level long-term scheduler responsible for selecting spooled jobs from the HOLD queue and admitting them into the READY queue based on resource limits.
- **[[Y2S1/CCA202 Database Fundamentals#2.8 The Big Data Era & NoSQL Database Architectures|Key-Value Store]]**: A schema-less NoSQL storage paradigm where each row represents a single attribute/value pair of an entity, optimized for massive sparse datasets without null storage overhead.
- **[[Y2S1/CKS221 Software Architecture and Design#1.9 Philippe Kruchten's "4+1" Architectural View Model|Kruchten's 4+1 View Model]]**: An architectural framework organizing representations into Logical, Process, Development, and Physical views, bound together by the +1 Use Case view.
- **[[Y2S1/CKS221 Software Architecture and Design#2.2.4 4. The Layered Style|Layered Style]]**: A module architectural style grouping modules into ordered horizontal layers governed by unidirectional `allowed-to-use` relations to maximize portability and modifiability.
- **[[Y2S1/CKS222 Software Process and Life Cycle#6.1.3 The Three Anchor Milestones (LCO, LCA, IOC)|Life-Cycle Architecture (LCA)]]**: The second anchor milestone establishing a validated executable architectural prototype resolving all major technical risks and satisfying requirements.
- **[[Y2S1/CKS222 Software Process and Life Cycle#6.1.3 The Three Anchor Milestones (LCO, LCA, IOC)|Life-Cycle Objectives (LCO)]]**: The initial anchor milestone establishing stakeholder concurrence on project scope boundaries, high-level functional requirements, and commercial feasibility.
- **[[Y2S1/CKS222 Software Process and Life Cycle#4.5 Lean Software Engineering|Lean Software Development]]**: An adaptation of the Toyota Production System optimizing software value delivery streams through waste elimination (*Muda*), root cause analysis, and proactive standardization.
- **[[Y2S1/CKS222 Software Process and Life Cycle#3.1.5 Maintenance, Technical Debt, and Code Refactoring|Lehman's Laws of Software Evolution]]**: Empirical laws dictating that software systems must continually adapt (Law I) and will experience increasing complexity (Law II) unless actively refactored.
- **[[Y2S1/CCA201 Operating Systems#5.1.1 The Narrow Staircase Analogy: Deadlock, Livelock, and Starvation|Livelock]]**: An active synchronization failure where two or more processes continuously change execution states in response to each other without making forward computational progress.
- **[[Y2S1/CCA202 Database Fundamentals#2.10 The ANSI/SPARC Four Levels of Data Abstraction|Logical Data Independence]]**: The architectural principle enabling modifications to the internal DBMS schema without affecting the conceptual global schema or end-user external views.
- **[[Y2S1/CKS221 Software Architecture and Design#1.12.7 7. Microservice Architecture|Microservice Architecture]]**: An architectural style decomposing applications into small, autonomous, independently deployable services organized around business capabilities with isolated databases.
- **[[Y2S1/CKS222 Software Process and Life Cycle#4.6.2 SDL-Agile Structured Project Timelines|Microsoft SDL-Agile]]**: A lean security methodology structuring security compliance across One-Time kickoff requirements, Every-Sprint mandatory automated tasks, and rotating Bucket tasks, supported by embedded Security Champions.
- **[[Y2S1/CCA202 Database Fundamentals#1.3 Introducing the Database & The Foundational Role of Metadata|Metadata]]**: Data about data describing schema definitions, constraints, data types, and relationships that enable database systems to be self-describing and integrated.
- **[[Y2S1/CKS221 Software Architecture and Design#5.1.3 Reality, Models, and the Expressive-to-Informal Spectrum|Model (Software Design)]]**: An abstract representation of an existing reality or a reality to be created, specified via modeling languages/notations and textual descriptions.
- **[[Y2S1/CKS221 Software Architecture and Design#1.4 The Three Primary Categories of Architectural Structures|Module Structure]]**: A static architectural structure of implementation units (packages, classes) governing system modifiability and information hiding.
- **[[Y2S1/CKS221 Software Architecture and Design#2.1.1 Overview and Elements of Module Views|Module View]]**: An architectural view representing the static organization of code units (packages, classes), their documented properties, internal relations, and topological constraints.
- **[[Y2S1/CCA201 Operating Systems#4.13.3 Case 2: Dynamic Movement Between Queues (Multilevel Feedback Queues)|Multilevel Feedback Queue (MLFQ)]]**: A processor scheduling architecture allowing processes to migrate between priority tiers based on runtime CPU burst and I/O behavior, featuring variable time quanta and aging.
- **[[Y2S1/CCA202 Database Fundamentals#2.7 Object-Oriented (OODM) & Extended Relational (ORDBMS) Models|Multiplicity]]**: In UML and object-oriented modeling, the specification of the number of allowed object instances associated with another object, defined as a range (e.g., 0..1, 1, 0..*, 1..*, 2..6).
- **[[Y2S1/CCA201 Operating Systems#5.4 The Four Necessary Conditions for Deadlock (Coffman Conditions)|Mutual Exclusion (Deadlock Condition)]]**: The Coffman condition requiring that at least one system resource be held in a non-shareable, exclusive mode by a single process at a time.
- **[[Y2S1/CKS222 Software Process and Life Cycle#5.5.3 Strategic Process Tailoring: Münch's 4 Ps|Münch's 4 Ps Framework]]**: A formal process tailoring methodology adapting prescribed models to specific organizational contexts across Problem (complexity), Project (scale/budget), People (skills/culture), and Product (criticality/lifespan).
- **[[Y2S1/CCA202 Database Fundamentals#3.4.6 The Three-Stage Mathematical Mechanics of a Natural Join|Natural Join]]**: A relational join that links tables by comparing all common attributes, selecting rows with matching values, and projecting out duplicate join columns through a three-stage algebraic process.
- **[[Y2S1/CCA202 Database Fundamentals#2.8 The Big Data Era & NoSQL Database Architectures|NoSQL Databases]]**: High-performance, non-relational database architectures designed for Big Data, providing horizontal scale-out, high availability, and eventual consistency.
- **[[Y2S1/CKS222 Software Process and Life Cycle#6.7.1 Non-Homogeneous Poisson Process (NHPP) and GMWD Failure Distribution|Non-Homogeneous Poisson Process (NHPP)]]**: A stochastic software reliability growth model tracking decreasing failure intensity over time and calculating expected cumulative defect removal via Generalized Modified Weibull Distributions across multi-release deployments.
- **[[Y2S1/CKS221 Software Architecture and Design#5.2.4 Object Diagrams and Class vs. Object Comparison|Object Diagram]]**: A structural UML diagram showing real or prototypical class instances and their attribute values at a specific moment, acting as test cases to verify class diagrams.
- **[[Y2S1/CCA202 Database Fundamentals#2.7 Object-Oriented (OODM) & Extended Relational (ORDBMS) Models|OODM (Object-Oriented Data Model)]]**: A semantic data model representing entities as objects containing attributes, relationships, and operational methods, organized in an upside-down tree class hierarchy with inheritance and UML class diagrams.
- **[[Y2S1/CCA201 Operating Systems#1.1 Fundamentals of Operating Systems|Operating System]]**: The chief software program managing all hardware and software resources, virtualizing execution environments, and enforcing system protection.
- **[[Y2S1/CKS222 Software Process and Life Cycle#4.6.3 OWASP Software Assurance Maturity Model|OWASP SAMM]]**: A comprehensive software assurance maturity model assessing organizational security posture across 5 business functions and 15 practices across 3 progressive maturity levels.
- **[[Y2S1/CCA201 Operating Systems#3.2.2 The Page Fault Handling Cycle|Page Fault]]**: A hardware trap generated by the MMU when a program attempts to access a virtual memory page whose PMT status bit indicates it is not currently resident in physical RAM.
- **[[Y2S1/CCA201 Operating Systems#3.1.2 Paging Tracking Tables: JT, PMT, and MMT|Page Map Table (PMT)]]**: A process-specific table tracking the logical page to physical page frame mappings, along with status, modified (dirty), and reference bits.
- **[[Y2S1/CCA201 Operating Systems#3.1 Paged Memory Allocation|Paged Memory Allocation]]**: A non-contiguous memory management scheme dividing programs into fixed-size Pages and physical RAM into Page Frames, eliminating external fragmentation.
- **[[Y2S1/CKS222 Software Process and Life Cycle#5.2.3 The V-Model: Symmetrical Design-to-Testing Mapping|Parallel Test Engineering]]**: The core V-Model principle where verification and acceptance test plans are authored concurrently with system design rather than treated as a post-implementation afterthought.
- **[[Y2S1/CKS221 Software Architecture and Design#1.12.2 2. Peer-to-Peer (P2P) Architecture|Peer-to-Peer (P2P) Architecture]]**: A decentralized network architecture where every node possesses symmetrical capabilities and responsibilities as both client and server.
- **[[Y2S1/CCA202 Database Fundamentals#2.10 The ANSI/SPARC Four Levels of Data Abstraction|Physical Data Independence]]**: The architectural principle enabling alterations to physical storage hardware, disk blocks, or low-level access methods without impacting the internal relational schema or application logic.
- **[[Y2S1/CKS221 Software Architecture and Design#1.12.8 8. Data Flow Architecture (Pipe-and-Filter)|Pipe-and-Filter Architecture]]**: A data flow style where data streams are progressively transformed through a chain of stateless processing filters connected by unidirectional pipes.
- **[[Y2S1/CKS221 Software Architecture and Design#2.3.2 The Constituent Elements: Components and Connectors|Port (C&C)]]**: A discrete interaction point on a runtime component boundary through which data and control flow.
- **[[Y2S1/CKS221 Software Architecture and Design#2.7 3. Event-Based Styles (Publish-Subscribe)|Publish-Subscribe Style]]**: An asynchronous event-based C&C architectural style where publishers announce events to an event distributor without knowing recipients, and subscribers register to receive matching events.
- **[[Y2S1/CCA201 Operating Systems#4.5 Process Control Blocks (PCB) and Queue Topologies|Process Control Block (PCB)]]**: An authoritative kernel data structure storing all state, execution, memory, and accounting metadata for an active process.
- **[[Y2S1/CKS222 Software Process and Life Cycle#4.2.4 The Three Core Scrum Artifacts|Product Increment]]**: A concrete, fully-functional stepping stone toward the Product Goal that meets the Definition of Done and integrates seamlessly with all previous increments.
- **[[Y2S1/CCA201 Operating Systems#4.2 The Two-Tier (and Three-Tier) Scheduling Hierarchy|Process Scheduler]]**: The low-level short-term scheduler (dispatcher) that allocates CPU cores to processes in the READY queue and enforces preemption.
- **[[Y2S1/CKS222 Software Process and Life Cycle#10.2.1 The Six-Step QIP Improvement Cycle & Three Phases|Quality Improvement Paradigm (QIP)]]**: Victor Basili's 6-step empirical Continuous SPI cycle (Characterize, Set Goals, Choose Process, Execute, Analyze, Package) organized across Planning, Performing, and Evaluation phases with nested Project Control and Corporate Capitalization loops.
- **[[Y2S1/CKS222 Software Process and Life Cycle#5.5.1 Role Specialization and RACI Responsibility Matrices|RACI Matrix]]**: A responsibility assignment matrix mapping engineering deliverables to roles classified as Responsible (R), Accountable (A), Consulted (C), or Informed (I), with a single Accountable rule to eliminate plausible deniability.
- **[[Y2S1/CKS222 Software Process and Life Cycle#5.3.3 Rapid Application Development (RAD)|Rapid Application Development (RAD)]]**: James Martin's compressed 4-phase software lifecycle (Requirements Planning, User Design, Construction, Cutover) driven by rigid 60-to-90-day timeboxes, CASE tool generators, and heavy component reuse.
- **[[Y2S1/CCA201 Operating Systems#1.5 Taxonomy and Classifications of Operating Systems|Real-Time Operating System (RTOS)]]**: An operating system engineered for time-critical environments where computation correctness requires satisfying strict deadline constraints.
- **[[Y2S1/CCA202 Database Fundamentals#3.4 Relational Algebra and Set Operators|Relational Algebra]]**: A formal theoretical system of unary and binary set operators (Select, Project, Union, Intersect, Difference, Product, Join, Divide) that manipulate relations while upholding the property of closure.
- **[[Y2S1/CCA202 Database Fundamentals#2.5 The Relational Database Model & SQL Architecture|Relational Model]]**: A data model representing information as two-dimensional tables (relations) linked logically through common attributes, governed by declarative SQL.
- **[[Y2S1/CCA201 Operating Systems#2.5 Relocatable Dynamic Partitions: Compaction & Hardware Registers|Relocation Register]]**: A hardware register holding the physical base memory address of an allocated job, added dynamically to logical addresses during execution.
- **[[Y2S1/CCA201 Operating Systems#5.2 Directed Graph Modeling of Deadlocks (Holt Graphs)|Resource Allocation Graph (Holt Graph)]]**: A directed graph model (Richard Holt, 1972) comprising process circles, resource rectangles, solid allocation edges, and dashed request edges used to detect cycles and deadlocks.
- **[[Y2S1/CCA201 Operating Systems#5.4 The Four Necessary Conditions for Deadlock (Coffman Conditions)|Resource Holding (Hold and Wait)]]**: The Coffman condition wherein a process is permitted to hold allocated resources while concurrently requesting and waiting for additional resources.
- **[[Y2S1/CCA202 Database Fundamentals#3.1.5 Relation vs. Relvar (C.J. Date Formulation)|Relvar (Relation Variable)]]**: A named database container or variable holding a relation value, comprising an invariant heading schema and a dynamically mutating body.
- **[[Y2S1/CCA201 Operating Systems#4.12 Round Robin (RR) Scheduling|Round Robin (RR)]]**: A preemptive scheduling algorithm that assigns each process a fixed time slice (quantum) in circular order, ensuring fair CPU allocation and bounded interactive response times.
- **[[Y2S1/CKS221 Software Architecture and Design#2.3.2 The Constituent Elements: Components and Connectors|Role (Connector)]]**: The behavioral interface and protocol contract exposed by an architectural connector that a connected component port must fulfill.
- **[[Y2S1/CKS222 Software Process and Life Cycle#4.2.2 Core Scrum Roles|Scrum Master (SM)]]**: The Scrum team role accountable for establishing Scrum as defined in the Scrum Guide, coaching the team, and removing organizational impediments.
- **[[Y2S1/CCA201 Operating Systems#3.4 Segmented Memory Allocation|Segment Map Table (SMT)]]**: A per-process table storing the base physical memory addresses and boundary lengths for each logical code/data segment.
- **[[Y2S1/CCA201 Operating Systems#3.4 Segmented Memory Allocation|Segmented Memory Allocation]]**: A memory management scheme dividing programs into variable-sized logical segments reflecting structural source code modules (main routines, procedures, arrays).
- **[[Y2S1/CCA201 Operating Systems#3.5 Segmented/Demand Paged Memory Allocation|Segmented Paging]]**: A hybrid virtual memory architecture subdividing variable-length logical segments into fixed-size physical pages to combine logical modularity with zero external fragmentation.
- **[[Y2S1/CCA201 Operating Systems#4.9 Shortest Job Next (SJN) Scheduling|Shortest Job Next (SJN)]]**: A non-preemptive batch scheduling algorithm that assigns the CPU to the process with the shortest estimated run time, provably minimizing average turnaround time.
- **[[Y2S1/CCA201 Operating Systems#4.11 Shortest Remaining Time (SRT) Scheduling|Shortest Remaining Time (SRT)]]**: The preemptive variant of SJN that preempts the currently running process whenever a newcomer with a shorter remaining burst arrives in the READY queue.
- **[[Y2S1/CKS221 Software Architecture and Design#1.12.6 6. Service-Oriented Architecture (SOA)|Service-Oriented Architecture (SOA)]]**: An enterprise architecture integrating distributed, reusable software components (services) communicating over a common bus platform (ESB).
- **[[Y2S1/CKS222 Software Process and Life Cycle#6.6.2 Site Reliability Engineering (SRE) vs. DevOps Philosophy|Site Reliability Engineering (SRE)]]**: Google's engineering discipline implementing DevOps culture through concrete software automation, regulating operations via Service Level Indicators (SLIs), Service Level Objectives (SLOs), and Error Budgets.
- **[[Y2S1/CKS221 Software Architecture and Design#1.1 The Discipline and Foundations of Software Architecture|Software Architecture]]**: The set of software structures needed to reason about the system, comprising software elements, relations among them, and properties of both.
- **[[Y2S1/CKS221 Software Architecture and Design#3.6 SOLID Object-Oriented Design Principles|SOLID Principles]]**: Five foundational object-oriented design principles (Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion) promoting cohesive, extensible, loosely coupled architectures.
- **[[Y2S1/CKS222 Software Process and Life Cycle#1.3.1 Defining the Software Process|Software Process]]**: A structured set of goal-oriented activities enacted by humans and toolchains to construct, verify, deploy, or maintain software systems.
- **[[Y2S1/CKS222 Software Process and Life Cycle#6.1.1 Boehm's 1986 Spiral Model and Its Four Quadrants|Spiral Model]]**: Barry Boehm's 1986 risk-driven meta-model navigating four iterative quadrants (Plan, Analyze, Engineering, Next Phase) to dynamically choose subordinate development methodologies based on evaluated risks.
- **[[Y2S1/CCA201 Operating Systems#5.3.6 Case 5: Spooling Subsystem Deadlocks and Disk Buffer Exhaustion|Spooling]]**: An operating system technique (Simultaneous Peripheral Operations On-Line) buffering print and I/O streams on secondary disk storage to make dedicated mechanical devices appear sharable, susceptible to deadlock upon buffer disk exhaustion.
- **[[Y2S1/CKS222 Software Process and Life Cycle#4.2.1 Sprint Iterations and Empirical Process Control|Sprint]]**: A timeboxed iteration of 2 to 4 weeks in Scrum during which a usable, tested Product Increment is created, initiating the next Sprint immediately upon completion.
- **[[Y2S1/CKS221 Software Architecture and Design#2.1.1 Overview and Elements of Module Views|Subsystem]]**: An aggregated software module that carries out a functionally cohesive subset of the system's mission, can be executed independently, and can be developed incrementally.
- **[[Y2S1/CCA202 Database Fundamentals#1.8.2 Structural Dependence vs. Structural Independence|Structural Dependence]]**: A condition in file systems where data access is strictly dependent on the physical and logical file layout, requiring application programs to be rewritten and recompiled whenever the file structure changes.
- **[[Y2S1/CCA202 Database Fundamentals#3.2.3 Comprehensive Taxonomy of Relational Database Keys|Superkey]]**: Any attribute or combination of attributes that uniquely identifies every tuple within a relation, functionally determining all attributes in the row.
- **[[Y2S1/CKS222 Software Process and Life Cycle#5.2.3 The V-Model: Symmetrical Design-to-Testing Mapping|Symmetrical V-Model]]**: A disciplined lifecycle model symmetrically pairing constructive design stages on the descending left branch with corresponding analytical verification stages on the ascending right branch.
- **[[Y2S1/CKS222 Software Process and Life Cycle#4.4.3 Advanced Technical Coding Practices|Test-Driven Development (TDD)]]**: An XP engineering practice where developers author automated unit tests before writing functional code, following the Red-Green-Refactor cycle.
- **[[Y2S1/CCA202 Database Fundamentals#3.4.7 EQUIJOIN and THETA JOIN Comparisons|Theta Join]]**: A relational join operation that links tables based on an explicit comparison operator other than simple equality (e.g., $<, \le, >, \ge, \ne$).
- **[[Y2S1/CCA201 Operating Systems#4.12.1 Time-Sharing Foundations and Preemption Workflow|Time Quantum (Time Slice)]]**: A predetermined unit of processing time allocated to an active process in preemptive scheduling algorithms before the operating system triggers a timer interrupt.
- **[[Y2S1/CKS222 Software Process and Life Cycle#6.1.2 The Win-Win Spiral Model and Theory W|Theory W]]**: Barry Boehm's project management philosophy ("Make Everyone a Winner") resolving conflicting customer, user, and developer goals through collaborative negotiation and trade-off analysis.
- **[[Y2S1/CCA201 Operating Systems#4.1.2 Foundational Definitions and Taxonomies|Thread]]**: A lightweight, schedulable unit of execution within a process that shares address space and system resources with sibling threads while maintaining its own program counter and stack.
- **[[Y2S1/CCA201 Operating Systems#3.2.4 System Thrashing|Thrashing]]**: A pathological operating state where the system spends significantly more time swapping pages between RAM and disk than executing user instructions, causing performance collapse.
- **[[Y2S1/CCA201 Operating Systems#3.5 Segmented/Demand Paged Memory Allocation|Translation Lookaside Buffer (TLB)]]**: High-speed on-chip associative cache registers that accelerate virtual-to-physical address translation by storing recently accessed page frame mappings.
- **[[Y2S1/CCA202 Database Fundamentals#3.4.3 Binary Set Operators and Union-Compatibility: UNION, INTERSECT, and DIFFERENCE|Union-Compatibility]]**: The structural prerequisite for relational set operations (Union, Intersect, Difference) requiring that participating tables possess the same number of columns with matching domains.
- **[[Y2S1/CKS222 Software Process and Life Cycle#6.4.1 Core Principles: Use-Case Driven, Architecture-Centric, and Iterative|Unified Process (UP)]]**: Jacobson, Booch, and Rumbaugh's (1999) object-oriented framework combining iterative/incremental timeboxes with prescriptive milestone phases (Inception, Elaboration, Construction, Transition) driven by use cases and architecture.
- **[[Y2S1/CKS221 Software Architecture and Design#2.2.2 2. The Uses Style|Uses Style]]**: A module style tracking operational dependencies where Module A requires the correct functioning of Module B, facilitating incremental subset planning and test isolation.
- **[[Y2S1/CKS222 Software Process and Life Cycle#4.3.1 User Story Templates and the Three Cs|User Story]]**: A lightweight, conversational requirements artifact formatted from the user's perspective (*As a... I want... so that...*), operationalized via Card, Conversation, and Confirmation.
- **[[Y2S1/CKS222 Software Process and Life Cycle#3.1.4 Verification and Validation Testing|Verification vs. Validation (V&V)]]**: Verification confirms conformance to engineering specifications ("building the product right"); Validation confirms fulfillment of operational user needs ("building the right product").
- **[[Y2S1/CCA202 Database Fundamentals#4.4.4 Formal Criteria for Weak Entities|Weak Entity]]**: An entity that is existence-dependent on a parent entity and possesses a primary key partially or totally derived from the parent entity's primary key.
- **[[Y2S1/CCA201 Operating Systems#3.3.3 The Working Set Concept (Peter Denning)|Working Set]]**: The collection of pages referenced by an executing process within a recent time window $\Delta$, used by the operating system to prevent thrashing.
- **[[Y2S1/CKS221 Software Architecture and Design#2.13 3. The Work Assignment Style|Work Assignment Style]]**: An allocation architectural style mapping static source code modules to human organizational entities (engineers, teams, contractors) to govern work breakdown structures and team communications.
