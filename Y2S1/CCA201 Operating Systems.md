---
title: CCA201 Operating Systems
course_code: CCA201
course_name: Operating Systems
semester: Y2S1
tags:
  - operating-systems
  - systems-programming
  - memory-management
  - kernel
  - concurrency
  - comp-sci
aliases:
  - CCA201
  - Operating Systems
---

# Topic 1: Introduction to Operating Systems & Computer System Architecture

## 1.1 Fundamentals of Operating Systems

### 1.1.1 What is an Operating System?
A computer system consists of two primary operational domains: **Hardware** (tangible physical and electronic components such as the Central Processing Unit, Random Access Memory, storage drives, and peripheral controllers) and **Software** (programs, data structures, and instruction sets executed by the processor).

> [!info] Definition: Operating System (OS)
> An **Operating System** is the chief software component of a computer system. It acts as an intermediary between user applications and the raw underlying hardware, responsible for managing, virtualizing, and arbitrating all hardware resources (processing time, main memory, physical storage, and I/O devices) while enforcing system protection, security, and access control.

```mermaid
flowchart TD
    subgraph UsersApplications["User & Application Tier"]
        U1["End Users / Operators"]
        App1["Application Programs (Compilers, Web Browsers, Databases)"]
    end

    subgraph OperatingSystemTier["Operating System Tier (Chief Software Component)"]
        direction TB
        UI["User Interface (CLI / GUI)"]
        subgraph Subsystems["Core Subsystem Managers"]
            direction LR
            MM["Memory<br/>Manager"]
            PM["Processor<br/>Manager"]
            DM["Device<br/>Manager"]
            FM["File<br/>Manager"]
        end
        NM["Network Manager (Distributed / Cloud Services)"]
    end

    subgraph HardwareTier["Hardware Tier (Physical Infrastructure)"]
        CPU["Central Processing Unit (CPU)"]
        RAM["Main Memory (RAM)"]
        Storage["Secondary Storage (SSD / HDD)"]
        IO["I/O Peripherals & Network Interfaces"]
    end

    UsersApplications --> UI
    UI --> Subsystems
    Subsystems <--> NM
    Subsystems --> HardwareTier
```

The operating system executes two primary, non-negotiable responsibilities:
1. **Resource Arbitration:** Enforcing policies that resolve:
   - *Who* gets access to each system resource.
   - *When* access is granted.
   - *How much* time or capacity is allocated.
2. **Resource Allocation and Deallocation:** Dynamically reserving physical resources upon valid request and reclaiming them cleanly when operations complete or terminate.

---

## 1.2 Operating System Subsystem Architecture

Modern operating systems are constructed from modular subsystem managers. Each manager performs a specialized role while interacting continuously with neighboring managers to maintain system integrity.

```mermaid
flowchart LR
    subgraph CoreManagers["The Four Core Subsystem Managers"]
        direction TB
        MemMgr["1. Memory Manager<br/>• RAM Allocation & Tracking<br/>• Memory Protection<br/>• Address Translation"]
        ProcMgr["2. Processor Manager<br/>• CPU Scheduling<br/>• Process State Transitions<br/>• Multiprogramming"]
        DevMgr["3. Device Manager<br/>• Peripheral Allocation<br/>• Device Drivers & Ports<br/>• Buffering & Spooling"]
        FileMgr["4. File Manager<br/>• File System Structure<br/>• Access Rights Enforcement<br/>• Secondary Storage Mapping"]
    end

    subgraph PeripheralManagers["Coordination & Interface Layers"]
        NetMgr["Network Manager<br/>(Coordinates Shared Network Resources)"]
        UserInt["User Interface<br/>(CLI & GUI Command Interpretation)"]
    end

    CoreManagers <===> NetMgr
    CoreManagers <===> UserInt
```

### 1.2.1 Main Memory Manager
Main Memory (Random Access Memory, RAM) is the high-speed workspace where instructions and active data must reside for the CPU to execute them.
- **Volatile Storage:** RAM requires an uninterrupted electrical current to maintain its state; disconnecting power results in instantaneous data loss.
- **Subsystem Responsibilities:**
  1. *Validation:* Checks the validity and legality of every incoming memory request from active processes.
  2. *Allocation & Mapping:* Assigns contiguous or virtual address blocks to incoming programs.
  3. *Protection:* Strictly guards the memory block assigned to the operating system kernel from unauthorized user-space mutation.
  4. *Deallocation & Reclaiming:* Reclaims allocated memory upon job termination and compacts/rearranges fragmented areas.

> [!note] Firmware and Read-Only Memory (ROM)
> In contrast to volatile RAM, **Read-Only Memory (ROM)** is permanent, non-volatile memory embedded on the motherboard. ROM stores the system firmware (BIOS / UEFI), which contains the initialization instructions executed immediately upon powering on the computer to locate, verify, and load the operating system bootloader from secondary storage into RAM.

### 1.2.2 Processor Manager
The Processor Manager controls access to the Central Processing Unit (CPU) and tracks the lifecycle of every active program in execution (a **process**).
- **Process Traffic Controller:** When a process completes its task, blocks for an I/O operation, or exhausts its allocated execution time slice (quantum), the Processor Manager interrupts execution, preserves state registers, reclaims the CPU, and assigns it to the next ready process.
- **Multicore & Multiprocessor Coordination:** On modern multicore processors, the Processor Manager orchestrates load balancing, thread affinities, and synchronization to avoid cache thrashing and deadlocks.

### 1.2.3 Device Manager
The Device Manager monitors, configures, and interfaces with all physical peripherals connected to the computer system (monitors, keyboards, storage disk controllers, printers, USB buses, and network cards).
- **Subsystem Responsibilities:**
  1. Identifies each peripheral device uniquely and attaches appropriate device drivers.
  2. Implements device allocation policies (dedicated allocation, shared allocation, or virtual spooling).
  3. Initiates device operations and monitors status registers and hardware interrupts.
  4. Reclaims devices upon process completion.

### 1.2.4 File Manager
The File Manager maintains the logical structure, hierarchical directories, and physical storage records for every file on the system (data files, compiled binaries, shell scripts, and system utilities).
- **Subsystem Responsibilities:**
  1. *Access Permissions:* Enforces strict access controls (read-only, read-write, execute, append, delete).
  2. *Storage Allocation:* Determines how file bytes are organized onto physical storage blocks (contiguous, linked, or indexed block allocation).
  3. *Cataloging & Indexing:* Maintains directories, file allocation tables, inodes, and metadata pointers for rapid retrieval.

### 1.2.5 Network Manager & User Interface
- **Network Manager:** Required in networked and distributed operating systems. Coordinates communications across local and wide-area networks, enabling authorized sharing of distributed memory, remote CPUs, network storage (NAS/SAN), databases, and printers.
- **User Interface (UI):** Direct user-facing component that accepts commands and translates them into system requests:
  - **Command-Line Interface (CLI):** Text-driven terminal shell requiring precise syntax, flags, and keyword commands. Offers high automation capability through scripting.
  - **Graphical User Interface (GUI):** Visual desktop environment with windows, icons, menus, and pointer devices (WIMP). Lowers cognitive barrier for non-technical users.

---

## 1.3 Subsystem Cooperation: A Complete Interaction Lifecycle

No operating system manager functions in isolation. A single routine user action triggers a coordinated cascade across all subsystem managers.

```mermaid
sequenceDiagram
    autonumber
    actor User as User / Mouse
    participant DM as Device Manager
    participant UI as User Interface
    participant PM as Processor Manager
    participant FM as File Manager
    participant MM as Memory Manager
    participant CPU as CPU Execution Core
    participant Disk as Secondary Storage

    User->>DM: Double-clicks application icon on desktop
    DM->>UI: Dispatches hardware mouse interrupt & coordinates
    UI->>PM: Submits request to launch executable program
    PM->>PM: Acknowledges request (displays waiting/loading cursor)
    PM->>MM: Checks if program binary already resides in RAM
    alt Program Not In Main Memory
        MM->>FM: Requests program file location on disk
        FM->>Disk: Calculates block cluster address on storage
        Disk-->>DM: Reads binary stream from physical disk sectors
        DM-->>MM: Streams raw executable bytes to Memory Manager
    end
    MM->>MM: Allocates contiguous/virtual memory space & records base addresses
    MM->>PM: Signals memory allocation ready for execution
    PM->>CPU: Schedules process thread & loads program counter
    CPU->>CPU: Executes application logic & user instructions
    alt User Modifies and Saves File
        CPU->>FM: Dispatches file write request
        FM->>DM: Transmits write payload and block coordinates
        DM->>Disk: Flushes data blocks to persistent storage
    end
    CPU->>PM: Process terminates or yields execution
    PM->>MM: Deallocates memory space and updates free lists
    PM->>UI: Updates display window to render completed status
```

---

## 1.4 Evolution of Computing Hardware and Operating Systems

Operating system architectures have evolved in direct synchronization with underlying semiconductor breakthroughs and hardware paradigms.

### 1.4.1 Moore's Law and Hardware Classifications
In 1965, Gordon Moore posited that the number of transistors packed onto an integrated circuit would double approximately every 18 to 24 months, with per-component cost declining exponentially. This exponential trajectory transformed computing systems across five operational tiers:

| Computing Platform | Typical Operating Systems | Primary Architectural Focus |
| :--- | :--- | :--- |
| **Supercomputers** | Linux, UNIX custom microkernels | Extreme parallel throughput, petaflop processing, scientific MPI |
| **Mainframe Computers** | IBM z/OS, Linux, UNIX | High-volume I/O, enterprise transaction consistency (ACID), zero downtime |
| **Workstations & Servers** | Linux, Windows Server, macOS Server, UNIX | Multi-tenant virtualization, containerization, microservice orchestration |
| **Laptops & Desktops** | Microsoft Windows, macOS, Linux distributions | Responsive GUI, interactive multimedia, user-friendly device plug-and-play |
| **Mobile & Embedded / IoT** | Android, iOS, FreeRTOS, Embedded Linux | Power conservation, minimal memory footprints, real-time sensor processing |

### 1.4.2 Historical Timeline of Operating Systems

```mermaid
timeline
    title Evolution of Operating Systems & Hardware
    1940s : First Generation : Main console operation : Plugboards & vacuum tubes : Manual register inspection : Grace Hopper's first computer bug (moth in relay)
    1950s : Second Generation : Transistors & magnetic tapes : Human machine operators : Batch processing introduced : I/O buffers and record blocking to reduce CPU idle time
    1960s : Third Generation : Integrated Circuits (ICs) : Multiprogramming (passive interrupts & active time-slicing) : Slower I/O vs faster CPU discrepancy managed
    1970s : Fourth Generation (Early) : Virtual memory systems developed : Overcomes physical RAM limitations : Commercial banking automation reaches public terminals
    1980s : Fourth Generation (Mid) : VLSI & Microprocessors : Personal Computers (PCs) flourish : Firmware on motherboards : Multiprocessing (multi-CPU) architectures
    1990s : The Networked Era : World Wide Web (WWW) emerges : Internet-connected operating systems : Heightened network security demands : Multimedia computing
    2000s : Modern Virtualization : Hypervisors & Virtual Machines (VMs) : Multicore processors (dual/quad core chips) : Shared cache and memory arbitration
    2010s-Present : Cloud & Pervasive Systems : Mobile smartphone ubiquity (iOS, Android) : Distributed cloud clusters : Extreme multicore scalability : IoT & RTOS
```

> [!example] Historical Note: Dr. Grace Hopper and the First Computer Bug
> In 1947, while working on the Harvard Mark II electromechanical computer, Dr. Grace Hopper and her engineering team investigated an unexplained machine stoppage. Inside relay #70 of Panel F, they discovered a moth trapped between the contact points. They taped the moth into their logbook with the entry: *"First actual case of bug being found."* This incident popularized the terms **debugging** and **bug** in software engineering.

---

## 1.5 Taxonomy and Classifications of Operating Systems

Operating systems are categorized based on two primary operational criteria: **Response Time** (the latency elapsed between receiving an input stimulus and producing an output reaction) and the **Method of Data Entry**.

```mermaid
flowchart TD
    subgraph OSTypes["Operating System Classifications"]
        direction TB
        Batch["1. Batch Systems<br/>• Non-interactive grouping<br/>• Metric: Throughput<br/>• Turnaround: Hours to days"]
        Interactive["2. Interactive Systems<br/>• Direct terminal engagement<br/>• Time-sliced CPU sharing<br/>• Turnaround: Seconds to minutes"]
        RTOS["3. Real-Time Systems (RTOS)<br/>• Deterministic deadlines<br/>• Time-critical control<br/>• Turnaround: Microseconds to milliseconds"]
        Hybrid["4. Hybrid Systems<br/>• Mixed workload<br/>• Interactive foreground<br/>• Batch background execution"]
        Embedded["5. Embedded Systems<br/>• Dedicated microcontrollers<br/>• Lean footprint, ROM kernel<br/>• Non-interchangeable software"]
    end
```

### 1.5.1 Batch Systems
- **Mechanics:** User jobs are collected into batches and submitted as a single bundle. The operating system processes jobs sequentially without user interaction.
- **Performance Metric:** Measured by **throughput** (the total number of jobs completed per unit of time) rather than immediate response latency.
- **Turnaround:** Ranging from hours to days. Ideal for bulk payroll calculations, end-of-month financial reconciliations, and batch billing runs.

### 1.5.2 Interactive Systems
- **Mechanics:** Designed for direct, conversational interaction between users and running programs via terminals or GUIs.
- **Architecture:** The CPU shares its processing time across multiple concurrent jobs using round-robin time slicing, providing rapid turnaround for iterative program authoring and debugging.
- **Turnaround:** Fractions of a second to a few minutes.

### 1.5.3 Real-Time Operating Systems (RTOS)
Used in mission-critical, time-sensitive environments where the **predictable timeliness** of a computation is as critical as its logical correctness.
- **Hard Real-Time Systems:** Missing an execution deadline constitutes a catastrophic system failure (e.g., flight control fly-by-wire avionics, nuclear reactor monitoring, missile guidance systems, and medical defibrillators).
- **Soft Real-Time Systems:** Missing a deadline results in degraded performance or quality of service, but does not cause total physical destruction (e.g., multimedia video streaming, telecommunications packet routing, and industrial automated manufacturing sensors).

### 1.5.4 Hybrid and Embedded Systems
- **Hybrid Operating Systems:** Combines interactive and batch capabilities. Supports interactive user sessions in the foreground while executing compute-heavy batch workloads in the background during idle CPU cycles.
- **Embedded Operating Systems:** Specialized, lean operating systems burned directly into non-volatile ROM/Flash chips embedded within consumer and industrial appliances (automobiles, elevators, IoT edge nodes, and smart thermostats). Characteristics include a minimal microkernel, highly constrained memory footprints, and non-interchangeable software configurations.

---

## 1.6 Role and Objectives of the Software Designer

The overarching goal of an operating system architect is to **maximize the utilization of physical resources (memory, processing cores, storage devices, and communication channels) while minimizing downtime and operational latency**.

In designing an operating system, the system architect must balance complex competing constraints:
- Available RAM physical limits and hardware memory protection mechanisms.
- Number, type, and cache coherence of available CPU cores.
- Variety and throughput capabilities of supported peripheral hardware.
- High-assurance security and cryptographic access barriers against network intrusions.

---

# Topic 2: Early Memory Management Schemes, Allocation Strategies & Dynamic Compaction

## 2.1 The Memory Management Problem

System throughput and computing performance are inextricably bound to memory management:
1. The **volume of physical memory** available to concurrent programs.
2. The **algorithmic efficiency** with which the Memory Manager allocates, monitors, protects, and reclaims memory blocks during active execution.

> [!info] Main Memory (RAM) vs. Secondary Storage (SSD/HDD)
> Both main memory and secondary storage measure capacity in bytes (KB, MB, GB, TB) and hold binary programs and data. However, their physical mechanisms diverge:
> - **Main Memory (Primary Storage):** High-speed, semiconductor-based, byte-addressable, and **volatile**. All program instructions must be staged into RAM before the CPU can fetch and execute them.
> - **Secondary Storage (Persistent Storage):** Magnetic or flash-based (HDD/SSD), block-addressable, significantly slower (orders of magnitude greater latency), and **non-volatile**.

```mermaid
flowchart TD
    subgraph MemoryHierarchy["Memory Hierarchy & Access Latency"]
        direction TB
        Registers["CPU Registers (~0.5 - 1 ns)"]
        Cache["L1/L2/L3 SRAM Caches (~1 - 10 ns)"]
        RAM["Main Memory - DRAM (~50 - 100 ns)"]
        SSD["Secondary Storage - NVMe / Flash SSD (~10 - 100 µs)"]
        HDD["Secondary Storage - Magnetic Hard Disk (~5 - 10 ms)"]
    end
    Registers --> Cache --> RAM --> SSD --> HDD
```

### 2.1.1 The PC Bootstrapping Sequence
The bootstrapping process demonstrates how firmware bridges permanent non-volatile storage and volatile main memory:
1. Power is applied to the motherboard; CPU hardware registers are initialized to a hardwired memory address pointing to the **ROM BIOS / UEFI** firmware.
2. The firmware executes the **Power-On Self-Test (POST)** to verify processor registers, RAM modules, device buses, and hardware controllers.
3. The BIOS queries CMOS settings to determine the prioritized boot sequence (NVMe SSD, SATA HDD, USB Flash Drive, or Network PXE).
4. The initial sector (Master Boot Record / EFI System Partition) is loaded into RAM, transferring execution control to the OS **bootloader** (e.g., GRUB or Windows Boot Manager).
5. The bootloader loads the core operating system kernel into protected RAM, initializes the Memory Manager and Processor Manager, and transfers control to the kernel init process.

---

## 2.2 Four Foundational Early Memory Allocation Schemes

To trace the development of modern virtual memory, operating system engineering evaluates four historical memory allocation architectures.

```mermaid
flowchart TD
    subgraph EarlyAllocationSchemes["Taxonomy of Early Memory Allocation Schemes"]
        direction TB
        S1["1. Single-User Contiguous Allocation<br/>• Monolithic memory<br/>• Exactly 1 active program<br/>• No multiprogramming"]
        S2["2. Fixed Partitions (Static)<br/>• Memory carved into static slots<br/>• Supports multiprogramming<br/>• Suffers from Internal Fragmentation"]
        S3["3. Dynamic Partitions (Variable)<br/>• Partitions carved per job size<br/>• First-Come, First-Served<br/>• Suffers from External Fragmentation"]
        S4["4. Relocatable Dynamic Partitions<br/>• Compaction / Defragmentation<br/>• Hardware Relocation & Bounds Registers<br/>• Dynamic Address Translation"]
    end
    S1 --> S2 --> S3 --> S4
```

### 2.2.1 Scheme 1: Single-User Contiguous Allocation
In early computing systems (late 1940s and early 1950s), the entire physical memory was allocated contiguously to a single active program at any given time.
- **Workflow:**
  1. The Memory Manager checks the size of an incoming job from the submission queue.
  2. If the job size is smaller than or equal to total available user memory space, the entire program is loaded into memory starting from the boundary of the OS space.
  3. The job executes to completion.
  4. Upon termination, the Memory Manager clears the memory space, reclaims the entire partition, and evaluates the next job in the queue.
- **Severe Limitations:**
  - Zero support for multiprogramming: CPU remains idle whenever the running job blocks for slow I/O devices (magnetic tape reads).
  - Unused memory capacity is completely wasted.
  - Commercially unviable for modern multi-user enterprises.

### 2.2.2 Scheme 2: Fixed Partitions
Introduced to enable **multiprogramming** by partitioning main memory into multiple discrete, static regions.
- **Mechanics:**
  - Main memory is subdivided into fixed partitions during system configuration (reconfiguration requires a full operating system reboot).
  - Each partition can host **exactly one job** at a time.
  - The Memory Manager tracks the state of each partition using a structured **Memory Table**:

| Partition Size | Memory Start Address | Current Access / Job | Partition Status |
| :--- | :--- | :--- | :--- |
| **100 KB** | `200K` | Job 1 (80 KB) | Busy |
| **25 KB** | `300K` | Job 4 (25 KB) | Busy |
| **25 KB** | `325K` | — | **Free** |
| **50 KB** | `350K` | Job 2 (30 KB) | Busy |

- **Failure Modes & Fragmentation:**
  - If incoming jobs are significantly larger than the available partitions, they cannot be loaded and suffer extensive turnaround delays.
  - If a job is smaller than its assigned fixed partition, the leftover unused memory within that partition cannot be allocated to any other process. This phenomenon is known as **Internal Fragmentation**.

> [!warning] Definition: Internal Fragmentation
> **Internal Fragmentation** is the memory waste occurring *inside* an allocated partition when the memory space assigned to a job is larger than the actual memory requested or required by that job. Because the entire fixed partition is reserved for a single process, the residual space remains unusable by all other jobs.

### 2.2.3 Scheme 3: Dynamic Partitions
Dynamic Partitioning eliminates internal fragmentation by allocating to each incoming job **only the exact volume of contiguous memory requested** when the job is loaded.
- **Mechanics:**
  - Memory is not subdivided in advance.
  - When Job 1 arrives requesting 200 KB, the Memory Manager carves out a 200 KB partition exactly. When Job 2 arrives requesting 150 KB, a 150 KB block is carved out immediately adjacent.
  - As long as initial jobs enter sequentially, memory utilization approaches 100%.
- **Emergence of External Fragmentation:**
  - As jobs complete execution in unpredictable order, they leave arbitrary empty holes throughout the address space.
  - When new jobs arrive, their sizes may not match the vacated holes.
  - Memory becomes peppered with tiny non-contiguous blocks of free memory. Even if the *sum* of all free spaces is more than enough to satisfy an incoming job, the job cannot load because it requires a single **contiguous** allocation. This is known as **External Fragmentation**.

> [!warning] Definition: External Fragmentation
> **External Fragmentation** is the memory waste occurring *between* allocated memory blocks when total free physical memory is mathematically sufficient to satisfy a process request, but the free space is fragmented into scattered, non-contiguous holes such that no single contiguous block is large enough to load the job.

---

## 2.3 Partition Allocation Algorithms: First-Fit vs. Best-Fit

When a process requests memory in a system with variable free blocks, the Memory Manager must apply an allocation algorithm to select an appropriate block from the free list.

```mermaid
flowchart TD
    subgraph FirstFitAlg["First-Fit Memory Allocation"]
        FF_List["Free List Ordered by:<br/>Memory Address (Low to High)"]
        FF_Search["Scan list from beginning;<br/>Select the FIRST block >= Job Size"]
        FF_Adv["Advantage: Fast allocation;<br/>Minimal search overhead"]
        FF_Dis["Disadvantage: Wastes memory;<br/>Premature external fragmentation"]
        FF_List --> FF_Search --> FF_Adv & FF_Dis
    end

    subgraph BestFitAlg["Best-Fit Memory Allocation"]
        BF_List["Free List Ordered by:<br/>Block Size (Smallest to Largest)"]
        BF_Search["Scan ENTIRE list;<br/>Select SMALLEST block >= Job Size"]
        BF_Adv["Advantage: Minimizes leftover hole size;<br/>Preserves larger contiguous blocks"]
        BF_Dis["Disadvantage: High search overhead;<br/>Generates tiny unusable slivers"]
        BF_List --> BF_Search --> BF_Adv & BF_Dis
    end
```

### 2.3.1 Comparative Analysis: First-Fit vs. Best-Fit

| Dimension | First-Fit Allocation | Best-Fit Allocation |
| :--- | :--- | :--- |
| **List Organization** | Ordered sequentially by **memory address** (from lowest memory location to highest). | Ordered strictly by **memory block size** (from smallest block to largest block). |
| **Search Strategy** | Scans from start of list and stops at the **very first block** large enough to hold the job. | Must search the **entire table** to find the smallest block that fits the job. |
| **Allocation Speed** | **Fast:** Halts scanning immediately upon discovering a suitable hole. | **Slower:** Incurs high processing overhead evaluating every entry or re-sorting lists. |
| **Memory Efficiency** | Tends to fragment lower memory addresses rapidly; leaves large blocks intact at higher addresses. | Minimizes unused residual space in the allocated block, reducing immediate space loss. |
| **Fragment Characteristics**| Produces medium-sized leftover fragments that may still accommodate smaller jobs. | Produces microscopic leftover holes ("slivers") that are too small for any real process to utilize. |

### 2.3.2 Bookshelf Analogy
- **Best-Fit:** Imagine organizing books onto shelves where shelves are ordered strictly by height. When a new book arrives, you search every shelf to find the tightest fit so minimal vertical gap is wasted.
- **First-Fit:** You walk past the shelves starting at the bottom and push the book into the very first shelf that has sufficient clearance, regardless of whether a tighter fit exists higher up.

### 2.3.3 Hypothetical Alternatives: Next-Fit and Worst-Fit
- **Next-Fit:** Begins scanning from the memory location of the *last allocated block* rather than restarting from the beginning of the list each time. Distributes allocations more evenly across memory, preventing excessive fragmentation at the bottom.
- **Worst-Fit:** Allocates the *largest available free block* to the job. The theoretical rationale is that subtracting a job from the largest block will leave a substantial residual hole that is still large enough to comfortably accommodate another process. While useful in theoretical modeling, it performs poorly in actual systems.

---

## 2.4 Deallocation Mechanics in Dynamic Partition Systems

When a process terminates, the Memory Manager must reclaim its physical space and maintain the integrity of the free memory tables. In a dynamic-partition system, deallocation is classified into three topological cases depending on the adjacency of the released block:

```mermaid
flowchart TD
    subgraph DeallocationCases["The Three Dynamic Deallocation Cases"]
        direction TB
        C1["Case 1: Adjacent to ONE Free Block<br/>• Released block is directly bordered by 1 free block.<br/>• Action: Merge the two blocks into a single combined entry.<br/>• Starting address set to lowest boundary; sizes summed."]
        C2["Case 2: Between TWO Free Blocks<br/>• Released block sits directly between two existing free blocks.<br/>• Action: Merge all three partitions into one large contiguous block.<br/>• Starting address set to smallest beginning address; entry 3 marked null."]
        C3["Case 3: Isolated Block (Surrounded by Busy Blocks)<br/>• Released block has busy allocations on both boundaries.<br/>• Action: Add a new entry into the Free List.<br/>• Replace an available null entry slot in the memory table."]
    end
```

### 2.4.1 Case 1: Joining Two Free Blocks
- **Scenario:** The released memory block sits immediately adjacent to one existing free memory block (either above or below).
- **Execution:**
  - Let Job A release a block of size $200$ at address $7600$.
  - An existing free block of size $5$ resides at address $7800$ (or immediately adjacent).
  - The Memory Manager updates the entry's starting address to reflect the lowest address ($7600$) and sums the sizes:
    $$\text{New Combined Size} = 200 + 5 = 205 \text{ units}$$
  - The total number of free entries in the table remains unchanged.

### 2.4.2 Case 2: Joining Three Free Blocks
- **Scenario:** The released memory block is sandwiched directly between two existing free memory blocks.
- **Execution:**
  - Example: Free block of size $20$ at starting address $7560$; released block of size $200$ at address $7580$; adjacent free block of size $205$ at address $7780$.
  - The Memory Manager merges all three partitions into a single contiguous entry:
    $$\text{Total Unified Size} = 20 + 200 + 205 = 425 \text{ units}$$
  - The starting address is set to the lowest boundary ($7560$).
  - The second redundant free list entry is cleared and assigned a **null entry** status, freeing up an entry in the table.

### 2.4.3 Case 3: Deallocating an Isolated Block
- **Scenario:** The released memory block is isolated from all other free blocks (both upper and lower boundaries are occupied by busy active jobs).
- **Execution:**
  - The released block cannot be merged with neighboring blocks.
  - The Memory Manager searches the Free List for an available **null entry** slot.
  - The starting address and size of the released block are written into this newly allocated slot in the Free List.

---

## 2.5 Relocatable Dynamic Partitions: Compaction & Hardware Registers

### 2.5.1 Memory Compaction (Defragmentation)
To solve the external fragmentation inherent in dynamic partitions, the operating system employs **Memory Compaction** (also termed *defragmentation* or *garbage collection*).
- **Process:** The Memory Manager halts active processing, relocates running programs toward one contiguous boundary of memory (typically starting directly above the operating system kernel), and consolidates all scattered empty holes into a single, unified free memory partition.
- **Outcome:** Waiting jobs that previously could not load due to fragmented space can now fit into the consolidated free partition.

```mermaid
flowchart LR
    subgraph BeforeCompaction["(a) Memory Before Compaction"]
        OS1["OS (10K)"]
        J1["Job 1 (40K)"]
        H1["Free Hole (30K)"]
        J2["Job 2 (50K)"]
        H2["Free Hole (66K)"]
    end

    subgraph AfterCompaction["(b) Memory After Compaction"]
        OS2["OS (10K)"]
        J1b["Job 1 (40K)"]
        J2b["Job 2 (50K)"]
        BigHole["Consolidated Free Partition (96K)<br/>--> Fits Job 6 (84K)!"]
    end

    BeforeCompaction ==>|Compaction / Relocation| AfterCompaction
```

### 2.5.2 Hardware Assistance: Bounds & Relocation Registers
Relocating a program in physical memory invalidates all absolute memory addresses embedded in its code (such as jump targets, function pointers, and global variable addresses). To execute compaction without manually recompiling or patching binary code, modern computer architectures implement **Hardware Address Translation Registers**:

```mermaid
flowchart LR
    subgraph CPUExecution["CPU Instruction Execution"]
        LogicalAddr["Logical Address<br/>(Program Relative: 0 to L)"]
    end

    subgraph HardwareCheck["Hardware Protection & Translation Unit"]
        direction TB
        BoundsCheck{"Is Logical Address < Bounds Register?"}
        RelocAdd["Physical Address = Logical Address + Relocation Register"]
    end

    subgraph PhysicalMemoryLocation["Physical RAM Address"]
        PhysicalRAM["Physical RAM Word"]
        TrapErr["Memory Protection Fault (Trap to Kernel)"]
    end

    LogicalAddr --> BoundsCheck
    BoundsCheck -- "No (Out of Bounds)" --> TrapErr
    BoundsCheck -- "Yes (Legal)" --> RelocAdd
    RelocAdd --> PhysicalRAM
```

1. **Bounds Register (Protection):**
   - Stores the maximum legal logical address or length of the allocated partition.
   - For every memory access instruction generated by the CPU, hardware compares the logical address against the Bounds Register. If the program attempts to read or write an address beyond this bound, the CPU triggers a **Memory Protection Fault** interrupt, halting execution before memory corruption can occur.
2. **Relocation Register (Base Address Translation):**
   - Holds the physical base memory address where the program currently resides in RAM.
   - Whenever a program instruction references an address, the hardware automatically adds the contents of the Relocation Register to the logical address before placing the signal onto the physical memory bus:
     $$\text{Physical Address} = \text{Logical Address} + \text{Contents of Relocation Register}$$
   - When the Memory Manager moves a program during compaction, it updates **only the value in the Relocation Register**. The executable binary code requires zero internal modification.

### 2.5.3 Compaction Overhead and Timing Strategies
Compaction is computationally expensive. Moving megabytes or gigabytes of memory blocks consumes substantial CPU cycles and suspends all user-space execution. 

System designers optimize compaction timing by triggering the routine under specific conditions:
1. **On-Demand Allocation Failure:** Trigger compaction only when an incoming job cannot find a contiguous block, but total free memory is greater than or equal to the requested size.
2. **Threshold Occupancy:** Trigger compaction when the percentage of busy fragmented memory crosses a predefined threshold (e.g., $75\%$ fragmentation).
3. **Queue Wait-Time Expiration:** Trigger compaction when one or more jobs have lingered in the waiting queue beyond a maximum tolerated latency window.
4. **Prescribed Time Intervals:** Execute periodic defragmentation during scheduled low-load operational periods.

---

# Topic 3: Virtual Memory Management: Paging, Segmentation, and Caching

## 3.1 Paged Memory Allocation

### 3.1.1 Fundamentals and Non-Contiguous Allocation
Early memory schemes required allocating jobs into single contiguous blocks of physical memory, resulting in severe internal or external fragmentation. **Paged Memory Allocation** eliminates the requirement for contiguous memory allocation by dividing both the incoming program and physical memory into fixed-sized blocks.

```mermaid
flowchart LR
    subgraph LogicalJob["User Program (Job Space)"]
        direction TB
        P0["Page 0 (Fixed Size: S)"]
        P1["Page 1 (Fixed Size: S)"]
        P2["Page 2 (Fixed Size: S)"]
        P3["Page 3 (Fixed Size: S)"]
    end

    subgraph MemoryMapping["OS Address Translation"]
        PMT["Page Map Table (PMT)<br/>Page 0 -> Frame 8<br/>Page 1 -> Frame 2<br/>Page 2 -> Frame 5<br/>Page 3 -> Frame 11"]
    end

    subgraph PhysicalMemory["Physical RAM (Main Memory)"]
        direction TB
        F2["Page Frame 2 (Page 1)"]
        F5["Page Frame 5 (Page 2)"]
        F8["Page Frame 8 (Page 0)"]
        F11["Page Frame 11 (Page 3)"]
    end

    LogicalJob --> PMT --> PhysicalMemory
```

- **Pages:** The fixed-sized divisions of an incoming program or job.
- **Page Frames (Frames):** The fixed-sized physical slots in main memory engineered to accommodate exactly one page.
- **Sectors:** The smallest non-divisible physical storage block on secondary storage (disk/flash).
- **The Ideal Condition:** For maximum architectural efficiency, **$\text{Page Size} = \text{Page Frame Size} = \text{Disk Sector Size}$**.

#### Benefits and Trade-Offs of Basic Paging
- **Elimination of External Fragmentation:** Because any free page frame can house any program page, memory compaction is completely eliminated.
- **Internal Fragmentation Confined to Last Page:** Internal fragmentation occurs solely in the job's final page frame if the program's total size is not an exact multiple of the page size.
- **Architectural Trade-Off:** The operating system incurs increased runtime overhead to maintain and query lookup tables for every active job.

---

### 3.1.2 Paging Tracking Tables: JT, PMT, and MMT
To coordinate non-contiguous allocation, the Memory Manager maintains three dedicated data structures in the operating system's reserved memory partition:

```mermaid
flowchart TD
    subgraph TableArchitecture["The Three Foundational Paging Data Structures"]
        direction TB
        JT["<b>1. Job Table (JT)</b><br/>• System-wide table tracking every active job.<br/>• Fields: Job Size, PMT Memory Location."]
        PMT["<b>2. Page Map Table (PMT)</b><br/>• One private table per active job.<br/>• Fields: Page Number, Page Frame Number, Status / Control Bits."]
        MMT["<b>3. Memory Map Table (MMT)</b><br/>• System-wide table tracking physical RAM allocation.<br/>• Fields: Page Frame Location, Free / Busy Status."]
    end
    JT -->|Points to Location of| PMT
    PMT -->|Maps to Allocated Slots in| MMT
```

#### Job Table Lifecycle
When an active job completes execution, the operating system releases its corresponding entry in the Job Table, frees its assigned page frames in the Memory Map Table, and reallocates the table slot to incoming queued jobs.

---

### 3.1.3 Mathematical Address Resolution and Page Displacement
When a program executes, CPU instructions reference logical addresses within the job's private address space ($0 \le \text{Logical Address} < \text{Job Size}$). The hardware Memory Management Unit (MMU) dynamically translates this into an absolute physical memory address using **Page Displacement (Offset)**:

$$\text{Page Number} = \left\lfloor \frac{\text{Job Space Address}}{\text{Page Size}} \right\rfloor$$

$$\text{Displacement (Offset)} = \text{Job Space Address} \pmod{\text{Page Size}}$$

$$\text{Physical Address} = (\text{Page Frame Number} \times \text{Page Frame Size}) + \text{Displacement}$$

```mermaid
flowchart LR
    subgraph LogicalAddr["CPU Logical Address"]
        LA["Logical Byte Address (e.g., 1518)"]
    end

    subgraph MMU_Math["MMU Mathematical Translation"]
        Div["Divide by Page Size (512)"]
        Div --> Quot["Quotient = Page 1"]
        Div --> Rem["Remainder = Displacement 6"]
    end

    subgraph PMT_Lookup["PMT Resolution"]
        Quot --> PMT_Look["Lookup Page 1 in PMT<br/>--> Page Frame 3"]
    end

    subgraph BaseOffsetCalc["Physical Address Calculation"]
        Calc["(3 * 512) + 6 = 1536 + 6 = 1542"]
    end

    subgraph RAM_Target["Physical RAM"]
        RAM["Physical Byte Address: 1542"]
    end

    LogicalAddr --> MMU_Math
    PMT_Lookup --> BaseOffsetCalc
    BaseOffsetCalc --> RAM_Target
```

#### Worked Numerical Examples

##### Example 1: Basic Address Resolution
- **Parameters:** Page Size = $512\text{ bytes}$, Target Logical Address = Byte $1076$.
- **Calculation:**
  $$\text{Page Number} = \lfloor 1076 / 512 \rfloor = 2$$
  $$\text{Displacement} = 1076 \pmod{512} = 52$$
- **Verdict:** The target data resides on **Page 2 at displacement 52**.

##### Example 2: Out-of-Bounds and Boundary Constraints
- **Parameters:** Page Size = $4096\text{ bytes}$, Logical Address = Byte $6134$.
  $$\text{Page Number} = \lfloor 6134 / 4096 \rfloor = 1, \quad \text{Displacement} = 6134 \pmod{4096} = 2038$$
- **Boundary Rules:**
  1. *Smallest possible displacement:* $0$ (the very first byte of the page frame).
  2. *Largest legal displacement:* $\text{Page Size} - 1$ ($4095$ for a $4096$-byte page). A displacement $\ge 4096$ indicates an illegal address residing in another page.
  3. *Out-of-Bounds Handling:* If the calculated page number exceeds the total number of pages defined in the Job Table, the operating system raises a **Memory Boundary Error** trap, terminating the offending program.

##### Example 3: Full Physical Address Derivation
- **Parameters:** A system with page size and page frame size of $512\text{ bytes}$. A job's PMT indicates that Page 0 is in Frame 5, and Page 1 is in Frame 3. Locate logical Byte $1518$:
  1. $\text{Page Number} = \lfloor 1518 / 512 \rfloor = 1$, $\text{Displacement} = 1518 \pmod{512} = 6$.
  2. PMT lookup for Page 1 returns **Page Frame 3**.
  3. $\text{Starting Address of Frame} = 3 \times 512 = 1536$.
  4. $\text{Absolute Physical Address} = 1536 + 6 = \mathbf{1542}$.

---

## 3.2 Demand Paging Memory Allocation

### 3.2.1 The Concept of Demand Paging
In basic paged allocation, the *entire* program must be loaded into memory prior to execution. **Demand Paging** removes this constraint: it loads only the active portions of a program into physical memory on demand.

> [!info] The Principle of Demand Paging
> Exploit program locality and structure:
> 1. Many large program modules are executed infrequently (e.g., error recovery routines, rare configuration handlers).
> 2. Mutually exclusive options (e.g., export to PDF vs. export to CSV) never execute simultaneously.
> 3. Large arrays and data structures can be accessed incrementally.

Demand paging introduces the foundation of **Virtual Memory**, providing users and applications with the illusion of an almost boundless main memory space backed by high-speed Direct Access Storage Devices (DASD / SSD).

---

### 3.2.2 The Page Fault Handling Cycle
When the CPU references a logical address whose corresponding page is not currently resident in main memory, hardware issues a specialized interrupt known as a **Page Fault**:

```mermaid
sequenceDiagram
    autonumber
    actor CPU as CPU (Instruction Execution)
    participant MMU as MMU / Hardware
    participant OS as OS Page Fault Handler
    participant Disk as Secondary Storage (SSD / Disk)
    participant RAM as Physical RAM Frame

    CPU->>MMU: Fetch instruction at logical address
    MMU->>MMU: Inspect Status Bit in PMT
    Note over MMU: Status Bit = 0 (Page Not in RAM!)
    MMU-->>OS: Trigger Page Fault Interrupt
    OS->>OS: Check MMT for empty page frames
    alt Empty Frame Available
        OS->>Disk: Read required page block
        Disk-->>RAM: Transfer page into free frame
    else Memory Full (Swapping Required)
        OS->>OS: Execute Page Replacement Policy (FIFO / LRU)
        opt Victim Page Modified (Dirty Bit = 1)
            OS->>Disk: Write victim page back to disk
        end
        OS->>Disk: Read incoming page
        Disk-->>RAM: Overwrite victim frame with new page
    end
    OS->>MMU: Update PMT (Status=1, Frame=Allocated, Reset Bits)
    OS-->>CPU: Restart interrupted instruction seamlessly
```

---

### 3.2.3 Status Bits in the Page Map Table
Under demand paging, each PMT entry is expanded to incorporate critical hardware status flags:

```mermaid
flowchart TD
    subgraph PMT_Entry["Demand Paging: Page Map Table Record Architecture"]
        direction LR
        P_Num["Page Number"]
        S_Bit["Status Bit<br/>(0 = On Disk, 1 = In RAM)"]
        M_Bit["Modified (Dirty) Bit<br/>(0 = Clean, 1 = Modified)"]
        R_Bit["Referenced Bit<br/>(0 = Uncalled, 1 = Called)"]
        F_Num["Page Frame Number"]
    end
```

| Bit Combination | Modified? | Referenced? | Architectural Meaning & Swap Action |
| :---: | :---: | :---: | :--- |
| **Case 1** | $0$ | $0$ | **Clean, Not Referenced:** Prime candidate for page eviction; no disk write-back required. |
| **Case 2** | $0$ | $1$ | **Clean, Recently Referenced:** Recently used, but pristine; eviction requires no disk write. |
| **Case 3** | $1$ | $0$ | **Modified, Not Referenced:** Modified in past execution cycles, but idle recently; must be written to disk before frame overwrite. |
| **Case 4** | $1$ | $1$ | **Modified, Recently Referenced:** Active working page; lowest priority for eviction. |

---

### 3.2.4 System Thrashing
If the operating system allocates too few page frames to a process, or if the process executes tight loops that cross page boundaries, the system spends more time servicing page faults than executing actual CPU instructions. This pathological state is known as **Thrashing**.

- **Cross-Job Thrashing:** Occurs when too many jobs are admitted to memory simultaneously, leaving insufficient page frames per job.
- **Intra-Job Thrashing:** Occurs within a single program when a loop continuously branches back and forth across a page boundary (e.g., loop body on Page 1 referencing array data on Page 2 in every single iteration).

---

## 3.3 Page Replacement Policies

When a page fault occurs and no page frames are free, the operating system must choose a resident page (the "victim") to swap out.

### 3.3.1 First-In, First-Out (FIFO) & Belady's Anomaly
The **FIFO** replacement algorithm tracks the arrival order of pages in physical memory, choosing the page that has resided in memory for the longest duration.

> [!warning] FIFO Anomaly (Belady's Anomaly)
> In classical intuition, providing a computer with more physical RAM should always reduce or maintain page faults. However, László Bélády proved in 1969 that under FIFO, **allocating additional page frames can actually cause an increase in the number of page faults** for certain page reference strings!

```mermaid
flowchart LR
    subgraph BeladyExample["Belady's FIFO Anomaly Case Study"]
        direction TB
        RS["Reference String: 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5"]
        F3["Allocated: 3 Frames --> Yields 9 Page Faults"]
        F4["Allocated: 4 Frames --> Yields 10 Page Faults! (Anomaly!)"]
        RS --> F3
        RS --> F4
    end
```

---

### 3.3.2 Least Recently Used (LRU) Replacement
The **LRU** algorithm evicts the page that has not been referenced for the longest period of time. LRU is grounded in the **Principle of Locality of Reference**: pages used recently are highly likely to be used again in the near future.
- **Stack Property:** LRU belongs to the class of *stack algorithms*, which are mathematically immune to Belady's Anomaly. Adding memory frames will **never** increase page faults under LRU.

#### Practical Hardware Implementations of LRU
Because sorting timestamps for every memory access is prohibitively expensive, hardware employs two low-overhead approximations:

```mermaid
flowchart TD
    subgraph LRU_Approximations["Practical Low-Overhead LRU Implementations"]
        direction TB
        subgraph ClockMethod["1. Clock Replacement Algorithm (Second Chance)"]
            direction LR
            Hand["Circular Queue Pointer (Clock Hand)"]
            PageBit{"Check Page Reference Bit"}
            Bit1["Bit = 1: Reset Bit to 0, advance pointer (Second Chance)"]
            Bit0["Bit = 0: Victim identified! Evict page immediately."]
            Hand --> PageBit
            PageBit -->|If 1| Bit1
            PageBit -->|If 0| Bit0
        end

        subgraph BitShiftMethod["2. Bit-Shifting Aging Register"]
            direction TB
            Reg["8-bit Aging Register per Frame (e.g., 10010000)"]
            Shift["At periodic clock ticks: Shift all registers right by 1 bit (drop LSB)."]
            SetMSB["On memory reference: Hardware sets MSB (leftmost bit) to 1."]
            EvictMin["Victim Choice: Evict page with lowest binary integer value (e.g., 00000000)."]
            Reg --> Shift --> SetMSB --> EvictMin
        end
    end
```

---

### 3.3.3 The Working Set Concept (Peter Denning)
Formalized by Peter Denning, the **Working Set** $W(t, \Delta)$ is the set of pages referenced by a process during the most recent time parameter window $\Delta$.

```mermaid
flowchart TD
    subgraph WorkingSetImpact["Impact of Working Set Sizing on Job Turnaround"]
        direction TB
        Exec["Pure CPU Execution Time: 120 ms"]
        Faults["Page Fault Loading & I/O Overhead: 900 ms"]
        Total["Total Job Turnaround Time: 1020 ms (88% Wasted on I/O!)"]
        Exec --- Faults
        Faults ==> Total
    end
```

- **Operating System Mandate:** If an interactive operating system cannot guarantee that a process's entire working set can fit into physical RAM, it should suspend the process (swapping it out completely) rather than allowing it to run and induce thrashing.

---

## 3.4 Segmented Memory Allocation

### 3.4.1 Logical Modular Segmentation
While paging divides code into arbitrary, fixed physical blocks without regard to program logic, **Segmented Memory Allocation** divides a job into variable-sized logical segments reflecting the developer's source code architecture:

```mermaid
flowchart TD
    subgraph LogicalProgram["User Program Architecture"]
        direction TB
        S0["Segment 0: Main Program (Size: 1400 bytes)"]
        S1["Segment 1: Subroutine A (Size: 400 bytes)"]
        S2["Segment 2: Subroutine B (Size: 200 bytes)"]
        S3["Segment 3: Global Symbol Table (Size: 500 bytes)"]
    end

    subgraph SMT_Mapping["Segment Map Table (SMT)"]
        SMT_T["Segment 0: Base 2000, Limit 1400<br/>Segment 1: Base 6000, Limit 400<br/>Segment 2: Not Loaded (Page Fault)<br/>Segment 3: Base 8500, Limit 500"]
    end

    LogicalProgram --> SMT_Mapping
```

- **Logical Advantages:**
  - Loops and subroutines are preserved within a single segment, eliminating intra-job loop thrashing across page boundaries.
  - Fine-grained memory protection: individual segments can be marked with distinct permissions (e.g., Code segment: *Read/Execute only*; Data segment: *Read/Write*).
- **Two-Dimensional Addressing:** Instructions address memory via a 2D tuple: **$(\text{Segment Number}, \text{Displacement})$**.
- **The Core Disadvantage:** Because segments are of variable size, memory allocation is dynamic, reintroducing **External Fragmentation** and necessitating memory compaction.

---

## 3.5 Segmented/Demand Paged Memory Allocation

To harvest the logical benefits of segmentation while enjoying the physical efficiency of paging, modern operating systems combine both paradigms into **Segmented/Demand Paged Memory Allocation**:

```mermaid
flowchart LR
    subgraph ThreeD_Address["3D Virtual Memory Address"]
        Seg["Segment Number (s)"]
        Pg["Page Number (p)"]
        Disp["Displacement (d)"]
    end

    subgraph FourTierTables["Four-Tier Translation Hierarchy"]
        JT["1. Job Table (JT)"]
        SMT["2. Segment Map Table (SMT)"]
        PMT["3. Page Map Table (PMT)"]
        MMT["4. Memory Map Table (MMT)"]
    end

    subgraph PhysicalRAM["Physical RAM Execution"]
        Frame["Physical Page Frame Word"]
    end

    ThreeD_Address --> FourTierTables --> PhysicalRAM
```

1. **Subdivision of Segments:** Each logical segment is subdivided into equal-sized physical pages.
2. **Elimination of External Fragmentation:** Segments are mapped to pages; pages are allocated to arbitrary page frames, completely eliminating external fragmentation and compaction.
3. **Addressing Scheme (3-Dimensional):** **$(\text{Segment Number}, \text{Page Number}, \text{Displacement})$**.
4. **Hardware Acceleration via Associative Memory (TLB):** Traversing four nested tables in RAM for every memory access would quadruple CPU latency. Computer architectures implement **Translation Lookaside Buffers (TLB / Associative Memory)**—specialized on-chip cache registers that execute parallel lookups of $(\text{Segment}, \text{Page})$ mappings in sub-nanosecond clock cycles.

---

## 3.6 Virtual Memory Synthesis: Paging vs. Segmentation

| Architectural Dimension | Paging | Segmentation | Segmented Paging |
| :--- | :--- | :--- | :--- |
| **Basic Unit Nature** | Physical unit (fixed size) | Logical unit (variable size) | Logical segment composed of physical pages |
| **Visibility to Program** | Invisible to developer/compiler | Visible to programmer/linker | Visible logically; paging details invisible |
| **Addressing Paradigm** | 1D Address ($\text{Page}, \text{Displacement}$) | 2D Address ($\text{Segment}, \text{Displacement}$) | 3D Address ($\text{Segment}, \text{Page}, \text{Displacement}$) |
| **Internal Fragmentation** | Yes (in last page frame only) | None | Yes (in last page of each segment) |
| **External Fragmentation** | None | Yes (requires compaction) | None |
| **Primary Tables** | Job Table, PMT, MMT | Job Table, SMT, MMT | Job Table, SMT, PMT, MMT |

---

## 3.7 Cache Memory Architecture and Mathematical Models

### 3.7.1 Hardware Hierarchy and Caching Principles
**Cache Memory** is a small, ultra-fast static RAM (SRAM) storage block situated directly between the CPU registers and main dynamic RAM (DRAM), designed to bridge the widening speed gap between processors and memory busses.

```mermaid
flowchart LR
    subgraph MemoryHierarchy["System Memory Speed Hierarchy"]
        direction LR
        Reg["CPU Registers<br/>(< 1 ns)"]
        L1["L1 Cache (On-Die)<br/>(~1 ns)"]
        L2["L2/L3 Cache<br/>(~3-10 ns)"]
        RAM["Main Memory (DRAM)<br/>(~50-100 ns)"]
        SSD["Secondary Storage (SSD)<br/>(~10-100 us)"]
        Reg <--> L1 <--> L2 <--> RAM <--> SSD
    end
```

- **L1 Cache:** Dual caches built directly into the CPU core (one dedicated to instructions, one for data).
- **L2 / L3 Cache:** Larger intermediate caches buffering bus traffic between the core and main memory.

---

### 3.7.2 Mathematical Caching Models

#### 3.7.2.1 Cache Hit Ratio
The efficiency of a cache subsystem is measured by its **Hit Ratio** ($h$):

$$\text{Hit Ratio } (h) = \frac{\text{Number of Requests Found in Cache}}{\text{Total Number of Requests}} \times 100\%$$

#### 3.7.2.2 Average Memory Access Time (AMAT)
The effective memory access time experienced by the CPU is modeled as:

$$\text{Avg\_Mem\_AccTime} = \text{Avg\_Cache\_AccessTime} + (1 - h) \times \text{Avg\_MainMem\_AccTime}$$

> [!tip] Worked Numerical Example: Caching Performance
> - **Parameters:** Cache Access Time = $15\text{ ns}$, Main Memory Access Time = $100\text{ ns}$, Cache Hit Ratio = $85\%$ ($h = 0.85$).
> - **Calculation:**
>   $$\text{Avg\_Mem\_AccTime} = 15\text{ ns} + (1 - 0.85) \times 100\text{ ns} = 15 + (0.15 \times 100) = 15 + 15 = \mathbf{30\text{ ns}}$$
> - **Conclusion:** Incorporating an $85\%$ effective cache reduces the average memory access latency from $100\text{ ns}$ down to $30\text{ ns}$, delivering a **$70\%$ reduction in memory stalls**.

---

# Topic 4: Processor Management: Job Scheduling, Process Dispatching, State Models, and CPU Scheduling Algorithms

## 4.1 Foundations of Processor Management

### 4.1.1 Evolution of Execution Environments
In early single-user systems, processor management was trivial: the CPU was dedicated entirely to the solitary user's program and sat idle during input/output operations. In modern **multiprogramming** and **multi-core** environments, multiple processes actively compete for processing time, demanding fair, robust, and mathematically optimized CPU scheduling algorithms.

- **Multi-Core Engineering:** Placing multiple physical CPU cores onto a single silicon die circumvents quantum leakage and heat dissipation limits, enabling true concurrent parallel execution.

---

### 4.1.2 Foundational Definitions and Taxonomies

```mermaid
flowchart TD
    subgraph OSDefinitions["Processor Management Core Concepts"]
        direction TB
        CPU["<b>Processor (CPU)</b><br/>The active physical hardware unit performing logic and instruction execution."]
        Job["<b>Program (Job)</b><br/>An inactive, passive unit of work stored as an executable binary on disk."]
        Proc["<b>Process (Task)</b><br/>An active execution entity; an instantiated program with dedicated registers, PC, and memory."]
        Thrd["<b>Thread (Lightweight Process)</b><br/>A schedulable unit of execution within a process; shares memory and resources with sibling threads."]
    end
    Job ==>|Loaded & Instantiated| Proc
    Proc ==>|Decomposed into| Thrd
    Thrd ==>|Scheduled on| CPU
```

#### Multiprogramming vs. Multithreading
- **Multiprogramming:** The operational technique of keeping multiple independent processes in main memory concurrently, switching the CPU between them to maximize utilization.
- **Multithreading:** Allowing a single process to spawn multiple concurrent threads of control sharing the same address space (e.g., a modern web browser running separate threads for network requests, tab rendering, and UI event listening).

---

### 4.1.3 Interrupts and Context Switching
When an event demands immediate CPU attention (such as an I/O completion signal or a hardware timer tick), hardware asserts an **Interrupt**.

```mermaid
sequenceDiagram
    autonumber
    actor CPU as CPU
    participant PA as Process A (User Space)
    participant Kernel as OS Kernel / Dispatcher
    participant PB as Process B (User Space)

    PA->>CPU: Executing user instructions
    Note over CPU: Hardware Timer Interrupt Fires!
    CPU->>Kernel: Trap to Interrupt Service Routine
    Note over Kernel: CONTEXT SWITCH: Save PA registers, PC, stack pointer into PCB_A
    Kernel->>Kernel: Select Process B from READY Queue
    Note over Kernel: Load PB registers, PC, memory bounds from PCB_B
    Kernel->>CPU: Dispatch Process B
    CPU->>PB: Resume execution of Process B
```

> [!info] The Dual-Task Real-Life Analogy
> Imagine studying for an exam (Job A) while heating a pot of water on the stove (Job B). You study until the pot begins to boil over (an **Interrupt**). You place a bookmark in your textbook to record your exact reading position (**Context Switch: Save State**), tend to the stove (**Service Interrupt**), return to your desk, reopen the textbook to the bookmark, and resume studying (**Context Switch: Restore State**).

---

## 4.2 The Two-Tier (and Three-Tier) Scheduling Hierarchy

Processor management is structured hierarchically across two primary submanagers (with a third added in interactive systems):

```mermaid
flowchart TD
    subgraph SchedulingHierarchy["Hierarchical Scheduling Architecture"]
        direction TB
        subgraph Level1["1. Job Scheduler (High-Level Scheduler / Long-Term)"]
            JS1["Selects jobs from HOLD queue spooler on disk."]
            JS2["Determines job initiation based on available system memory and priority."]
            JS3["Balances I/O-bound vs. CPU-bound jobs to keep all resources saturated."]
        end
        subgraph Level2["2. Process Scheduler (Low-Level Scheduler / Dispatcher / Short-Term)"]
            PS1["Selects active process from the READY queue in RAM."]
            PS2["Assigns CPU core to execute process instructions."]
            PS3["Enforces time-slice preemption and handles I/O interrupts."]
        end
        subgraph Level3["3. Mid-Level Scheduler (Interactive Swapper)"]
            MS1["Detects memory overload or thrashing in interactive environments."]
            MS2["Temporarily swaps active processes out of RAM to disk to lower multiprogramming degree."]
        end
        Level1 ==> Level2
        Level2 <==> Level3
    end
```

---

### 4.2.1 CPU-Bound vs. I/O-Bound Workloads
Processes alternate cyclically between **CPU Bursts** (intense calculation) and **I/O Bursts** (waiting for storage or network operations):

```mermaid
flowchart LR
    subgraph WorkloadDistribution["Workload Characteristics"]
        direction TB
        subgraph IOBound["I/O-Bound Jobs"]
            IO1["Brief CPU bursts + Long I/O waits"]
            IO2["Examples: Web servers, document printers, database queries"]
        end
        subgraph CPUBound["CPU-Bound Jobs"]
            CPU1["Extended CPU bursts + Short I/O operations"]
            CPU2["Examples: Matrix math, video encoding, scientific simulations"]
        end
    end
```

- **Scheduling Balance:** Empirical systems show an overwhelming frequency of short CPU bursts. An effective Job Scheduler mixes I/O-bound and CPU-bound jobs so that the CPU is never idle waiting for slow mechanical disk operations.

---

## 4.3 Job and Process State Machine

As a program traverses the operating system, its status transitions through five canonical states:

```mermaid
stateDiagram-v2
    [*] --> HOLD : User Submits Job
    HOLD --> READY : Job Scheduler Admits Job (Allocates Memory)
    READY --> RUNNING : Process Scheduler Dispatches CPU
    RUNNING --> READY : Time-Slice Expires / Preempted
    RUNNING --> WAITING : I/O Request Issued / Resource Unavailable
    WAITING --> READY : I/O Operation Completes (Signal from Device Manager)
    RUNNING --> FINISHED : Process Terminates / Completes
    FINISHED --> [*] : Resources Released
```

### Detailed Breakdown of the Five States
1. **HOLD:** The user has submitted a job; it is spooled on secondary storage waiting for resource allocation. The Job Scheduler evaluates estimated CPU time, memory limits, and priority before creating its entry.
2. **READY:** The job has been assigned memory and required initial resources; it is resident in RAM waiting in the READY queue for an available CPU core.
3. **RUNNING:** The Process Scheduler has dispatched the process; instructions are actively being executed by the CPU.
4. **WAITING (BLOCKED):** The process issued a blocking system call (e.g., waiting for disk read or user keystroke). It cannot run even if a CPU is free.
5. **FINISHED:** The process has concluded execution (either through normal termination or runtime fault); resources are deallocated and its PCB is purged.

---

## 4.4 Thread States and OS Thread Lifecycle

Modern operating systems manage concurrent execution at the thread granularity. A thread progresses through five specialized states:

```mermaid
stateDiagram-v2
    [*] --> READY : Thread Created
    READY --> RUNNING : Scheduled to Core
    RUNNING --> WAITING : Awaiting External Event / Sibling Thread
    WAITING --> READY : Event Occurs / Dependency Satisfied
    RUNNING --> DELAYED : Sleep / Timer Specified
    DELAYED --> READY : Sleep Duration Elapsed
    RUNNING --> BLOCKED : I/O Requested
    BLOCKED --> READY : I/O Finished
    RUNNING --> FINISHED : Thread Exits
    FINISHED --> [*]
```

### Mandatory OS Thread Management Duties
The operating system kernel must provide mechanisms to:
- Instantiate new threads and allocate their private stack space.
- Suspend, delay, or sleep threads for designated time windows.
- Synchronize thread execution using synchronization primitives (**Semaphores, Mutex Locks, Condition Variables**).
- Terminate threads gracefully and reclaim stack and thread descriptors.

---

## 4.5 Process Control Blocks (PCB) and Queue Topologies

For every active process, the kernel maintains an authoritative data structure called the **Process Control Block (PCB)** (and a corresponding **Thread Control Block (TCB)** for each thread):

```mermaid
flowchart TD
    subgraph PCB_Structure["Process Control Block (PCB) Contents"]
        direction TB
        PID["Process Identification (PID) & User ID"]
        P_State["Current State (HOLD, READY, WAITING, RUNNING, FINISHED)"]
        PC["Program Counter (Next Instruction Address)"]
        Regs["CPU Registers (Accumulators, Index, Stack Pointer)"]
        MemBounds["Memory Management Info (Base/Bounds, PMT/SMT Pointers)"]
        Account["Accounting & Priority Data (CPU Time Used, Scheduling Priority)"]
        IO_Info["I/O Status Info (Allocated Devices, Open File Descriptors)"]
        QueuePtr["Queue Link Pointers (Next PCB in Linked List)"]
    end
```

> [!important] Queue Architecture Principle
> Operating system queues (such as the READY queue or WAITING queue) do **not** shuffle megabytes of executable binary data. Instead, operating system queues are lightweight **linked lists of pointers to Process Control Blocks**. Moving a process between queues involves updating only a single pointer in memory.

---

## 4.6 Process Scheduling Policies and Optimization Criteria

### 4.6.1 Six Foundational Criteria for Scheduling Evaluation
When designing or configuring a process scheduling policy, operating system architects balance six competing metrics:
1. **Maximize Throughput:** Complete the maximum number of jobs per unit of time.
2. **Minimize Turnaround Time:** Minimize the total elapsed wall-clock time from initial job submission to final completion.
3. **Minimize Response Time:** Minimize the delay between an interactive user request and the first observable system output.
4. **Minimize Waiting Time:** Minimize the total time processes languish passively in the READY queue.
5. **Maximize CPU Utilization:** Keep expensive CPU cores saturated at $100\%$ operational capacity.
6. **Ensure Strict Fairness:** Guarantee that no process starves indefinitely, providing equitable CPU slices and I/O access.

---

### 4.6.2 Preemptive vs. Non-Preemptive Scheduling
- **Non-Preemptive Scheduling:** Once the CPU has been allocated to a process, the process retains control until it willingly yields the processor (e.g., issues an I/O request) or terminates.
  - *Risk:* A CPU-bound program with an infinite loop or heavy computations monopolizes the system, starving interactive processes.
- **Preemptive Scheduling:** The operating system reserves the authority to forcibly suspend a currently running process using a hardware timer interrupt when its allocated **Time Slice (Quantum)** expires, re-inserting it into the READY queue and context-switching to another process. Essential for time-sharing, real-time, and modern interactive desktop/server operating systems.

---

## 4.7 Foundations of Processor Scheduling Policies

### 4.7.1 Policy Objectives and Operational Trade-Offs
Processor scheduling forms the algorithmic core of multiprogramming and time-sharing operating systems. A scheduling policy defines the formal mathematical logic and structural heuristics that determine which process in the `READY` queue is allocated a Central Processing Unit core, when that allocation transpires, and how long that execution window persists.

```mermaid
flowchart TD
    subgraph SchedulingTaxonomy ["CPU Scheduling Algorithms Taxonomy"]
        direction TB
        Root["CPU Scheduling Policies"]
        NonPreempt["Non-Preemptive Algorithms<br/>(Run to completion or voluntary yield)"]
        Preempt["Preemptive Algorithms<br/>(Forced suspension via timer interrupt)"]
        
        Root --> NonPreempt
        Root --> Preempt
        
        NonPreempt --> FCFS["First-Come, First-Served (FCFS)"]
        NonPreempt --> SJN["Shortest Job Next (SJN / SJF)"]
        NonPreempt --> PriNP["Priority Scheduling (Non-Preemptive)"]
        
        Preempt --> SRT["Shortest Remaining Time (SRT)"]
        Preempt --> RR["Round Robin (RR)"]
        Preempt --> MLFQ["Multilevel Feedback Queues (MLFQ)"]
        Preempt --> EDF["Earliest Deadline First (EDF)"]
    end
```

Modern operating systems optimize across competing design goals:
1. **Interactive Systems:** Prioritize **Response Time** (the elapsed latency from user input submission to first observable GUI/CLI output) and predictability.
2. **Batch Production Systems:** Prioritize **Throughput** (number of jobs completed per hour) and **CPU Utilization** (minimizing idle processor cycles).
3. **Real-Time Systems (RTOS):** Prioritize **Deterministic Deadlines** (guaranteeing task completion before strict temporal deadlines elapse, regardless of overall throughput).

---

### 4.7.2 Algorithmic Taxonomy and Comparison Matrix
The table below establishes the fundamental operational attributes of the primary CPU scheduling algorithms:

| Scheduling Algorithm | Preemptive? | Primary Optimization Metric | Primary Operating Environment | Major Failure Mode / Risk |
|---|---|---|---|---|
| **First-Come, First-Served (FCFS)** | Non-preemptive | Simplicity, Low Scheduler Overhead | Pure Batch Systems | Convoy Effect, Extreme Turnaround Variance |
| **Shortest Job Next (SJN / SJF)** | Non-preemptive | Average Turnaround Time Minimization | Batch Systems with Run-Time Estimates | Starvation of Long CPU-Bound Jobs |
| **Priority Scheduling** | Either (Non-preemptive standard) | Preferential Allocation to Critical Tasks | Mission-Critical Batch / Enterprise Workloads | Indefinite Postponement (Starvation) |
| **Shortest Remaining Time (SRT)** | Preemptive | Optimal Turnaround Time under Dynamic Arrivals | Batch / Semi-Interactive with Estimators | High Context Switch Overhead, Starvation |
| **Round Robin (RR)** | Preemptive | Response Time, Strict Execution Fairness | Interactive Time-Sharing, Desktop, Multi-User OS | Thrashing Context Overhead if Quantum Too Small |
| **Multilevel Feedback Queues (MLFQ)**| Preemptive | Hybrid Interactivity and Throughput | General-Purpose Systems (Linux, Windows, macOS)| Complex Tuning, Starvation without Aging |
| **Earliest Deadline First (EDF)** | Preemptive (Dynamic Priority)| Strict Deadline Compliance | Hard and Soft Real-Time Systems (RTOS) | Cascading Deadline Collapse under System Overload |

---

## 4.8 First-Come, First-Served (FCFS) Scheduling

### 4.8.1 FCFS Mechanics and Implementation
**First-Come, First-Served (FCFS)** is a non-preemptive algorithm that allocates the processor strictly according to job arrival sequence. The process that arrives first at the `READY` state is awarded the CPU first.

- **Data Structure Implementation:** Maintained as a straightforward First-In, First-Out (`FIFO`) linked queue of Process Control Blocks (`PCBs`). New process arrivals are linked to the queue tail; the dispatcher continuously dequeues from the head.
- **Strengths:** Trivial algorithm design; minimal bookkeeping; virtually zero scheduling computational overhead.
- **Critical Weaknesses:**
  - Highly unacceptable in interactive environments because average turnaround and response times vary wildly based on arrival order.
  - Vulnerable to the **Convoy Effect**: when a large CPU-bound process monopolizes the CPU, all subsequent short I/O-bound processes are forced to wait in the `READY` queue, causing CPU and device utilization to plummet simultaneously.

---

### 4.8.2 Comparative Sequence Analysis: Convoy Effect and Turnaround Time
To demonstrate how profoundly arrival sequence impacts system performance under FCFS, consider three processes arriving almost simultaneously at Time 0:
- Job A: Run time = $15\text{ ms}$
- Job B: Run time = $2\text{ ms}$
- Job C: Run time = $1\text{ ms}$

#### Sequence 1: Arrival Order A, B, C

```mermaid
flowchart LR
    subgraph FCFS_Seq1 ["FCFS Execution Timeline: Sequence A, B, C"]
        direction LR
        A["Job A (15 ms)<br/>[0 to 15]"] --> B["Job B (2 ms)<br/>[15 to 17]"] --> C["Job C (1 ms)<br/>[17 to 18]"]
    end
```

- **Turnaround Time Formulation:**
  $$\text{Turnaround Time} = \text{Completion Time} - \text{Arrival Time}$$
  - $\text{Turnaround}(A) = 15 - 0 = 15\text{ ms}$
  - $\text{Turnaround}(B) = 17 - 0 = 17\text{ ms}$
  - $\text{Turnaround}(C) = 18 - 0 = 18\text{ ms}$

$$\text{Average Turnaround Time} = \frac{15 + 17 + 18}{3} = \frac{50}{3} \approx 16.67\text{ ms}$$

#### Sequence 2: Arrival Order C, B, A

```mermaid
flowchart LR
    subgraph FCFS_Seq2 ["FCFS Execution Timeline: Sequence C, B, A"]
        direction LR
        C["Job C (1 ms)<br/>[0 to 1]"] --> B["Job B (2 ms)<br/>[1 to 3]"] --> A["Job A (15 ms)<br/>[3 to 18]"]
    end
```

- **Turnaround Time Formulation:**
  - $\text{Turnaround}(C) = 1 - 0 = 1\text{ ms}$
  - $\text{Turnaround}(B) = 3 - 0 = 3\text{ ms}$
  - $\text{Turnaround}(A) = 18 - 0 = 18\text{ ms}$

$$\text{Average Turnaround Time} = \frac{1 + 3 + 18}{3} = \frac{22}{3} \approx 7.33\text{ ms}$$

> [!important] Performance Disparity Analysis
> Merely reversing the arrival order of the identical workload reduces the average turnaround time from $16.67\text{ ms}$ down to $7.33\text{ ms}$—a dramatic **$56.03\%$ reduction in turnaround latency**. Under Sequence 1, Jobs B and C suffered unnecessary queuing latency because Job A monopolized the processor (the classic Convoy Effect).

---

### 4.8.3 Permutation and Probability Theory of FCFS Sequences
When multiple processes enter the `READY` queue at approximately the same instant, the operating system's likelihood of encountering the optimal FCFS sequence is governed by combinatorics.

For $n$ processes arriving simultaneously:
$$\text{Total Arrival Permutations} = n! = n \times (n-1) \times \dots \times 2 \times 1$$

- For $n = 3$ jobs (Jobs A, B, C):
  $$\text{Permutations} = 3! = 6 \quad \{\text{ABC}, \text{ACB}, \text{BAC}, \text{BCA}, \text{CAB}, \text{CBA}\}$$
  The operating system has only a **$1\text{ in }6$ chance ($16.67\%$)** of processing the jobs in the most advantageous sequence (CAB or CBA depending on tie-breaks).
- For $n = 4$ jobs:
  $$\text{Permutations} = 4! = 24$$
  The probability drops to **$1\text{ in }24$ ($4.17\%$)**.
- For $n = 10$ jobs:
  $$\text{Permutations} = 10! = 3,628,800$$
  The probability of receiving the optimal sequence at random is less than $0.00003\%$.

Because FCFS relies completely on passive arrival order, it leaves system turnaround efficiency to sheer mathematical chance.

---

## 4.9 Shortest Job Next (SJN) Scheduling

### 4.9.1 Principles and Optimality Proof of SJN
**Shortest Job Next (SJN)**, also designated **Shortest Job First (SJF)**, is a non-preemptive algorithm that allocates the CPU to the available job possessing the smallest execution time (CPU burst).

- **Operating Environment:** Highly effective in batch processing environments where programs submit estimated CPU run times via job control parameters.
- **Interactive Limitations:** Infeasible in general interactive operating systems because the operating system cannot know the exact duration of a user process's upcoming CPU burst before execution.
- **Mathematical Optimality:** SJN is **provably optimal** in minimizing average turnaround and waiting times when all jobs are available at Time 0 and run-time estimates are accurate.

> [!tip] Mathematical Proof via the Rearrangement Inequality
> For $n$ jobs executing sequentially from Time 0 with burst times $t_{(1)}, t_{(2)}, \dots, t_{(n)}$, the total turnaround time is given by:
> $$\sum_{i=1}^n \text{Turnaround}_i = \sum_{i=1}^n \sum_{j=1}^i t_{(j)} = n t_{(1)} + (n-1) t_{(2)} + (n-2) t_{(3)} + \dots + 1 t_{(n)} = \sum_{i=1}^n (n - i + 1) t_{(i)}$$
> To minimize this sum, the strictly decreasing sequence of coefficients $(n, n-1, \dots, 1)$ must be paired with the smallest possible burst times $t_{(i)}$ in ascending order ($t_{(1)} \le t_{(2)} \le \dots \le t_{(n)}$). Any deviation from ascending order strictly increases the total turnaround time.

---

### 4.9.2 SJN Execution Walkthrough and Multi-Method Turnaround Calculation
Consider four batch jobs available simultaneously at Time 0:
- Job A: CPU cycle = $5\text{ ms}$
- Job B: CPU cycle = $2\text{ ms}$
- Job C: CPU cycle = $6\text{ ms}$
- Job D: CPU cycle = $4\text{ ms}$

#### Sorting by Ascending Burst Duration
1. **Job B:** $2\text{ ms}$
2. **Job D:** $4\text{ ms}$
3. **Job A:** $5\text{ ms}$
4. **Job C:** $6\text{ ms}$

Execution sequence: **B $\to$ D $\to$ A $\to$ C**

```mermaid
flowchart LR
    subgraph SJN_Timeline ["SJN Non-Preemptive Execution Timeline"]
        direction LR
        B["Job B (2 ms)<br/>[0 to 2]"] --> D["Job D (4 ms)<br/>[2 to 6]"] --> A["Job A (5 ms)<br/>[6 to 11]"] --> C["Job C (6 ms)<br/>[11 to 17]"]
    end
```

#### Method 1: Completion Time Minus Arrival Time
- $\text{Turnaround}(B) = 2 - 0 = 2\text{ ms}$
- $\text{Turnaround}(D) = 6 - 0 = 6\text{ ms}$
- $\text{Turnaround}(A) = 11 - 0 = 11\text{ ms}$
- $\text{Turnaround}(C) = 17 - 0 = 17\text{ ms}$

$$\text{Average Turnaround Time} = \frac{(2 - 0) + (6 - 0) + (11 - 0) + (17 - 0)}{4} = \frac{36}{4} = 9.0\text{ ms}$$

#### Method 2: Cumulative Sum of Previous Execution Times
$$\text{Average} = \frac{(2) + (4 + 2) + (5 + 4 + 2) + (6 + 5 + 4 + 2)}{4} = \frac{2 + 6 + 11 + 17}{4} = \frac{36}{4} = 9.0\text{ ms}$$

#### Method 3: Weighted Factor Analysis
Each job's run time is multiplied by the number of jobs whose completion depends upon it:
- Job B ($2\text{ ms}$) impacts 4 jobs: $4 \times 2 = 8$
- Job D ($4\text{ ms}$) impacts 3 jobs: $3 \times 4 = 12$
- Job A ($5\text{ ms}$) impacts 2 jobs: $2 \times 5 = 10$
- Job C ($6\text{ ms}$) impacts 1 job: $1 \times 6 = 6$

$$\text{Total Cumulative Time} = (4 \times 2) + (3 \times 4) + (2 \times 5) + (1 \times 6) = 8 + 12 + 10 + 6 = 36$$
$$\text{Average Turnaround Time} = \frac{36}{4} = 9.0\text{ ms}$$

---

## 4.10 Priority Scheduling

### 4.10.1 Priority Scheduling Architecture and Non-Preemptive Dispatching
**Priority Scheduling** grants preferential CPU allocation to jobs evaluated as critical or high-value. Each process is assigned an explicit integer priority rating. In standard conventions (including UNIX nice values and textbook models), **a lower numerical value indicates a higher scheduling priority** ($0 = \text{highest priority}$).

- **Queue Architecture:** The Process Scheduler maintains a dedicated linked list `READY` queue for each active priority level.
- **Dispatching Logic:** The scheduler selects the process from the highest non-empty priority queue. In non-preemptive implementations, once a process gains the CPU, it runs uninterrupted until it yields voluntarily, initiates an I/O operation, or terminates.

#### Example Walkthrough
Consider three processes present at Time 0:

| Process | Burst Time (ms) | Priority Level |
|---|---|---|
| **P1** | 10 | 2 (Lowest) |
| **P2** | 5 | 0 (Highest) |
| **P3** | 8 | 1 (Medium) |

**Execution Order:** P2 (priority 0) $\to$ P3 (priority 1) $\to$ P1 (priority 2)

```mermaid
flowchart LR
    subgraph PriorityGantt ["Priority Scheduling Non-Preemptive Timeline"]
        direction LR
        P2["Process P2<br/>Burst: 5 ms<br/>[0 to 5]"] --> P3["Process P3<br/>Burst: 8 ms<br/>[5 to 13]"] --> P1["Process P1<br/>Burst: 10 ms<br/>[13 to 23]"]
    end
```

- P2 executes from $0$ to $5\text{ ms}$ (finishes at 5).
- P3 executes from $5$ to $13\text{ ms}$ (finishes at 13).
- P1 executes from $13$ to $23\text{ ms}$ (finishes at 23).

$$\text{Average Turnaround Time} = \frac{5 + 13 + 23}{3} = \frac{41}{3} \approx 13.67\text{ ms}$$

---

### 4.10.2 Priority Assignment Criteria and Starvation Prevention
Priorities can be determined statically by the System Administrator or calculated dynamically by the Processor Manager based on resource demands:

1. **Memory Requirements:** Processes requiring large physical RAM allocations may be assigned lower priorities to prevent memory exhaustion, whereas compact memory footprints receive higher priorities.
2. **Peripheral Device Intensity:** Processes requesting numerous dedicated devices may receive lower priorities (to avoid resource lock contention), or conversely, higher priorities to release constrained peripherals rapidly.
3. **Total CPU Burst Time:** Jobs requiring extended CPU cycles are given lower priorities; short CPU burst jobs receive higher priorities (mimicking SJN).
4. **Time Already Spent in the System (Aging Mechanism):**
   - **The Starvation Problem:** Under heavy loads, if higher-priority jobs enter the system continuously, low-priority jobs may languish indefinitely in the `READY` queue without ever receiving CPU time (**Indefinite Postponement**).
   - **Aging Solution:** The Processor Manager tracks elapsed waiting time. As a job resides passively in the system, its priority integer is periodically decremented (increasing its scheduling importance) until it achieves the highest queue priority and executes.

---

## 4.11 Shortest Remaining Time (SRT) Scheduling

### 4.11.1 Preemptive Scheduling Dynamics of SRT
**Shortest Remaining Time (SRT)** is the **preemptive** variant of Shortest Job Next (SJN).

- **Preemption Rule:** Whenever a new process arrives in the `READY` queue, the Processor Manager compares its total required CPU burst time against the **remaining** execution time of the currently running process.
- If the newcomer has a remaining time strictly less than the currently running process:
  1. The running process is interrupted via a timer interrupt.
  2. Its register state is preserved into its Process Control Block (`PCB`).
  3. The interrupted process is transitioned to the `READY` queue.
  4. The CPU is dispatched to the incoming process.
- If the running process still has a shorter or equal remaining time, it retains control of the CPU.

---

### 4.11.2 Comprehensive Comparative Analysis: Preemptive SRT vs. Non-Preemptive SJN
Consider four processes arriving asynchronously:

| Job | Arrival Time (ms) | Total CPU Burst (ms) |
|---|---|---|
| **Job A** | 0 | 6 |
| **Job B** | 1 | 3 |
| **Job C** | 2 | 1 |
| **Job D** | 3 | 4 |

#### Preemptive SRT Execution Step-by-Step
- **Time 0:** Only Job A is present. Job A begins execution. (Remaining: A = 6).
- **Time 1:** Job B arrives with burst $3\text{ ms}$. Job A has executed for $1\text{ ms}$, leaving $\text{Remaining}(A) = 6 - 1 = 5\text{ ms}$.
  - *Evaluation:* $\text{Burst}(B) = 3\text{ ms} < \text{Remaining}(A) = 5\text{ ms}$.
  - *Decision:* **Preempt Job A!** Job B takes the CPU.
- **Time 2:** Job C arrives with burst $1\text{ ms}$. Job B has executed for $1\text{ ms}$, leaving $\text{Remaining}(B) = 3 - 1 = 2\text{ ms}$.
  - *Evaluation:* $\text{Burst}(C) = 1\text{ ms} < \text{Remaining}(B) = 2\text{ ms}$.
  - *Decision:* **Preempt Job B!** Job C takes the CPU.
- **Time 3:** Job C runs for $1\text{ ms}$ and **terminates at Time 3**.
  - Simultaneously, Job D arrives with burst $4\text{ ms}$.
  - Candidates in `READY` queue:
    - Job B: Remaining $= 2\text{ ms}$
    - Job D: Remaining $= 4\text{ ms}$
    - Job A: Remaining $= 5\text{ ms}$
  - *Evaluation:* Job B has shortest remaining time ($2\text{ ms}$).
  - *Decision:* Job B resumes execution.
- **Time 5:** Job B executes for its remaining $2\text{ ms}$ and **terminates at Time 5**.
  - Candidates in `READY` queue:
    - Job D: Remaining $= 4\text{ ms}$
    - Job A: Remaining $= 5\text{ ms}$
  - *Decision:* Job D is dispatched.
- **Time 9:** Job D executes for $4\text{ ms}$ and **terminates at Time 9**.
  - Only Job A remains in queue (Remaining $= 5\text{ ms}$).
  - *Decision:* Job A resumes execution.
- **Time 14:** Job A completes its remaining $5\text{ ms}$ and **terminates at Time 14**.

```mermaid
flowchart LR
    subgraph SRT_Preemptive ["Preemptive SRT Execution Timeline"]
        direction LR
        A1["Job A<br/>[0 to 1]"] --> B1["Job B<br/>[1 to 2]"] --> C["Job C<br/>[2 to 3]"] --> B2["Job B<br/>[3 to 5]"] --> D["Job D<br/>[5 to 9]"] --> A2["Job A<br/>[9 to 14]"]
    end
```

#### Preemptive SRT Turnaround Metrics
$$\text{Turnaround} = \text{Completion Time} - \text{Arrival Time}$$
- Job A: $14 - 0 = 14\text{ ms}$
- Job B: $5 - 1 = 4\text{ ms}$
- Job C: $3 - 2 = 1\text{ ms}$
- Job D: $9 - 3 = 6\text{ ms}$

$$\text{Average Turnaround Time (Preemptive SRT)} = \frac{14 + 4 + 1 + 6}{4} = \frac{25}{4} = 6.25\text{ ms}$$

---

#### Non-Preemptive SJN Execution under Identical Arrivals
Under non-preemptive SJN, once Job A starts at Time 0, it **cannot be interrupted**, even when Jobs B, C, and D arrive with shorter burst requirements.

- **Time 0 to 6:** Job A runs uninterrupted to completion at Time 6.
- **At Time 6:** Jobs B, C, and D are all in the `READY` queue:
  - Job C (burst 1 ms) $\to$ dispatched from $6$ to $7$ (finishes at 7).
  - Job B (burst 3 ms) $\to$ dispatched from $7$ to $10$ (finishes at 10).
  - Job D (burst 4 ms) $\to$ dispatched from $10$ to $14$ (finishes at 14).

```mermaid
flowchart LR
    subgraph SJN_NonPreempt ["Non-Preemptive SJN Timeline (Identical Arrival)"]
        direction LR
        A["Job A<br/>[0 to 6]"] --> C["Job C<br/>[6 to 7]"] --> B["Job B<br/>[7 to 10]"] --> D["Job D<br/>[10 to 14]"]
    end
```

#### Non-Preemptive Turnaround Metrics
- Job A: $6 - 0 = 6\text{ ms}$
- Job B: $10 - 1 = 9\text{ ms}$
- Job C: $7 - 2 = 5\text{ ms}$
- Job D: $14 - 3 = 11\text{ ms}$

$$\text{Average Turnaround Time (Non-Preemptive)} = \frac{6 + 9 + 5 + 11}{4} = \frac{31}{4} = 7.75\text{ ms}$$

> [!tip] Algorithmic Advantage of SRT
> Preemptive SRT achieves an average turnaround of **$6.25\text{ ms}$** versus **$7.75\text{ ms}$** for non-preemptive SJN—a **$19.35\%$ performance improvement** achieved solely by yielding the processor to incoming short jobs.

---

### 4.11.3 Real-World Overhead and Context Switching Latency
While theoretical problem sets treat context switching as zero-cost, in physical hardware:
1. **PCB State Serialization:** The CPU registers (Program Counter, Stack Pointer, Arithmetic Accumulators, Floating-Point registers, Page Table Base registers) must be serialized to memory.
2. **Cache Invalidation:** The hardware L1/L2 caches and Translation Lookaside Buffer (`TLB`) entries associated with the preempted process are populated with the newcomer's cache lines, incurring memory stall penalties upon resumption.
3. **Overhead Comparison:** SRT requires substantially more context switches than SJN (in the example above, SRT triggered 5 switches vs. 3 switches in SJN). A realistic comparison of SRT and SJN must add context switch latency $\delta$:
   $$\text{Actual Total Time} = \sum t_{\text{burst}} + k \cdot \delta$$
   If context switching latency $\delta$ is high relative to job durations, non-preemptive SJN may yield superior effective throughput.

---

## 4.12 Round Robin (RR) Scheduling

### 4.12.1 Time-Sharing Foundations and Preemption Workflow
**Round Robin (RR)** is a preemptive algorithm engineered specifically for interactive, multi-access time-sharing systems.

- **Time Quantum ($q$):** The operating system defines a predetermined slice of CPU time, termed a **time quantum** or **time slice**. In desktop and server kernels, $q$ typically spans $10\text{ ms}$ to $100\text{ ms}$.
- **Operational Cycle:**
  1. The `READY` queue is organized as a FIFO queue of PCBs.
  2. The Process Scheduler dispatches the process at the head of the queue.
  3. A hardware countdown timer is initialized to the quantum duration $q$.
  4. **Scenario A (CPU Burst $> q$):** The timer fires an interrupt before the job finishes. The process is preempted, its execution context is saved in its PCB, and it is linked to the tail of the `READY` queue.
  5. **Scenario B (CPU Burst $< q$):** The job completes before quantum expiration. It voluntarily yields the CPU, its resources are reclaimed, and the scheduler dispatches the next job immediately.
  6. **Scenario C (I/O Request):** The job issues an I/O system call before quantum expiration. Its context is preserved in its PCB, and it transitions to the `WAITING` state linked to the device queue. Upon I/O completion, a hardware interrupt places it at the tail of the `READY` queue.

---

### 4.12.2 Detailed Round Robin Walkthrough with Time Quantum q = 4 ms
Consider four jobs arriving at Time 0, 1, 2, and 3:

| Job | Arrival Time (ms) | CPU Burst (ms) |
|---|---|---|
| **Job A** | 0 | 8 |
| **Job B** | 1 | 4 |
| **Job C** | 2 | 9 |
| **Job D** | 3 | 5 |

Time Quantum $q = 4\text{ ms}$.

#### Chronological Queue Trace and Execution
- **Time 0:** Job A enters `READY` queue: `[A(8)]`. Dispatched on CPU.
- **Time 1, 2, 3:** Jobs B, C, and D arrive in the `READY` queue: `[B(4), C(9), D(5)]`.
- **Time 4:** Job A completes its $4\text{ ms}$ quantum. Remaining burst $= 8 - 4 = 4\text{ ms}$.
  - Job A is preempted and placed at queue tail.
  - Queue becomes: `[B(4), C(9), D(5), A(4)]`.
- **Time 4 to 8:** Job B is dispatched. Job B requires exactly $4\text{ ms}$.
  - At **Time 8**, Job B finishes execution and **terminates**!
  - Queue becomes: `[C(9), D(5), A(4)]`.
- **Time 8 to 12:** Job C is dispatched. Runs for $4\text{ ms}$. Remaining burst $= 9 - 4 = 5\text{ ms}$.
  - Job C is preempted at Time 12 and linked to tail.
  - Queue becomes: `[D(5), A(4), C(5)]`.
- **Time 12 to 16:** Job D is dispatched. Runs for $4\text{ ms}$. Remaining burst $= 5 - 4 = 1\text{ ms}$.
  - Job D is preempted at Time 16 and linked to tail.
  - Queue becomes: `[A(4), C(5), D(1)]`.
- **Time 16 to 20:** Job A is dispatched for its remaining $4\text{ ms}$.
  - At **Time 20**, Job A finishes execution and **terminates**!
  - Queue becomes: `[C(5), D(1)]`.
- **Time 20 to 24:** Job C is dispatched. Runs for $4\text{ ms}$. Remaining burst $= 5 - 4 = 1\text{ ms}$.
  - Job C is preempted at Time 24 and linked to tail.
  - Queue becomes: `[D(1), C(1)]`.
- **Time 24 to 25:** Job D is dispatched. Needs only $1\text{ ms}$.
  - At **Time 25**, Job D finishes execution and **terminates**!
  - Queue becomes: `[C(1)]`.
- **Time 25 to 26:** Job C is dispatched for its final $1\text{ ms}$.
  - At **Time 26**, Job C finishes execution and **terminates**!

```mermaid
flowchart LR
    subgraph RR_Timeline ["Round Robin Execution Timeline (q = 4 ms)"]
        direction LR
        A1["Job A<br/>[0 to 4]"] --> B["Job B<br/>[4 to 8]"] --> C1["Job C<br/>[8 to 12]"] --> D1["Job D<br/>[12 to 16]"] --> A2["Job A<br/>[16 to 20]"] --> C2["Job C<br/>[20 to 24]"] --> D2["Job D<br/>[24 to 25]"] --> C3["Job C<br/>[25 to 26]"]
    end
```

#### Round Robin Turnaround Calculations
$$\text{Turnaround Time} = \text{Completion Time} - \text{Arrival Time}$$
- Job A: Completion $= 20$, Arrival $= 0 \implies \text{Turnaround} = 20 - 0 = 20\text{ ms}$
- Job B: Completion $= 8$, Arrival $= 1 \implies \text{Turnaround} = 8 - 1 = 7\text{ ms}$
- Job C: Completion $= 26$, Arrival $= 2 \implies \text{Turnaround} = 26 - 2 = 24\text{ ms}$
- Job D: Completion $= 25$, Arrival $= 3 \implies \text{Turnaround} = 25 - 3 = 22\text{ ms}$

$$\text{Average Turnaround Time (RR)} = \frac{20 + 7 + 24 + 22}{4} = \frac{73}{4} = 18.25\text{ ms}$$

---

### 4.12.3 Time Quantum Sizing, Boundary Dynamics, and Engineering Heuristics
The performance of Round Robin depends on the numerical magnitude of the time quantum $q$:

```mermaid
flowchart TD
    subgraph QuantumTradeoffs ["Quantum Size Trade-Off Spectrum"]
        direction TB
        Q_Small["<b>Quantum Too Small</b><br/>(q << average burst)"]
        Q_Ideal["<b>Optimal Balanced Quantum</b><br/>(80% rule & 100x context switch)"]
        Q_Large["<b>Quantum Too Large</b><br/>(q >> average burst)"]
        
        Q_Small -->|"High overhead"| OverCtx["Frequent context switching;<br/>CPU cycles wasted in OS kernel PCB saves"]
        Q_Ideal -->|"Optimal efficiency"| GoodPerf["High responsiveness for interactive tasks;<br/>Negligible context switch overhead (<1%)"]
        Q_Large -->|"Degenerates to FCFS"| DegFCFS["Preemption rarely triggers;<br/>Interactive response times collapse"]
    end
```

#### Visual Comparison of Quantum Sizes for Job A (Burst = 8 cycles)
1. **Case (a) $q = 10$:** Quantum exceeds burst length. Job A runs uninterrupted to completion in 8 cycles. Job B dispatches immediately with zero preemption context switches.
2. **Case (b) $q = 5$:** Quantum expires after 5 cycles. Job A is preempted once, incurring one context switch before resuming.
3. **Case (c) $q = 1$:** Quantum expires every single cycle. Incurring 8 context switches for Job A alone across Jobs A through K, dramatically degrading CPU throughput.

#### Two Practical Engineering Rules of Thumb
1. **The 80% Rule:** The time quantum should be calibrated so that approximately **$80\%$ of all CPU bursts finish within a single time slice**. This ensures interactive and short tasks execute without preemption, while only long compute-bound tasks are time-sliced.
2. **The 100x Context Switch Rule:** The time quantum must be at least **100 times longer than the time required to perform a hardware context switch**:
   $$q \ge 100 \times t_{\text{context\_switch}}$$
   If a context switch requires $10\,\mu\text{s}$, $q$ must be at least $1\text{ ms}$, ensuring context switching overhead consumes $\le 1\%$ of overall processing capacity.

---

## 4.13 Multiple-Level Queues and Feedback Mechanisms

### 4.13.1 Multilevel Queue Architecture
Real-world systems handle heterogeneous workloads comprising short interactive commands, medium OS system routines, and massive batch background simulations. Rather than forcing all processes into a single queue, **Multiple-Level Queues** partition the `READY` state into multiple distinct queues categorized by process characteristics:
- **Priority-Based Queues:** Distinct queues corresponding to numeric priority bands.
- **Cycle-Characteristics Queues:** CPU-bound jobs segregated into compute queues; I/O-bound jobs segregated into interactive queues.
- **Hybrid Foreground/Background:** Interactive GUI processes in foreground queues; batch rendering/compilation jobs in background queues.

---

### 4.13.2 Case 1: No Movement Between Queues (Static Multilevel Queues)
In a static **Multilevel Queue (MLQ)** architecture, a process is permanently assigned to a specific queue upon creation based on its internal classification.

```mermaid
flowchart TD
    subgraph MLQ_Static ["Case 1: Static Multilevel Queue (No Movement)"]
        direction TB
        Q1["<b>Queue 1: Real-Time Processes</b><br/>(Highest Priority - Dispatched First)"]
        Q2["<b>Queue 2: System Processes</b><br/>(Dispatched only when Q1 is empty)"]
        Q3["<b>Queue 3: Interactive Processes</b><br/>(Dispatched only when Q1 and Q2 are empty)"]
        Q4["<b>Queue 4: Batch Processes</b><br/>(Lowest Priority - Dispatched only when Q1-Q3 empty)"]
        
        Q1 --> Q2 --> Q3 --> Q4
        Q1 ==>|Allocate CPU| CPU["Processor (CPU)"]
    end
```

- **Scheduling Discipline:** Higher queues are serviced with strict priority. Queue 2 processes are never scheduled unless Queue 1 is completely empty.
- **Intra-Queue Scheduling:** Each individual queue can employ its own scheduling policy (e.g., Round Robin for interactive queues, FCFS for batch queues).
- **Vulnerability:** Highly susceptible to **starvation**. If real-time or system processes arrive continuously, batch processes in Queue 4 never receive CPU cycles.

---

### 4.13.3 Case 2: Dynamic Movement Between Queues (Multilevel Feedback Queues)
In a **Multilevel Feedback Queue (MLFQ)**, processes can migrate between queues based on their observed runtime execution history.

```mermaid
flowchart TD
    subgraph MLFQ_Case2 ["Case 2: Multilevel Feedback Queue (Dynamic Demotion)"]
        direction TB
        In["New Process Arrival"] --> Q1["<b>Queue 1 (High Priority)</b><br/>Small Quantum"]
        Q1 -->|"Quantum Expires (CPU-Bound)"| Q2["<b>Queue 2 (Medium Priority)</b><br/>Medium Quantum"]
        Q2 -->|"Quantum Expires (CPU-Bound)"| Q3["<b>Queue 3 (Low Priority)</b><br/>FCFS or Long Quantum"]
        
        Q1 -->|"I/O Yield Before Quantum"| Retain1["Retain in High Priority"]
        Q2 -->|"I/O Yield Before Quantum"| Retain2["Promote / Retain in Q2"]
        
        Q1 ==> CPU["CPU"]
        Q2 ==> CPU
        Q3 ==> CPU
    end
```

- **Mechanism:**
  1. A new job enters Queue 1 with favorable high priority.
  2. If the job completes its CPU burst within the time slice, it yields the CPU gracefully (typical of interactive I/O-bound tasks).
  3. If the job exhausts its full quantum without yielding, it is classified as CPU-bound: the scheduler **preempts the job and demotes it to the next lower queue** (Queue 2).
  4. Continued compute-heavy behavior further demotes it toward the lowest queue.
- **Advantage:** Automatically discovers process behavior without requiring advance runtime estimates. I/O-intensive interactive programs stay at high priorities; compute-bound number-crunchers sink to low priorities.

---

### 4.13.4 Case 3: Variable Time Quantum per Queue
To optimize throughput for compute-bound jobs while retaining rapid responsiveness for interactive commands, each descending queue tier is assigned an exponentially larger time quantum—typically **twice the quantum of the preceding queue**:

```mermaid
flowchart LR
    subgraph MLFQ_VariableQ ["Case 3: Variable Quantum Per Queue Tier"]
        direction TB
        Q1["<b>Queue 1</b><br/>Quantum = 8 ms"]
        Q2["<b>Queue 2</b><br/>Quantum = 16 ms"]
        Q3["<b>Queue 3</b><br/>FCFS (Run to completion)"]
        
        Q1 -->|"Exhausts 8 ms"| Q2
        Q2 -->|"Exhausts 16 ms"| Q3
    end
```

- **Queue 1 ($q = 8\text{ ms}$):** Rapid turnaround for short interactive bursts; 80% of interactive requests finish here.
- **Queue 2 ($q = 16\text{ ms}$):** Provides longer uninterrupted execution for medium-length routines.
- **Queue 3 (FCFS):** Long CPU-bound jobs run without the constant interruption and cache disruption of tiny time slices, allowing them to complete substantial processing blocks efficiently.

---

### 4.13.5 Case 4: Queue Aging and Indefinite Postponement Resolution
To prevent CPU-bound jobs trapped in lower-level queues from starving when an influx of interactive tasks saturates upper queues, the kernel implements **Aging**:

```mermaid
flowchart TD
    subgraph AgingArchitecture ["Case 4: Aging and Priority Boosting"]
        direction TB
        Q1["<b>Queue 1 (Highest)</b>"]
        Q2["<b>Queue 2</b>"]
        Q3["<b>Queue 3 (Lowest)</b>"]
        
        Q1 --> Q2 --> Q3
        Q3 -.->|"Wait Time > Age Threshold (Priority Boosting)"| Q1
        Q3 -->|"Gradual Promotion"| Q2
    end
```

- **Tracking:** The operating system records the cumulative wait time spent by each process in lower-priority queues.
- **Elevation:** If a process waits longer than a defined threshold without being scheduled, the Processor Manager incrementally elevates its priority, migrating it to the next higher queue.
- **Priority Boosting:** In some operating systems (e.g., Solaris, FreeBSD), the scheduler periodically resets all waiting processes back to the top queue simultaneously, purging stale priority bottlenecks.

---

## 4.14 Earliest Deadline First (EDF) Real-Time Scheduling

### 4.14.1 Dynamic Priority Scheduling for Real-Time Systems
**Earliest Deadline First (EDF)** is an optimal dynamic-priority, preemptive scheduling algorithm engineered specifically for **Real-Time Operating Systems (RTOS)**.

- **Real-Time Mandate:** In real-time computing, computational correctness depends not only on logical output validity, but on the exact wall-clock instant at which output is delivered.
  - **Hard Real-Time:** Missing a deadline constitutes catastrophic system failure (e.g., automotive ABS brakes, flight navigation avionics).
  - **Soft Real-Time:** Missing a deadline degrades quality of service but does not destroy the system (e.g., video streaming frame drops).
- **EDF Priority Assignment Rule:**
  $$\text{Priority}(J) \propto \frac{1}{\text{Absolute Deadline}(J)}$$
  The process with the closest upcoming absolute deadline is dynamically assigned the highest priority. If a newly arrived job has an absolute deadline earlier than that of the currently executing job, the running job is preempted immediately.

---

### 4.14.2 Case Study Walkthrough: Six-Job EDF Timeline and Missed Deadlines
Consider six real-time jobs arriving across an 18 ms timeline:

| Job | Arrival Time (ms) | Execution Burst (ms) | Absolute Deadline (ms) | Time-Before-Deadline at Arrival (ms) |
|---|---|---|---|---|
| **Job A** | 0 | 3 | 6 | 6 |
| **Job B** | 1 | 1 | 2 | 1 |
| **Job C** | 2 | 5 | 10 | 8 |
| **Job D** | 3 | 2 | 8 | 5 |
| **Job E** | 3 | 2 | 8 | 5 |
| **Job F** | 5 | 5 | 15 | 10 |

#### Chronological Execution Trace
- **Time 0:** Job A arrives with deadline 6. Job A begins execution on the CPU.
- **Time 1:** Job B arrives with deadline 2.
  - *Comparison:* $\text{Deadline}(B) = 2 < \text{Deadline}(A) = 6$.
  - *Decision:* **Preempt Job A!** Job B executes from Time 1 to 2.
  - **At Time 2:** Job B finishes. Its completion time $2 \le 2$. **Job B successfully meets its deadline!**
- **Time 2:** Job C arrives with deadline 10.
  - Active jobs: Job A (deadline 6), Job C (deadline 10).
  - *Decision:* Job A has the earlier deadline ($6 < 10$). Job A resumes execution from Time 2 to 4 (completing its remaining 2 ms burst).
  - **At Time 4:** Job A finishes. Completion time $4 \le 6$. **Job A successfully meets its deadline!**
- **Time 3 (retroactive check):** Jobs D and E arrived at Time 3, both having deadline 8.
- **At Time 4:** Available ready jobs:
  - Job D (deadline 8)
  - Job E (deadline 8)
  - Job C (deadline 10)
  - *Decision:* Tie between D and E. Job E is dispatched from Time 4 to 6.
  - **At Time 6:** Job E finishes. Completion time $6 \le 8$. **Job E successfully meets its deadline!**
- **Time 6 to 8:** Job D is dispatched. Executes for 2 ms.
  - **At Time 8:** Job D finishes. Completion time $8 \le 8$. **Job D successfully meets its deadline!**
- **Time 5 (retroactive check):** Job F arrived at Time 5 with deadline 15.
- **At Time 8:** Available ready jobs:
  - Job C (deadline 10, requires 5 ms burst)
  - Job F (deadline 15, requires 5 ms burst)
  - *Decision:* Job C has earlier deadline ($10 < 15$). Job C is dispatched.
  - Job C executes from Time 8 to 13.
  - **At Time 13:** Job C completes its 5 ms burst.
  - **Deadline Violation:** Job C's absolute deadline was Time 10! Because it completed at Time 13, **Job C fails / misses its deadline by 3 ms**.
- **Time 13 to 18:** Job F is dispatched. Executes for 5 ms until Time 18.
  - **Deadline Violation:** Job F's absolute deadline was Time 15! Because it completed at Time 18, **Job F fails / misses its deadline by 3 ms**.

```mermaid
flowchart LR
    subgraph EDF_Timeline ["EDF Dynamic Priority Execution Timeline"]
        direction LR
        A1["Job A<br/>[0 to 1]"] --> B["Job B (Met!)<br/>[1 to 2]"] --> A2["Job A (Met!)<br/>[2 to 4]"] --> E["Job E (Met!)<br/>[4 to 6]"] --> D["Job D (Met!)<br/>[6 to 8]"] --> C["Job C (MISSED!)<br/>[8 to 13]"] --> F["Job F (MISSED!)<br/>[13 to 18]"]
    end
```

---

### 4.14.3 Overload Domino Effects and Computational Overhead
The walkthrough demonstrates the three classic hazards of EDF scheduling:
1. **Cascading Deadline Collapse (Domino Effect):** When system load temporarily exceeds $100\%$ processor capacity (total required compute time $>$ time remaining before deadlines), EDF behaves pathologically. Instead of dropping low-value tasks to preserve critical ones, the scheduler attempts to rescue jobs with near deadlines, causing multiple consecutive tasks to miss deadlines.
2. **Unpredictable Throughput:** Because priorities fluctuate continuously based on elapsed time rather than intrinsic importance, the system cannot guarantee which specific jobs will complete under transient overload.
3. **High Scheduling Overhead:** The operating system must continuously compute absolute deadlines, re-evaluate priority relations upon every single process arrival, and re-sort priority queues dynamically.

---

## 4.15 Operating System Interrupt Management

### 4.15.1 Interrupt Taxonomy: Synchronous vs. Asynchronous Signals
An **Interrupt** is an asynchronous hardware signal or synchronous software event that diverts the CPU from its current instruction execution path to a dedicated kernel routine called an **Interrupt Handler** or **Interrupt Service Routine (ISR)**.

```mermaid
flowchart TD
    subgraph InterruptTaxonomy ["Taxonomy of Operating System Interrupts"]
        direction TB
        Int["Operating System Interrupts"]
        Async["Asynchronous Hardware Interrupts<br/>(External to CPU Core)"]
        Sync["Synchronous Software Traps / Exceptions<br/>(Internal to Current Instruction)"]
        
        Int --> Async
        Int --> Sync
        
        Async --> PageInt["Page Interrupt (Memory Manager Page Fault)"]
        Async --> TimeInt["Time Quantum Expiration Interrupt (Timer Hardware)"]
        Async --> IOInt["I/O Interrupt (Disk / Network / Keyboard Controller)"]
        
        Sync --> ArithInt["Illegal Arithmetic Operation<br/>(Divide by Zero, Overflow, Underflow)"]
        Sync --> InstrInt["Illegal Job Instruction<br/>(Privilege Violation, Invalid Opcode, Out-of-Bounds Memory)"]
    end
```

#### Detailed Breakdown of Interrupt Categories
1. **Page Interrupt (Page Fault):** Dispatched by the Memory Management Unit (`MMU`) when an executing program references a virtual memory page whose Page Map Table (`PMT`) status bit is set to 0 (non-resident in RAM). Suspends the thread while the Memory Manager retrieves the page from secondary backing storage.
2. **Time Quantum Expiration Interrupt:** Dispatched by the system hardware clock generator when the countdown register drops to zero. Forces preemption in Round Robin and MLFQ schedulers.
3. **I/O Interrupt:** Asserted by a device controller (e.g., NVMe drive, NIC, USB bus) upon completing a `READ` or `WRITE` buffer transfer, notifying the Device Manager that requested data is available.
4. **Internal / Synchronous Traps (Software Exceptions):**
   - **Illegal Arithmetic Operations:** Division by zero (`EZeroDivide`), invalid floating-point operations (NaN generation), or fixed-point integer arithmetic overflows/underflows.
   - **Illegal Instructions:** Executing protected kernel opcodes from unprivileged user space (`ring 3`), attempting to access unmapped or protected memory addresses (Segmentation Fault / General Protection Fault), or executing corrupted binary instruction bytes.

---

### 4.15.2 Interrupt Service Routine (ISR) Architecture and State Transition Cycle
When an interrupt signal is asserted, the hardware CPU core and the operating system execute a coordinated state-preservation sequence:

```mermaid
sequenceDiagram
    autonumber
    actor Dev as "Hardware Device / MMU / Timer"
    participant CPU as "CPU Execution Core"
    participant Kernel as "OS Kernel / Interrupt Vector Table"
    participant ISR as "Interrupt Service Routine (ISR)"
    participant PCB as "Process Control Block (PCB)"

    Dev->>CPU: Asserts Hardware Interrupt Signal (IRQ line)
    CPU->>Kernel: Pauses instruction cycle and fetches Interrupt Vector ID
    Kernel->>PCB: ATOMIC STATE SAVE - Saves Program Counter, Status Flags, Registers
    Kernel->>ISR: Dispatches execution to specific ISR address
    Note over ISR: Services device request, transfers buffer, or logs trap
    alt Recoverable Event (I/O Finished / Page Loaded)
        ISR->>Kernel: Acknowledges completion (EOI signal)
        Kernel->>PCB: Restores saved process registers and Program Counter
        Kernel->>CPU: Resumes interrupted program execution
    else Non-Recoverable Fault (Segmentation Fault / Divide by Zero)
        ISR->>Kernel: Flags unrecoverable exception
        Kernel->>Kernel: Instantiates OS error dialog or dumps core file
        Kernel->>PCB: Updates process state to FINISHED, reclaims memory and handles
    end
```

---

### 4.15.3 Exception Handling and Non-Recoverable Failure Remediation
When an unrecoverable illegal operation is detected by the operating system kernel:
1. **Capture & Describe:** The Interrupt Handler queries hardware status registers to capture the exact exception code (e.g., `0xC0000005: Access Violation`, `0xC000001D: Illegal Instruction`, or `0xC0000094: Integer Division by Zero`) and records the memory address where the violation occurred.
2. **Thread State Serialization:** The faulting process is immediately stripped of its CPU allocation. Its stack backtrace, register states, and thread descriptors are preserved for forensic core dump analysis.
3. **User-Space Error Remediation:** The OS displays a diagnostic fault notice (e.g., Windows Application Error: *"The instruction at 0x0700609c referenced memory at 0x00000014. The memory could not be 'read'. Click on OK to terminate the program"*).
4. **Clean Resource Reclaiming:** The Process Manager terminates the rogue process, directing the File Manager to close orphaned file handles, the Device Manager to release locked hardware controllers, and the Memory Manager to free all allocated dynamic partitions, page frames, and tables back to the global pool.

---

# Topic 5: Process Management: Concurrency, Deadlocks, and Synchronization Models

## 5.1 Synchronization Foundations and the Concurrency Problem

### 5.1.1 The Narrow Staircase Analogy: Deadlock, Livelock, and Starvation
In a multiprogramming and multiprocessing operating system, multiple concurrent processes actively share finite hardware and software resources. When synchronization between competing processes is poorly designed or uncoordinated, the system can degenerate into pathological states of failure.

To visualize the fundamental distinctions between these synchronization pathologies, computer scientists employ the **Narrow Staircase Analogy**:

```mermaid
flowchart TD
    subgraph StaircaseAnalogy ["The Narrow Staircase Synchronization Analogy"]
        direction TB
        SystemDef["<b>The Physical Environment:</b><br/>• System = A narrow staircase connecting two floors.<br/>• Resources = Stair treads and landing platforms.<br/>• Stairs Constraint = Wide enough for only <b>one person</b> at a time (Mutual Exclusion).<br/>• Landing Constraint = Capacity for <b>two people</b> to stand simultaneously."]
        
        subgraph Pathologies ["Three Major Synchronization Pathologies"]
            direction LR
            DL["<b>1. Deadlock</b><br/>Two people meet midway on the narrow stairs.<br/>Neither person can advance.<br/>Neither person is willing to retreat.<br/><b>Result: Complete permanent freeze.</b>"]
            LL["<b>2. Livelock</b><br/>Two people meet on a floor landing.<br/>Each steps aside to let the other pass.<br/>Both simultaneously step in the exact same direction.<br/>Both continuously move, yet make <b>zero progress</b>."]
            SV["<b>3. Starvation</b><br/>A person waits politely on the landing for a gap in traffic.<br/>Continuous streams of people arrive from the other direction.<br/>A break never comes.<br/><b>Result: Indefinite postponement.</b>"]
        end
        
        SystemDef --> Pathologies
    end
```

The table below contrasts the formal operational attributes of these three synchronization failures:

| Synchronization Pathology | Process State | System CPU Activity | Resolution Feasibility | Primary System Manifestation |
|---|---|---|---|---|
| **Deadlock** | `BLOCKED` / `WAITING` (Passive) | $0\%$ execution progress on blocked threads | Impossible without external intervention (OS or operator) | Complete, permanent freeze of participating threads and locked resources |
| **Livelock** | `RUNNING` / `READY` (Active) | High CPU cycle consumption (actively executing state changes) | Can self-resolve if randomized backoff delays are introduced | Active execution without forward computational progress |
| **Starvation** | `READY` (Eligible to run) | Normal system throughput; CPU busy with high-priority jobs | Solved dynamically via priority aging algorithms | Indefinite postponement of disadvantaged low-priority processes |

---

### 5.1.2 System-Wide Impact and Real-Time Severity
While starvation represents an injustice confined to a few low-priority threads, a **Deadlock** is catastrophic because it locks resources permanently and rapidly contaminates the entire operating system:

```mermaid
flowchart LR
    subgraph DeadlockCascade ["Cascading System Deadlock Impact"]
        direction TB
        P1["Process 1 holds Resource A,<br/>blocks for Resource B"]
        P2["Process 2 holds Resource B,<br/>blocks for Resource A"]
        P3["Process 3 requests Resource A<br/>(Enters wait queue)"]
        P4["Process 4 requests Resource B<br/>(Enters wait queue)"]
        Collapse["System Resources Exhausted:<br/>Global Kernel Freeze"]
        
        P1 <===>|"Deadlock Loop"| P2
        P3 -->|"Queued behind P1"| P1
        P4 -->|"Queued behind P2"| P2
        P1 -.-> Collapse
        P2 -.-> Collapse
        P3 -.-> Collapse
        P4 -.-> Collapse
    end
```

1. **Entire System Contamination:** As deadlocked processes indefinitely hold non-shareable resources, incoming third-party processes that request those same resources become blocked in queues. Over time, threads across multiple subsystems stall, exhausting thread tables and memory until the entire system freezes.
2. **Prevalence in Interactive Environments:** Interactive operating systems dynamically allocate files, memory segments, peripheral devices, and database locks based on unpredictable user input commands, dramatically increasing deadlock opportunities.
3. **Criticality in Real-Time Systems (RTOS):** In automotive control systems (e.g., brake-by-wire), avionics flight management, or life-support medical hardware, a task deadline missed due to deadlock constitutes immediate, non-recoverable physical catastrophe. Operating systems must implement explicit policies to prevent, avoid, detect, or resolve deadlocks.

---

## 5.2 Directed Graph Modeling of Deadlocks (Holt Graphs)

### 5.2.1 Graph Notation, Topological Primitives, and Edge Semantics
In 1972, **Richard Holt** formulated the mathematical model known as the **Resource Allocation Graph (RAG)**, or **Holt Directed Graph**, to formally detect and analyze deadlocks in concurrent operating systems.

```mermaid
flowchart LR
    subgraph HoltPrimitives ["Holt Directed Graph Topological Primitives"]
        direction TB
        P_Node["<b>Process Node (Circle)</b><br/>Represents an active thread or process"]
        R_Node["<b>Resource Node (Square / Rectangle)</b><br/>Represents a non-shareable system resource"]
        
        AllocEdge["<b>Resource Allocation Edge (Solid Line)</b><br/>$R_j \\to P_i$<br/>Resource $R_j$ is currently held by Process $P_i$"]
        ReqEdge["<b>Resource Request Edge (Dashed Line)</b><br/>$P_i \\dashrightarrow R_j$<br/>Process $P_i$ is currently blocked waiting for Resource $R_j$"]
    end
```

#### Graph Construction Rules
1. **Nodes ($V = P \cup R$):**
   - **Process Nodes ($P = \{P_1, P_2, \dots, P_n\}$):** Drawn as **Circles**.
   - **Resource Nodes ($R = \{R_1, R_2, \dots, R_m\}$):** Drawn as **Squares** or **Rectangles**.
2. **Directed Edges ($E$):**
   - **Allocation Edge (Holding Edge):** A **solid directed edge** originating from a resource node and terminating at a process node:
     $$R_j \to P_i$$
     Indicates that one unit of resource $R_j$ has been allocated to and is currently held exclusively by process $P_i$.
   - **Request Edge (Waiting Edge):** A **dashed directed edge** originating from a process node and terminating at a resource node:
     $$P_i \dashrightarrow R_j$$
     Indicates that process $P_i$ has requested resource $R_j$, cannot proceed without it, and is suspended in a `WAITING` state.
3. **The Cycle Theorem for Single-Instance Resources:**
   - In a system where every resource type possesses exactly **one unit / instance**:
     $$\text{A Directed Cycle in the Graph} \iff \text{A Deadlock Exists}$$
     The presence of a closed directed loop is both a **necessary and sufficient condition** for system deadlock.

---

### 5.2.2 Single-Process Resource Acquisition Lifecycle
To observe how edges dynamically materialize and transform during program execution, consider Process 1 acquiring two non-shareable resources (Resource A and Resource B) across three chronological snapshots:

```mermaid
flowchart TD
    subgraph Snapshot1 ["Snapshot 1: Initial Allocation"]
        direction LR
        RA1["Resource A"] -->|"Solid: Allocated"| P1_1["Process 1"]
        RB1["Resource B"]
    end
    
    subgraph Snapshot2 ["Snapshot 2: Second Request"]
        direction LR
        RA2["Resource A"] -->|"Solid: Holds A"| P1_2["Process 1"]
        P1_2 -.->|"Dashed: Requests B"| RB2["Resource B"]
    end
    
    subgraph Snapshot3 ["Snapshot 3: Complete Acquisition"]
        direction LR
        RA3["Resource A"] -->|"Solid: Holds A"| P1_3["Process 1"]
        RB3["Resource B"] -->|"Solid: Holds B"| P1_3
    end
    
    Snapshot1 --> Snapshot2 --> Snapshot3
```

- **Top (Snapshot 1):** Process 1 requests Resource A. Resource A is available and allocated to Process 1 (solid edge: $R_A \to P_1$).
- **Middle (Snapshot 2):** Process 1, while still holding Resource A, requests Resource B. A dashed edge is drawn from Process 1 to Resource B ($P_1 \dashrightarrow R_B$).
- **Bottom (Snapshot 3):** Resource B is granted to Process 1. The dashed request edge transforms into a solid allocation edge ($R_B \to P_1$). Process 1 now holds all required resources and runs to completion, after which both edges are removed as resources are returned to the free pool.

---

## 5.3 Comprehensive Case Studies of Deadlock Across System Subsystems

Deadlocks arise when processes demand exclusive access to **non-sharable, non-preemptable resources**. The operating system manages numerous distinct categories of such resources, each exhibiting unique deadlock dynamics:

```mermaid
flowchart TD
    subgraph DeadlockDomains ["Six Major Operating System Deadlock Domains"]
        direction TB
        D1["1. File Requests (Exclusive File Handles)"]
        D2["2. Databases (Row/Table Locks & Race Conditions)"]
        D3["3. Dedicated Device Allocation (Tape Drives, Audio Recorders)"]
        D4["4. Multiple Device Allocation (Scanners, Printers, Plotters)"]
        D5["5. Spooling Systems (Disk Buffer Storage Exhaustion)"]
        D6["6. Disk Sharing (Arm Thrashing & Livelock)"]
    end
```

---

### 5.3.1 Case 1: Deadlocks in File Sharing and Exclusive Locks
When multiple processes require exclusive read-write file handles across multiple files simultaneously, mutual lock holding produces immediate deadlock.

#### Scenario Setup
Two accounting programs, **Purchasing Program 1 ($P_1$)** and **Purchasing Program 2 ($P_2$)**, must update two shared accounting files:
- **Inventory File ($F_1$)**
- **Supplier File ($F_2$)**

```mermaid
flowchart TD
    subgraph FileDeadlockGraph ["Holt Graph: Deadlock on File Requests"]
        direction LR
        F1["Inventory File (F1)"]
        F2["Supplier File (F2)"]
        P1["Purchasing (P1)"]
        P2["Purchasing (P2)"]
        
        F1 -->|"Allocated to"| P1
        P1 -.->|"Requests (Blocked)"| F2
        F2 -->|"Allocated to"| P2
        P2 -.->|"Requests (Blocked)"| F1
    end
```

#### Deadlock Progression
1. $P_1$ requests and opens the **Inventory File ($F_1$)** with exclusive write lock ($F_1 \to P_1$).
2. $P_2$ requests and opens the **Supplier File ($F_2$)** with exclusive write lock ($F_2 \to P_2$).
3. $P_1$ issues a system call to open $F_2$. Because $F_2$ is locked exclusively by $P_2$, the File Manager suspends $P_1$ ($P_1 \dashrightarrow F_2$).
4. $P_2$ issues a system call to open $F_1$. Because $F_1$ is locked exclusively by $P_1$, the File Manager suspends $P_2$ ($P_2 \dashrightarrow F_1$).
5. **The Deadlock Cycle:** A closed cycle is forged:
   $$F_1 \to P_1 \dashrightarrow F_2 \to P_2 \dashrightarrow F_1$$
6. **Consequences:** Neither program can advance. The lock persists indefinitely until the operating system aborts one program or an administrator terminates it. Furthermore, all other system programs requiring access to either $F_1$ or $F_2$ are placed on hold.

---

### 5.3.2 Case 2: Deadlocks in Databases and Transaction Granularity
In modern relational database management systems (RDBMS), **locking** is mandatory to guarantee data integrity, serializability, and ACID consistency. However, locking creates direct opportunities for deadlocks.

```mermaid
flowchart TD
    subgraph LockingLevels ["Database Locking Granularity Tiers"]
        direction TB
        L1["<b>1. Entire Database Lock</b><br/>Coarsest granularity; locks the entire database instance.<br/>• Advantage: Zero deadlocks inside the database.<br/>• Disadvantage: Concurrency reduced to 1 user; disastrous throughput."]
        L2["<b>2. Table / Subsection Lock</b><br/>Locks an entire relation, table partition, or segment.<br/>• Balances bulk update protection against moderate concurrency."]
        L3["<b>3. Individual Record / Row Lock</b><br/>Finest granularity; locks only specific row tuples being mutated.<br/>• Advantage: Maximum concurrency for hundreds of simultaneous users.<br/>• Disadvantage: High lock-table overhead; maximum risk of deadlocks."]
        
        L1 --> L2 --> L3
    end
```

#### The Database Deadlock Cycle
Consider two transaction processes, $P_1$ and $P_2$, that each need to update two database records, Record 1 ($R_1$) and Record 2 ($R_2$):
- $P_1$ locks Record $R_1$.
- $P_2$ locks Record $R_2$.
- $P_1$ requests a lock on Record $R_2$ $\implies$ $P_1$ is blocked by $P_2$.
- $P_2$ requests a lock on Record $R_1$ $\implies$ $P_2$ is blocked by $P_1$.
- Circular wait forms $\implies$ **Database Deadlock** occurs!

---

### 5.3.3 The Concurrency Dilemma: Race Conditions and the Lost Update Anomaly
Why must database engines implement locks if locking causes deadlocks? Because eliminating locks introduces a far worse failure: **The Race Condition** and the **Lost Update Anomaly**.

```mermaid
sequenceDiagram
    autonumber
    participant DB as Shared Database Record
    participant P1 as Process 1 (Grades Update)
    participant P2 as Process 2 (Address Update)

    Note over DB: Initial Record: Jones | GPA = 2.5 | ADDR: 5th Ave.
    P1->>DB: Reads record (GPA = 2.5, ADDR = 5th Ave.)
    P2->>DB: Reads identical record concurrently (GPA = 2.5, ADDR = 5th Ave.)
    Note over P1: Calculates new GPA = 3.0 (Local buffer)
    Note over P2: Changes address to "Main St." (Local buffer)
    P1->>DB: Rewrites record: Jones | GPA = 3.0 | ADDR = 5th Ave.
    Note over DB: P1 Wins Race! Record temporarily updated.
    P2->>DB: Rewrites record: Jones | GPA = 2.5 | ADDR = Main St.
    Note over DB: FATAL OVERWRITE: P2 overwrites P1's GPA back to 2.5!<br/>GPA update is completely LOST!
```

> [!warning] The Fundamental Concurrency Trade-Off
> - **Without Locking:** A **Race Condition** causes unpredictable data corruption. The final record state depends on microsecond execution timing. In the example above, Process 2 blindly overwrote Process 1's GPA update, reverting it to 2.5.
> - **With Locking:** Data integrity is strictly preserved, but threads become susceptible to **Deadlock**.
> - **Engineering Solution:** Operating systems and DBMS engines use fine-grained record locking combined with automated **Deadlock Detection Algorithms** (e.g., Wait-For Graph cycle checking) that automatically abort and roll back one transaction when a cycle appears.

---

### 5.3.4 Case 3: Deadlocks in Dedicated Device Contention
Dedicated devices are physical hardware peripherals that can only be safely driven by a single process at a time (e.g., magnetic tape drives, optical disc burners, standalone audio recorders, laser projectors).

#### Scenario 1: The Two Audio Recorders (Slide 12)
- Two administrators run educational training processes, $P_1$ and $P_2$.
- Each program requires **two audio recorders** simultaneously to dub an audio stream.
- The laboratory has only **two audio recorders** available ($R_1$ and $R_2$).
- **Deadlock Sequence:**
  1. $P_1$ requests and acquires Recorder $R_1$.
  2. $P_2$ requests and acquires Recorder $R_2$.
  3. $P_1$ requests Recorder $R_2$ $\implies$ blocked waiting for $P_2$.
  4. $P_2$ requests Recorder $R_1$ $\implies$ blocked waiting for $P_1$.
  5. Both educational processes stall permanently.

#### Scenario 2: The Two Projectors (Chris & Jay - Slide 13)
Consider two instructors, Chris ($P_1$) and Jay ($P_2$), teaching adjacent seminar rooms:
- Resource #1: Projector closest to the office.
- Resource #2: Projector closest to the printer.

```mermaid
flowchart TD
    subgraph ProjectorDeadlock ["Holt Graph: Projector Resource Deadlock"]
        direction LR
        R1["Resource #1 (Office Projector)"]
        R2["Resource #2 (Printer Projector)"]
        P1["Chris (P1)"]
        P2["Jay (P2)"]
        
        R1 -->|"Allocated to"| P1
        P1 -.->|"Requests (Blocked)"| R2
        R2 -->|"Allocated to"| P2
        P2 -.->|"Requests (Blocked)"| R1
    end
```

- Chris ($P_1$) requests and receives Resource #1.
- Jay ($P_2$) requests and receives Resource #2.
- Chris ($P_1$) requests Resource #2 to show a second presentation screen, but is blocked because Jay is holding it.
- Jay ($P_2$) requests Resource #1 to display reference slides, but is blocked because Chris is holding it.
- Deadlock manifests: neither instructor surrenders their allocated projector.

---

### 5.3.5 Case 4: Multiple Peripheral Allocation and Circular Blocking
Deadlocks are not restricted to pairwise interactions. A circular wait chain can involve multiple heterogeneous peripherals and three or more processes:

```mermaid
flowchart TD
    subgraph MultiDeviceDeadlock ["Holt Graph: 3-Process 3-Device Deadlock"]
        direction TB
        Scanner["Scanner"]
        Printer["Printer"]
        Plotter["Plotter"]
        
        P1["Process P1"]
        P2["Process P2"]
        P3["Process P3"]
        
        Scanner -->|"Allocated to"| P1
        P1 -.->|"Requests (Blocked)"| Printer
        
        Printer -->|"Allocated to"| P2
        P2 -.->|"Requests (Blocked)"| Plotter
        
        Plotter -->|"Allocated to"| P3
        P3 -.->|"Requests (Blocked)"| Scanner
    end
```

#### Chronological Event Trace
1. Process $P_1$ requests and is allocated the **Scanner**.
2. Process $P_2$ requests and is allocated the **Printer**.
3. Process $P_3$ requests and is allocated the **Plotter**.
4. Process $P_1$ requests the Printer $\implies$ blocked because $P_2$ holds it ($P_1 \dashrightarrow \text{Printer}$).
5. Process $P_2$ requests the Plotter $\implies$ blocked because $P_3$ holds it ($P_2 \dashrightarrow \text{Plotter}$).
6. Process $P_3$ requests the Scanner $\implies$ blocked because $P_1$ holds it ($P_3 \dashrightarrow \text{Scanner}$).
7. **The 3-Element Cycle:**
   $$\text{Scanner} \to P_1 \dashrightarrow \text{Printer} \to P_2 \dashrightarrow \text{Plotter} \to P_3 \dashrightarrow \text{Scanner}$$
   All three processes are deadlocked, idling three valuable peripheral devices.

---

### 5.3.6 Case 5: Spooling Subsystem Deadlocks and Disk Buffer Exhaustion
Operating systems implement **Spooling** (*Simultaneous Peripheral Operations On-Line*) to transform dedicated, mechanically slow peripherals (such as paper printers) into virtual shared devices:

```mermaid
flowchart LR
    subgraph SpoolingArchitecture ["Spooling Subsystem Architecture"]
        direction LR
        P1["Process 1"] --> Spooler
        P2["Process 2"] --> Spooler
        P3["Process 3"] --> Spooler
        
        subgraph Spooler ["Print Spooler Subsystem"]
            DiskBuffer["Spool Disk Storage<br/>(Intermediate Buffer Area)"]
        end
        
        DiskBuffer --> PhysicalPrinter["Physical Mechanical Printer"]
    end
```

#### Operational Rule of Mechanical Printers
A physical printer cannot begin printing until an application has generated and closed the **entire print file**. If the printer started printing partial pages, pages from different user jobs would be interleaved and ruined.

#### The Spooling Deadlock Trap
1. Multiple processes ($P_1, P_2, P_3$) concurrently generate massive print jobs.
2. The print spooler accepts output streams and writes them into the designated **Spool Disk Storage Area**.
3. The spool disk partition reaches **$100\%$ capacity** before any single process has finished writing its entire print file.
4. **The Deadlock:**
   - Every process ($P_1, P_2, P_3$) is suspended, blocked waiting for additional spool disk space to finish writing their respective files.
   - The printer sits completely idle because it cannot start printing until at least **one complete file** is closed and released.
   - Because the printer does not print, it cannot delete printed files to free disk space.
   - The system is completely deadlocked.

---

### 5.3.7 Case 6: Livelock in Shared Disk Arm Scheduling and Physical HDD Mechanics
Unlike deadlocks (where processes are passively asleep in wait queues), **Livelock** involves active, continuous execution of state changes that achieve zero computational work. A classic hardware example occurs in shared mechanical Hard Disk Drives (HDD).

```mermaid
flowchart TD
    subgraph HDD_Livelock ["HDD Actuator Arm Livelock Dynamics"]
        direction TB
        subgraph Commands ["Competing User Commands in Memory"]
            direction LR
            P1_Cmd["Process P1 Command:<br/><b>Read record at Track 20</b>"]
            P2_Cmd["Process P2 Command:<br/><b>Read record at Track 310</b>"]
        end
        
        subgraph Controller ["I/O Channel & Disk Controller"]
            Arm["Actuator Arm oscillates between Track 20 and Track 310<br/>without settling long enough to read data sectors"]
        end
        
        subgraph PhysicalDisk ["Physical Platter Surface"]
            T20["Track 20 (Outer Cylinder)"]
            T310["Track 310 (Inner Cylinder)"]
        end
        
        Commands --> Controller
        Controller <--> PhysicalDisk
    end
```

#### Physical Disk Geometry Foundations
A mechanical hard disk consists of stacked rotating magnetic platters spun by a spindle motor:
- **Platters & Surfaces:** Rigid circular disks coated with a magnetic layer.
- **Tracks:** Concentric circular recording rings on each platter surface.
- **Cylinders:** The vertical alignment of matching track numbers across all platter surfaces.
- **Sectors:** Geometric pie-slice subdivisions along each track storing individual blocks of data (typically 512 bytes or 4 KB).
- **Actuator Arm & Read/Write Heads:** A mechanical arm that moves radially inward and outward across the spinning platters to position the read head over the desired track (**Seek Time**).

#### Livelock Oscillation Dynamics
1. Process $P_1$ requests a record located on **Track 20**.
2. Process $P_2$ requests a record located on **Track 310**.
3. As the disk read/write actuator arm sweeps toward Track 20, $P_2$'s command interrupts the controller. The arm reverses direction toward Track 310.
4. Before the arm can settle on Track 310 and complete head stabilization, $P_1$'s command triggers another reversal.
5. The read/write arm sweeps continuously back and forth between Track 20 and Track 310.
6. **Livelock Manifestation:** The CPU and disk controller are 100% active, the actuator motor is consuming maximum electrical power, yet **neither I/O request is ever satisfied**.
7. **Resolution:** The operating system resolves this via directional disk arm scheduling algorithms (e.g., **SCAN / Elevator Algorithm**, **C-SCAN**) that force the arm to sweep in a single continuous direction, servicing all pending requests on that path before reversing.

---

## 5.4 The Four Necessary Conditions for Deadlock (Coffman Conditions)

### 5.4.1 Formal Definition of the Four Simultaneous Coffman Conditions
In 1971, **Edward G. Coffman Jr.**, Michael J. Elphick, and Arie Shoshani published the definitive mathematical proof that a deadlock can arise if and only if **four structural conditions hold simultaneously** within the operating system:

```mermaid
flowchart TD
    subgraph CoffmanFour ["The Four Coffman Conditions for Deadlock (1971)"]
        direction TB
        C1["<b>1. Mutual Exclusion</b><br/>At least one resource must be held in a non-shareable mode.<br/>Only one process can utilize the resource at any given instant."]
        C2["<b>2. Resource Holding (Hold and Wait)</b><br/>A process currently holding allocated resources is permitted<br/>to request and wait for additional resources without releasing its current holdings."]
        C3["<b>3. No Preemption</b><br/>Resources cannot be forcibly confiscated from a process.<br/>A resource can only be released voluntarily by the process holding it upon completion."]
        C4["<b>4. Circular Wait</b><br/>A closed chain of processes $\{P_0, P_1, \dots, P_n\}$ exists such that<br/>$P_0$ waits for a resource held by $P_1$, $P_1$ waits for $P_2$, and $P_n$ waits for $P_0$."]
        
        C1 --> DeadlockCondition["<b>SYSTEM DEADLOCK</b><br/>(All 4 Conditions Must Hold Simultaneously)"]
        C2 --> DeadlockCondition
        C3 --> DeadlockCondition
        C4 --> DeadlockCondition
    end
```

1. **Mutual Exclusion:**
   - The resources involved must be non-shareable. If another process requests the resource, that process must be delayed until the resource is released. (Shareable resources, such as read-only files, can never be involved in a deadlock).
2. **Resource Holding (Hold and Wait):**
   - A process must currently hold at least one resource while concurrently waiting to acquire additional resources that are held by other operating processes.
3. **No Preemption:**
   - Resources cannot be preempted; that is, the operating system kernel cannot forcibly strip a process of its allocated resource. The resource can only be surrendered voluntarily by the process after it has finished its task.
4. **Circular Wait:**
   - A closed chain of processes must exist:
     $$P_0 \to P_1 \to P_2 \to \dots \to P_n \to P_0$$
     where each process $P_i$ is waiting for a resource held by $P_{i+1}$, and $P_n$ is waiting for a resource held by $P_0$.

---

### 5.4.2 Mathematical Deadlock Theorems and Prevention Axioms
The Coffman formulation establishes the fundamental theorems of operating system deadlock design:

> [!important] The Coffman Deadlock Theorem
> **Deadlock occurs if and only if all four Coffman conditions are satisfied simultaneously.**
> If the operating system can guarantee that **even one single condition is prevented**, deadlock is mathematically impossible:
> $$\neg \text{Mutual Exclusion} \lor \neg \text{Resource Holding} \lor \neg \text{No Preemption} \lor \neg \text{Circular Wait} \implies \text{No Deadlock}$$

#### Practical Strategies to Invalidate Individual Conditions
1. **Attacking Mutual Exclusion:** Spool dedicated devices (e.g., printers) or make data structures read-only. However, many hardware devices and write operations are intrinsically exclusive and cannot be virtualized.
2. **Attacking Resource Holding (Hold and Wait):** Require processes to request **all required resources upfront at initiation** (all-or-nothing allocation). If even one resource is unavailable, none are granted. *Drawback:* Catastrophically low resource utilization and severe starvation of multi-resource jobs.
3. **Attacking No Preemption:** If a process holding resources requests another resource that is unavailable, all its currently held resources are forcibly preempted. *Drawback:* Difficult to apply to stateful resources like database transactions or printers without corrupting data or ruining physical printouts.
4. **Attacking Circular Wait:** Impose a **Strict Global Linear Ordering** on all system resources ($F: R \to \mathbb{N}$). A process can only request resources in strictly ascending numerical order ($R_i$ before $R_j$ if and only if $F(R_i) < F(R_j)$). *Advantage:* Highly effective, widely implemented in modern kernels to prevent lock hierarchies from forming cycles.

---

## 5.5 Algorithmic Analysis of Resource Allocation Graphs

To master deadlock detection using Holt graphs, we analyze three canonical multi-process, multi-resource execution scenarios involving three processes ($P_1, P_2, P_3$) and three resources ($R_1, R_2, R_3$).

---

### 5.5.1 Scenario 1: Sequential Allocation and Orderly Resource Release (No Deadlock)
In an orderly system, processes release held resources before subsequent requests are issued, ensuring no request edges ever coincide with holding edges to form a chain.

#### Event Chronology

| Event Number | Initiating Process | Resource | Action Description | System State |
|---|---|---|---|---|
| **Event 1** | Process 1 ($P_1$) | Resource 1 ($R_1$: Printer) | Requests and is allocated $R_1$ | $R_1 \to P_1$ |
| **Event 2** | Process 1 ($P_1$) | Resource 1 ($R_1$: Printer) | Releases $R_1$ | $R_1$ becomes free |
| **Event 3** | Process 2 ($P_2$) | Resource 2 ($R_2$: Disk Drive) | Requests and is allocated $R_2$ | $R_2 \to P_2$ |
| **Event 4** | Process 2 ($P_2$) | Resource 2 ($R_2$: Disk Drive) | Releases $R_2$ | $R_2$ becomes free |
| **Event 5** | Process 3 ($P_3$) | Resource 3 ($R_3$: Plotter) | Requests and is allocated $R_3$ | $R_3 \to P_3$ |
| **Event 6** | Process 3 ($P_3$) | Resource 3 ($R_3$: Plotter) | Releases $R_3$ | $R_3$ becomes free |

```mermaid
flowchart TD
    subgraph Scenario1Graph ["Scenario 1: Chronological Resource Flow (Zero Deadlock)"]
        direction LR
        subgraph Step1 ["Events 1-2"]
            R1_1["R1 (Printer)"] <-->|"Allocated then Released"| P1_1["Process 1"]
        end
        subgraph Step2 ["Events 3-4"]
            R2_2["R2 (Disk)"] <-->|"Allocated then Released"| P2_2["Process 2"]
        end
        subgraph Step3 ["Events 5-6"]
            R3_3["R3 (Plotter)"] <-->|"Allocated then Released"| P3_3["Process 3"]
        end
        Step1 --> Step2 --> Step3
    end
```

- **Topological Analysis:** At no point in time does any process hold a resource while requesting another (Hold and Wait is false). No dashed request edges exist simultaneously with conflicting allocation edges.
- **Outcome:** Zero cycles. **No deadlock.**

---

### 5.5.2 Scenario 2: Resource Holding and Circular Wait Closure (Deadlock Manifestation)
When processes hold their allocated resources while waiting for resources held by neighboring processes, a circular dependency crystallizes.

#### Event Chronology

| Event Number | Process | Resource | Action Description | Graph Edge Added |
|---|---|---|---|---|
| **Event 1** | $P_1$ | $R_1$ | $P_1$ requests and is allocated $R_1$ | Solid: $R_1 \to P_1$ |
| **Event 2** | $P_2$ | $R_2$ | $P_2$ requests and is allocated $R_2$ | Solid: $R_2 \to P_2$ |
| **Event 3** | $P_3$ | $R_3$ | $P_3$ requests and is allocated $R_3$ | Solid: $R_3 \to P_3$ |
| **Event 4** | $P_1$ | $R_2$ | $P_1$ requests $R_2$ (held by $P_2$); $P_1$ blocks | Dashed: $P_1 \dashrightarrow R_2$ |
| **Event 5** | $P_2$ | $R_3$ | $P_2$ requests $R_3$ (held by $P_3$); $P_2$ blocks | Dashed: $P_2 \dashrightarrow R_3$ |
| **Event 6** | $P_3$ | $R_1$ | $P_3$ requests $R_1$ (held by $P_1$); $P_3$ blocks | Dashed: $P_3 \dashrightarrow R_1$ |

```mermaid
flowchart TD
    subgraph Scenario2_Transition ["Scenario 2: Deadlock Manifestation Cycle"]
        direction TB
        subgraph SubgraphA ["State (a): Pending Resource Requests (Before Event 6)"]
            direction LR
            R1_a["R1"] -->|"Holds"| P1_a["P1"]
            P1_a -.->|"Requests"| R2_a["R2"]
            R2_a -->|"Holds"| P2_a["P2"]
            P2_a -.->|"Requests"| R3_a["R3"]
            R3_a -->|"Holds"| P3_a["P3"]
        end
        
        subgraph SubgraphB ["State (b): Circular Wait Closed (After Event 6)"]
            direction LR
            R1_b["R1"] -->|"Holds"| P1_b["P1"]
            P1_b -.->|"Requests"| R2_b["R2"]
            R2_b -->|"Holds"| P2_b["P2"]
            P2_b -.->|"Requests"| R3_b["R3"]
            R3_b -->|"Holds"| P3_b["P3"]
            P3_b -.->|"Requests (CYCLE CLOSED!)"| R1_b
        end
        
        SubgraphA ==>|"Event 6: P3 requests R1"| SubgraphB
    end
```

- **Topological Analysis:**
  - In State (a), a linear dependency chain exists ($P_1$ depends on $P_2$, which depends on $P_3$). No cycle exists yet; if $P_3$ finishes without further requests, the system can drain cleanly.
  - In State (b), Event 6 introduces the dashed edge $P_3 \dashrightarrow R_1$. A directed cycle forms:
    $$R_1 \to P_1 \dashrightarrow R_2 \to P_2 \dashrightarrow R_3 \to P_3 \dashrightarrow R_1$$
- **Outcome:** All four Coffman conditions are satisfied simultaneously. **The system is irreversibly deadlocked.**

---

### 5.5.3 Scenario 3: Deadlock Avoidance and Cycle Resolution via Timely Release
Even when multiple processes compete for overlapping resources, deadlock can be avoided if a process releases its held resources before a circular wait condition closes.

#### Event Chronology

| Event Number | Process | Resource | Action Description | System Graph Status |
|---|---|---|---|---|
| **Event 1** | $P_1$ | $R_1$ | $P_1$ requests and is allocated $R_1$ | $P_1$ holds $R_1$ |
| **Event 2** | $P_1$ | $R_2$ | $P_1$ requests and is allocated $R_2$ | $P_1$ holds both $R_1$ and $R_2$ |
| **Event 3** | $P_2$ | $R_1$ | $P_2$ requests $R_1$; blocks because $P_1$ holds it | Dashed: $P_2 \dashrightarrow R_1$ |
| **Event 4** | $P_3$ | $R_3$ | $P_3$ requests and is allocated $R_3$ | $P_3$ holds $R_3$ |
| **Event 5** | $P_1$ | $R_1$ | **$P_1$ releases $R_1$**, which is immediately allocated to $P_2$ | Solid: $R_1 \to P_2$; $P_2$ unblocks! |
| **Event 6** | $P_3$ | $R_2$ | $P_3$ requests $R_2$; blocks because $P_1$ still holds $R_2$ | Dashed: $P_3 \dashrightarrow R_2$ |
| **Event 7** | $P_1$ | $R_2$ | **$P_1$ releases $R_2$**, which is immediately allocated to $P_3$ | Solid: $R_2 \to P_3$; $P_3$ unblocks! |

```mermaid
flowchart TD
    subgraph Scenario3Progression ["Scenario 3: Deadlock Avoided via Timely Deallocation"]
        direction TB
        subgraph StageA ["Stage (a): P1 Holds R1 and R2; P2 Waiting"]
            direction LR
            R1_A["R1"] --> P1_A["P1"]
            R2_A["R2"] --> P1_A
            P2_A["P2"] -.->|"Waits"| R1_A
            R3_A["R3"] --> P3_A["P3"]
        end
        
        subgraph StageB ["Stage (b): P1 Releases R1 to P2; P3 Requests R2"]
            direction LR
            R1_B["R1"] -->|"Transferred"| P2_B["P2"]
            R2_B["R2"] --> P1_B["P1"]
            P3_B["P3"] -.->|"Waits"| R2_B
            R3_B["R3"] --> P3_B
        end
        
        subgraph StageC ["Stage (c): P1 Releases R2 to P3; P1 Finished!"]
            direction LR
            R1_C["R1"] --> P2_C["P2"]
            R2_C["R2"] -->|"Transferred"| P3_C["P3"]
            R3_C["R3"] --> P3_C
            P1_Done["P1 (Completed & Purged)"]
        end
        
        StageA ==> StageB ==> StageC
    end
```

- **Topological Analysis:**
  - At Stage (a), $P_1$ holds both $R_1$ and $R_2$. $P_2$ waits for $R_1$.
  - At Stage (b), $P_1$ successfully completes its operations requiring $R_1$ and **releases $R_1$**. The operating system transfers $R_1$ to $P_2$, unblocking $P_2$. Concurrently, $P_3$ requests $R_2$, which is still held by $P_1$.
  - At Stage (c), $P_1$ finishes with $R_2$ and **releases $R_2$**, which is transferred to $P_3$. Process $P_1$ terminates. Now $P_2$ holds $R_1$ and completes; $P_3$ holds $R_2$ and $R_3$ and completes.
- **Outcome:** Because $P_1$ surrendered its resources sequentially rather than indefinitely holding them while waiting for external dependencies, **no circular wait chain ever crystallized**. The system completed all three jobs safely with zero deadlocks.

---
