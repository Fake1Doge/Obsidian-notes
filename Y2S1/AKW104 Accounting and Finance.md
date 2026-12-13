---
title: AKW104 Accounting and Finance
course_code: AKW104
course_name: Accounting and Finance
course_type: free module
classification: elective
semester: Y2S1
tags:
  - accounting
  - finance
  - elective
  - financial-reporting
  - double-entry
  - general-ledger
  - accounting-cycle
  - y2s1
aliases:
  - AKW104
  - Accounting and Finance
---

> [!note] 📌 Free Module Elective Course
> **AKW104 Accounting and Finance** is an elective **free module** offered outside the core Computer Science / Software Engineering foundation. It provides standalone business, financial, and accounting literacy without prerequisite linkage to core technical courses.

# Chapter 1: Basic Accounting & The Recording Phase of the Accounting Cycle

## 1.1 The Accounting Cycle & Continuous Reporting Process

### 1.1.1 Definition, Scope, and Purpose of the Accounting Cycle
Financial accounting operates as an information system designed to capture, record, classify, summarize, and communicate the economic activities of an entity to external decision-makers (such as equity investors, creditors, financial institutions, regulatory authorities, and tax agencies) as well as internal management.

> [!info] Definition: The Accounting Cycle
> The **Accounting Cycle** is the standardized, chronological sequence of accounting procedures performed by an enterprise to identify, record, classify, and summarize financial transactions, culminating in the preparation and distribution of a complete set of formal financial statements at regular, predictable intervals.

The cycle represents an operational pipeline:
1. **Inception**: It begins at the moment an economic transaction occurs, substantiated by a verifiable source document (e.g., invoices, bank deposit slips, purchase orders, payroll records).
2. **Execution**: The transaction is sequentially processed through journalization, ledger posting, trial balance reconciliation, and end-of-period adjustments.
3. **Culmination**: It concludes with the generation of formal general-purpose financial statements (Income Statement, Statement of Retained Earnings / Equity, Balance Sheet, and Statement of Cash Flows) followed by the formal closing of temporary accounts.

```mermaid
flowchart TD
    subgraph AccountingCycleProcess["The 8-Step Continuous Accounting Cycle"]
        direction TB
        S1["Step 1: Journalize Transactions<br/>(Chronological Book of Original Entry)"]
        S2["Step 2: Post to Ledger Accounts<br/>(Classify into General Ledger Accounts)"]
        S3["Step 3: Prepare Unadjusted Trial Balance<br/>(Verify Debits = Credits)"]
        S4["Step 4: Make End-of-Period Adjustments<br/>(Accruals, Deferrals, Depreciation)"]
        S5["Step 5: Prepare Adjusted Trial Balance<br/>(Verify Post-Adjustment Equality)"]
        S6["Step 6: Prepare Financial Statements<br/>(Income Statement, Balance Sheet, Cash Flows)"]
        S7["Step 7: Journalize & Post Closing Entries<br/>(Zero Out Temporary Nominal Accounts)"]
        S8["Step 8: Prepare After-Closing Trial Balance<br/>(Confirm Permanent Account Balances)"]

        S1 --> S2 --> S3 --> S4 --> S5 --> S6 --> S7 --> S8
        S8 -.->|"Repeated for Next Accounting Period"| S1
    end
```

### 1.1.2 The Eight Sequential Steps of the Accounting Cycle
The accounting cycle consists of eight sequential, inviolable procedural steps executed during each accounting period:

1. **Journalize (Record) Business Transactions**:
   - As economic events transpire, they are initially recorded in chronological order in the **General Journal** (or specialized journals) using double-entry debit and credit notation supported by underlying source documents.
2. **Post Each Journal Entry to Appropriate Ledger Accounts**:
   - The recorded debits and credits from the journal entries are transferred (posted) to individual **Ledger Accounts** in the **General Ledger**, categorizing transactions by account type (Assets, Liabilities, Equity, Revenues, Expenses).
3. **Prepare the Trial Balance (Unadjusted Trial Balance)**:
   - At the close of the accounting period, the balance of every ledger account is extracted and listed on a trial balance schedule to verify the fundamental mathematical equality:
     $$\sum \text{Debit Balances} = \sum \text{Credit Balances}$$
4. **Making End-of-Period Adjustments**:
   - In accordance with the **accrual basis of accounting** and the **revenue recognition and matching principles**, adjusting journal entries are recorded and posted to account for accrued expenses, unearned revenues, prepaid assets consumed, and accumulated depreciation.
5. **Preparing an Adjusted Trial Balance**:
   - A second trial balance schedule is prepared post-adjustments to prove that debit and credit balances remain equal after adjusting entries have been posted.
6. **Preparing Formal Financial Statements**:
   - Using the verified balances from the adjusted trial balance, formal financial statements are synthesized in mandatory sequence:
     1. **Income Statement**: Evaluates profitability ($\text{Net Income} = \text{Revenues} - \text{Expenses}$).
     2. **Statement of Retained Earnings / Equity**: Reflects additions from Net Income and subtractions from Dividends / Owner Withdrawals.
     3. **Balance Sheet**: Discloses financial position at a specific point in time ($\text{Assets} = \text{Liabilities} + \text{Equity}$).
     4. **Statement of Cash Flows**: Categorizes cash movements across Operating, Investing, and Financing activities.
7. **Journalizing and Posting Closing Entries**:
   - Temporary accounts (nominal accounts: revenues, expenses, dividend/drawing accounts) are closed out to the permanent equity account (**Retained Earnings** or Capital) via the **Income Summary** account, resetting nominal account balances to zero for the upcoming fiscal period.
8. **Preparing an After-Closing (Post-Closing) Trial Balance**:
   - A final trial balance containing exclusively permanent (real/balance sheet) accounts is prepared to ensure that the ledger remains in mathematical equilibrium prior to commencing transactions in the subsequent period.

### 1.1.3 The Continuous Nature of Financial Reporting Cycles
Accounting is inherently cyclical. An enterprise cannot delay financial accounting until its eventual corporate liquidation; stakeholders require timely, periodic assessments of performance and solvency.

> [!tip] Extra Notes: The Time Period (Periodicity) Assumption
> Under the **Time Period Assumption** (Periodicity Principle), an organization's economic lifespan is divided into distinct artificial time intervals (fiscal months, quarters, half-years, or fiscal years). The eight-step accounting cycle is repeated continuously across each successive accounting period. This periodicity ensures that financial statements provide comparable, longitudinal benchmarks for evaluating organizational liquidity, solvency, and operational efficiency over time.

---

## 1.2 The Role & Governance Function of Accounting Records

### 1.2.1 Five Core Operational Objectives of Accounting Records
Accounting records represent far more than historical archives; they function as an enterprise-wide operational control system fulfilling five vital functions:

```mermaid
flowchart LR
    Records["Central Accounting Records<br/>(Journals, Ledgers, Documents)"]

    R1["1. Establish Accountability<br/>(Asset Custody & Fraud Prevention)"]
    R2["2. Track Routine Activities<br/>(Payrolls, Receivables, Payables)"]
    R3["3. Granular Inquiry<br/>(Forensic Transaction Retrieval)"]
    R4["4. Performance Evaluation<br/>(Departmental & Operational Benchmarks)"]
    R5["5. Statutory Evidence<br/>(Legal Audits & Tax Compliance)"]

    Records --> R1
    Records --> R2
    Records --> R3
    Records --> R4
    Records --> R5
```

1. **Establishes Accountability for Assets and Transactions**:
   - Custodians of company property (cash, physical inventory, capital machinery, corporate intellectual property) are held accountable through auditable, recorded balances. Any discrepancy between physical counts and ledger records immediately reveals leakage, theft, or accounting errors.
2. **Keeps Track of Routine Business Activities**:
   - Businesses process thousands of transactions daily. Without systematic records, managers cannot track bank account balances, amounts owed by credit customers (Accounts Receivable), or obligations due to trade suppliers (Accounts Payable).
3. **Obtains Detailed Information About a Particular Transaction**:
   - When a customer disputes a billed charge or a supplier alleges non-payment, accounting records enable rapid retrieval of the specific transaction date, invoice number, items purchased, freight terms, credit approval, and authorized signatory.
4. **Evaluates Efficiency and Performance Within Company**:
   - Records provide the empirical data necessary to assess departmental cost centers, product-line gross profit margins, return on invested capital, and managerial efficiency across operational divisions.
5. **Maintains Evidence of a Company's Business Activities**:
   - Formal accounting records serve as legally admissible historical evidence required for corporate tax filings (e.g., corporate income tax, sales tax, value-added tax), independent external audits, bank loan covenants, and regulatory compliance.

### 1.2.2 Computer Science Synthesis: Accounting Records as Immutable Audit Logs & Event Sourcing
In modern computer science and software architecture, the principles of accounting records directly inspire foundational system designs:

> [!tip] Extra Notes: Enterprise Event Sourcing & Distributed Ledgers
> - **The Journal as an Append-Only Event Log**: In event-sourced architectural patterns (such as those used in financial microservices, Kafka event streams, and blockchain distributed ledgers), state changes are never overwritten with destructive SQL `UPDATE` operations. Instead, each business transaction is recorded as an immutable, timestamped event in an append-only log—directly mirroring the **General Journal**.
> - **The Ledger as a Materialized View**: The **General Ledger** corresponds to a *materialized view* computed by replaying or reducing the journal events into running account balances.
> - **Double-Entry Validation as Invariant Verification**: Just as database transactions enforce ACID consistency and relational integrity constraints, double-entry equality ($\sum \text{Debits} = \sum \text{Credits}$) acts as a global system invariant that validates software execution correctness across multi-party settlements.

---

## 1.3 The General Ledger & Structure of Accounts

### 1.3.1 Definition and Hierarchy: Ledger Accounts vs. The General Ledger
To make transactional data usable, an enterprise must organize its economic history into categorized classifications known as accounts.

> [!info] Definition: Ledger Account ("An Account")
> A **Ledger Account** (or simply an **account**) is an individual accounting record used to accumulate, classify, and track the monetary increases and decreases resulting from business transactions for a specific financial statement item (e.g., Cash, Land, Notes Payable, Capital Stock, Sales Revenue, Rent Expense).

> [!info] Definition: General Ledger ("The Ledger")
> The **General Ledger** is the complete master repository containing the entire group of all individual ledger accounts maintained by an organization. It represents the central financial database of the business enterprise.

```mermaid
flowchart TD
    GL["General Ledger<br/>(Master Financial Database)"]

    subgraph AssetAccounts["Asset Accounts (100 Series)"]
        A1["Cash (101)"]
        A2["Accounts Receivable (105)"]
        A3["Tools & Equipment (120)"]
        A4["Land (130)"]
        A5["Building (140)"]
    end

    subgraph LiabilityAccounts["Liability Accounts (200 Series)"]
        L1["Accounts Payable (201)"]
        L2["Notes Payable (210)"]
    end

    subgraph EquityAccounts["Equity Accounts (300 Series)"]
        E1["Capital Stock (301)"]
        E2["Retained Earnings (310)"]
    end

    GL --> AssetAccounts
    GL --> LiabilityAccounts
    GL --> EquityAccounts
```

### 1.3.2 The Chart of Accounts
The **Chart of Accounts** is a structured, indexed directory listing every account title and unique account code utilized in the general ledger. Accounts are conventionally numbered according to their financial statement category:
- **100–199**: Asset Accounts (Current and Non-Current Assets).
- **200–299**: Liability Accounts (Current and Long-Term Obligations).
- **300–399**: Owner's Equity Accounts (Capital Stock, Additional Paid-in Capital, Retained Earnings).
- **400–499**: Operating Revenue Accounts.
- **500–599**: Operating and Administrative Expense Accounts.

---

## 1.4 The T-Account & Debit/Credit Conventions

### 1.4.1 Anatomy of a T-Account (Debit vs. Credit)
In pedagogical environments and preliminary accounting analysis, the **T-account** is the universal model used to visualize how transactions alter individual account balances.

The T-account derives its name from its physical resemblance to the letter **"T"**:
- The horizontal line sits beneath the **Account Title**.
- The vertical line divides the account into two distinct recording sides:
  - **Left Side**: Designated universally as the **Debit** side (abbreviated **Dr.**, from the Latin *debere*).
  - **Right Side**: Designated universally as the **Credit** side (abbreviated **Cr.**, from the Latin *credere*).

```
                      Title of Account
       -----------------------------------------------
          Left Side (Dr.)     |     Right Side (Cr.)
            DEBIT SIDE        |       CREDIT SIDE
                              |
       Increases or Decreases | Increases or Decreases
       (Depends on Category)  | (Depends on Category)
```

> [!warning] Critical Conceptual Rule: Debits and Credits Are Positional, Not Value Judgments
> In everyday conversational language, "credit" implies an addition (e.g., receiving a credit to your bank account) and "debit" implies a subtraction (e.g., using a debit card). 
> In formal accounting discipline, **Debit strictly means LEFT** and **Credit strictly means RIGHT**. 
> - A debit is simply an entry recorded on the left side of an account.
> - A credit is simply an entry recorded on the right side of an account.
> Whether a debit or a credit causes an account balance to *increase* or *decrease* depends strictly upon the fundamental classification of the account (Asset, Liability, Equity, Revenue, Expense).

### 1.4.2 Mathematical Calculation of Account Balances
An account balance represents the net difference between the total dollar amount recorded on the debit side and the total dollar amount recorded on the credit side:

$$\text{Net Balance} = \left| \sum \text{Debit Entries} - \sum \text{Credit Entries} \right|$$

- **Debit Balance**: Occurs when $\sum \text{Debits} > \sum \text{Credits}$. The net balance is placed on the debit (left) side.
- **Credit Balance**: Occurs when $\sum \text{Credits} > \sum \text{Debits}$. The net balance is placed on the credit (right) side.
- **Zero Balance**: Occurs when $\sum \text{Debits} = \sum \text{Credits}$. The account is considered in balance (closed).

### 1.4.3 Detailed Case Analysis: Cash Account Activity Walkthrough
To illustrate how entries accumulate, observe the following chronological record of cash receipts (debits) and cash disbursements (credits) for a business across the month of January:

```
                                      Cash
       -------------------------------------------------------------------
       Date     Explanation   Amount ($) | Date     Explanation   Amount ($)
       ----------------------------------+--------------------------------
       1/20     Receipt           80,000 | 1/21     Payment           52,000
       1/26     Receipt              600 | 1/22     Payment            6,000
       1/31     Receipt            2,200 | 1/27     Payment            6,800
                                         | 1/31     Payment              200
                                         | 1/31     Payment            1,200
       ----------------------------------+--------------------------------
       Total Debits:             $82,800 | Total Credits:        $66,200
       ===================================================================
       1/31 Net Debit Balance:   $16,600 |
```

#### Step-by-Step Balance Calculation:
1. **Sum of Debit Entries (Cash Inflows / Receipts)**:
   $$\sum \text{Debits} = \$80,000 + \$600 + \$2,200 = \$82,800$$
2. **Sum of Credit Entries (Cash Outflows / Payments)**:
   $$\sum \text{Credits} = \$52,000 + \$6,000 + \$6,800 + \$200 + \$1,200 = \$66,200$$
3. **Net Ending Account Balance as of January 31**:
   $$\text{Ending Cash Balance} = \$82,800 - \$66,200 = \$16,600 \quad (\text{Debit Balance})$$

Since Cash is an Asset account, its natural operational state is to maintain a **Debit Balance**, reflecting positive liquid reserves available to the enterprise.

---

## 1.5 Double-Entry Accounting & The Fundamental Accounting Equation

### 1.5.1 The Fundamental Accounting Equation
The entire architectural framework of double-entry bookkeeping rests upon the foundational mathematical identity known as the **Accounting Equation**:

$$\mathbf{Assets = Liabilities + Owner's\ Equity}$$

$$\mathbf{A = L + OE}$$

- **Assets ($A$)**: Economic resources possessed and controlled by the enterprise resulting from past events, from which future economic benefits are expected to flow to the business (e.g., Cash, Receivables, Inventory, Equipment, Buildings, Land).
- **Liabilities ($L$)**: Present legal and constructive obligations of the enterprise arising from past transactions, the settlement of which is expected to result in an outflow of economic resources (e.g., Accounts Payable, Notes Payable, Salaries Payable, Bonds Payable).
- **Owner's Equity ($OE$)**: The residual interest in the assets of the enterprise after deducting all of its liabilities ($\text{Equity} = \text{Assets} - \text{Liabilities}$). For a corporation, this consists primarily of **Capital Stock** (contributed capital from shareholders) and **Retained Earnings** (cumulative undistributed profits).

### 1.5.2 Debit and Credit Rules by Account Classification
Because Assets reside on the left side of the equation, while Liabilities and Owner's Equity reside on the right side, their recording mechanics reflect this mirrored relationship:

```
               THE FUNDAMENTAL ACCOUNTING EQUATION
               ===================================
                  ASSETS   =   LIABILITIES   +   EQUITIES
                 (Left Side)       (Right Side)     (Right Side)

                 Asset Accounts     Liability Accounts    Equity Accounts
                 --------------     ------------------    ---------------
                  Debit | Credit       Debit | Credit      Debit | Credit
                  ------|-------       ------|-------      ------|-------
                    +   |   -            -   |   +           -   |   +
```

| Account Classification | Normal Balance Side | To Increase (+) The Account | To Decrease (-) The Account | Mathematical Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **Assets ($A$)** | **Debit** (Left) | **Debit** | **Credit** | Placed on the left side of the accounting equation ($A = L + OE$). |
| **Liabilities ($L$)** | **Credit** (Right) | **Credit** | **Debit** | Placed on the right side of the accounting equation ($A = L + OE$). |
| **Owner's Equity ($OE$)** | **Credit** (Right) | **Credit** | **Debit** | Placed on the right side of the accounting equation ($A = L + OE$). |
| *Revenues* | **Credit** | **Credit** | **Debit** | Increases Net Income, which directly increases Owner's Equity. |
| *Expenses* | **Debit** | **Debit** | **Credit** | Decreases Net Income, which directly decreases Owner's Equity. |
| *Dividends / Drawings* | **Debit** | **Debit** | **Credit** | Represents direct distributions of equity to owners, reducing Equity. |

> [!info] The Concept of "Normal Balance"
> An account's **Normal Balance** is the side (Debit or Credit) where increases to that account are recorded. Under normal operating conditions, the accumulated increases will exceed cumulative decreases, causing the account's ending balance to reside on its normal balance side:
> - Asset accounts routinely display **Debit Balances**.
> - Liability accounts routinely display **Credit Balances**.
> - Owner's Equity accounts routinely display **Credit Balances**.

### 1.5.3 The Inviolable Principle of Debit-Credit Equality
The core thesis of double-entry accounting is that every single transaction affects at least two accounts, maintaining continuous algebraic balance across the entire system:

$$\sum \text{Debit Balances} = \sum \text{Credit Balances}$$

$$\Delta \text{Assets} = \Delta \text{Liabilities} + \Delta \text{Owner's Equity}$$

If a transaction increases an asset (debit), it must be offset by either:
1. A corresponding decrease in another asset (credit).
2. A corresponding increase in a liability (credit).
3. A corresponding increase in owner's equity (credit).

---

## 1.6 Step-by-Step Transaction Analysis: Overnight Auto Service Case Study

To observe the practical operation of double-entry rules, consider the selected startup transactions for **Overnight Auto Service** (a fleet maintenance and courier support enterprise) spanning January 20 through January 24.

### 1.6.1 Transaction 1 (Jan 20): Capital Stock Issuance for Cash
- **Transaction Event**: On January 20, Michael McBryan and his family invested $\$80,000$ in cash to capitalize Overnight Auto Service and received $8,000$ shares of capital stock with a par value of $\$10$ per share.
- **Economic Analysis**:
  - The business receives liquid capital: Asset account **Cash** increases by $\$80,000$.
  - The business incurs an ownership claim: Equity account **Capital Stock** increases by $\$80,000$.
- **Debit/Credit Decision**:
  - Increase an Asset $\implies$ **Debit Cash** for $\$80,000$.
  - Increase an Equity account $\implies$ **Credit Capital Stock** for $\$80,000$.
- **Equation Impact**:
  $$\begin{aligned}
  A &= L + OE \\
  +\$80,000\ (\text{Cash}) &= \$0 + \$80,000\ (\text{Capital Stock})
  \end{aligned}$$

```
                Cash                          Capital Stock
       ----------------------             ----------------------
        1/20  80,000 |                              |  1/20  80,000
```

### 1.6.2 Transaction 2 (Jan 21): Land Acquisition for Cash
- **Transaction Event**: On January 21, Overnight Auto Service purchased a parcel of commercial real estate (land) suitable for operating facilities for $\$52,000$ in cash.
- **Economic Analysis**:
  - The business acquires physical property: Asset account **Land** increases by $\$52,000$.
  - The business expends liquid funds: Asset account **Cash** decreases by $\$52,000$.
- **Debit/Credit Decision**:
  - Increase an Asset $\implies$ **Debit Land** for $\$52,000$.
  - Decrease an Asset $\implies$ **Credit Cash** for $\$52,000$.
- **Equation Impact**:
  $$\begin{aligned}
  A &= L + OE \\
  (+\$52,000\ [\text{Land}] - \$52,000\ [\text{Cash}]) &= \$0 + \$0 \\
  \Delta A = \$0 &= \Delta L = \$0 + \Delta OE = \$0
  \end{aligned}$$
  *(Total assets remain unchanged at $\$80,000$; asset composition shifts from liquid cash to fixed real estate).*

```
                Cash                              Land
       ----------------------             ----------------------
        1/20  80,000 | 1/21  52,000        1/21  52,000 |
```

### 1.6.3 Transaction 3 (Jan 22): Compound Acquisition of Building via Cash & Note Payable
- **Transaction Event**: On January 22, Overnight purchased an existing repair garage (building) for $\$36,000$. The company settled the transaction by paying $\$6,000$ in cash and issuing a formal written promissory note payable for the remaining $\$30,000$.
- **Economic Analysis**:
  - The business acquires facility infrastructure: Asset account **Building** increases by $\$36,000$.
  - The business expends cash: Asset account **Cash** decreases by $\$6,000$.
  - The business incurs a debt obligation: Liability account **Notes Payable** increases by $\$30,000$.
- **Debit/Credit Decision**:
  - Increase an Asset $\implies$ **Debit Building** for $\$36,000$.
  - Decrease an Asset $\implies$ **Credit Cash** for $\$6,000$.
  - Increase a Liability $\implies$ **Credit Notes Payable** for $\$30,000$.
- **Equation Impact**:
  $$\begin{aligned}
  A &= L + OE \\
  (+\$36,000\ [\text{Building}] - \$6,000\ [\text{Cash}]) &= +\$30,000\ (\text{Notes Payable}) + \$0 \\
  +\$30,000 &= +\$30,000
  \end{aligned}$$

```
              Building                            Notes Payable
       ----------------------                 ----------------------
        1/22  36,000 |                                  |  1/22  30,000
```
```
                Cash
       ----------------------
        1/20  80,000 | 1/21  52,000
                     | 1/22   6,000
```

> [!tip] Extra Notes: Compound Journal Entries
> A journal entry that involves more than one debit and/or more than one credit is termed a **Compound Journal Entry**. Regardless of the number of accounts impacted (e.g., 1 debit and 2 credits, or 3 debits and 4 credits), the fundamental requirement remains absolute:
> $$\sum \text{Debits} \equiv \sum \text{Credits}$$
> Here: $\text{Debit (Building)} = \$36,000 \equiv \text{Credit (Cash)} \ [\$6,000] + \text{Credit (Notes Payable)} \ [\$30,000] = \$36,000$.

### 1.6.4 Transaction 4 (Jan 23): Purchase of Equipment on Account (Trade Credit)
- **Transaction Event**: On January 23, Overnight Auto Service purchased shop tools and diagnostic machinery for $\$13,800$ on account (trade credit from vendor, payable within 30 to 60 days).
- **Economic Analysis**:
  - The business acquires shop equipment: Asset account **Tools & Equipment** increases by $\$13,800$.
  - The business incurs an informal trade liability: Liability account **Accounts Payable** increases by $\$13,800$.
- **Debit/Credit Decision**:
  - Increase an Asset $\implies$ **Debit Tools & Equipment** for $\$13,800$.
  - Increase a Liability $\implies$ **Credit Accounts Payable** for $\$13,800$.
- **Equation Impact**:
  $$\begin{aligned}
  A &= L + OE \\
  +\$13,800\ (\text{Tools \& Equip}) &= +\$13,800\ (\text{Accounts Payable}) + \$0 \\
  +\$13,800 &= +\$13,800
  \end{aligned}$$

```
         Tools & Equipment                      Accounts Payable
       ----------------------                 ----------------------
        1/23  13,800 |                                  |  1/23  13,800
```

> [!info] Distinction: Accounts Payable vs. Notes Payable
> - **Accounts Payable**: An unwritten, short-term debt obligation arising from trade purchases made on open credit terms (e.g., Net 30), typically non-interest bearing if paid within terms.
> - **Notes Payable**: A formal, legally binding written promissory agreement pledging to repay a principal sum at a defined future maturity date, almost universally carrying an explicit interest charge.

### 1.6.5 Transaction 5 (Jan 24): Sale of Equipment at Acquisition Cost on Account
- **Transaction Event**: On January 24, Overnight discovered that surplus equipment had been ordered. The firm sold a portion of the tools and equipment to Ace Towing for $\$1,800$ on credit. The selling price exactly equaled Overnight's acquisition cost. Ace Towing agreed to pay the $\$1,800$ balance in the future.
- **Economic Analysis**:
  - The business obtains a legal claim against a debtor: Asset account **Accounts Receivable** increases by $\$1,800$.
  - The business disposes of physical machinery: Asset account **Tools & Equipment** decreases by $\$1,800$.
  - Because selling price equals cost ($\$1,800 = \$1,800$), no gain or loss is incurred, and Owner's Equity is unaffected.
- **Debit/Credit Decision**:
  - Increase an Asset $\implies$ **Debit Accounts Receivable** for $\$1,800$.
  - Decrease an Asset $\implies$ **Credit Tools & Equipment** for $\$1,800$.
- **Equation Impact**:
  $$\begin{aligned}
  A &= L + OE \\
  (+\$1,800\ [\text{Accounts Rec}] - \$1,800\ [\text{Tools \& Equip}]) &= \$0 + \$0 \\
  \Delta A = \$0 &= \Delta L = \$0 + \Delta OE = \$0
  \end{aligned}$$

```
         Tools & Equipment                      Accounts Receivable
       ----------------------                 ----------------------
        1/23  13,800 | 1/24   1,800            1/24   1,800 |
```

### 1.6.6 Comprehensive Summary Table of Initial Transactions & Equation Equality

| Date | Transaction Description | Debit Account & Amount | Credit Account & Amount | Balance Sheet Equation Impact ($A = L + OE$) |
| :--- | :--- | :--- | :--- | :--- |
| **Jan 20** | Initial owner equity investment | Cash: $\$80,000$ (Dr) | Capital Stock: $\$80,000$ (Cr) | $+80,000 = 0 + 80,000$ |
| **Jan 21** | Purchase land for cash | Land: $\$52,000$ (Dr) | Cash: $\$52,000$ (Cr) | $(+52,000 - 52,000) = 0 + 0 \implies 0 = 0$ |
| **Jan 22** | Purchase garage building | Building: $\$36,000$ (Dr) | Cash: $\$6,000$ (Cr)<br/>Notes Payable: $\$30,000$ (Cr) | $(+36,000 - 6,000) = +30,000 + 0 \implies 30,000 = 30,000$ |
| **Jan 23** | Purchase tools on credit | Tools & Equip: $\$13,800$ (Dr) | Accounts Payable: $\$13,800$ (Cr) | $+13,800 = +13,800 + 0 \implies 13,800 = 13,800$ |
| **Jan 24** | Sell surplus tools at cost | Accounts Rec: $\$1,800$ (Dr) | Tools & Equip: $\$1,800$ (Cr) | $(+1,800 - 1,800) = 0 + 0 \implies 0 = 0$ |

#### Total Balances After Transaction 5:
- **Assets ($A$)**:
  - Cash: $\$80,000 - \$52,000 - \$6,000 = \$22,000$
  - Accounts Receivable: $\$1,800$
  - Tools & Equipment: $\$13,800 - \$1,800 = \$12,000$
  - Land: $\$52,000$
  - Building: $\$36,000$
  - **Total Assets** $= \$22,000 + \$1,800 + \$12,000 + \$52,000 + \$36,000 = \mathbf{\$123,800}$
- **Liabilities ($L$)**:
  - Notes Payable: $\$30,000$
  - Accounts Payable: $\$13,800$
  - **Total Liabilities** $= \$30,000 + \$13,800 = \mathbf{\$43,800}$
- **Owner's Equity ($OE$)**:
  - Capital Stock: $\mathbf{\$80,000}$
- **Equation Verification**:
  $$\begin{aligned}
  \text{Assets} &= \text{Liabilities} + \text{Owner's Equity} \\
  \$123,800 &= \$43,800 + \$80,000 \\
  \mathbf{\$123,800} &\equiv \mathbf{\$123,800} \quad \checkmark
  \end{aligned}$$

---

## 1.7 The General Journal: Chronological Source of Original Entry

### 1.7.1 Role and Structure of the General Journal
In an operating accounting system, transactions are **never entered directly into ledger accounts**. Recording transactions directly into accounts would invite catastrophic recordkeeping failure:
1. If an error occurs, tracking which debit matches which credit across dozens of separate ledger sheets is nearly impossible.
2. Direct ledger entry fails to capture the comprehensive context, business rationale, or authorized signatures behind the economic event.

> [!info] Definition: General Journal ("Book of Original Entry")
> The **General Journal** is the chronological (day-by-day) accounting record in which business transactions are initially documented in full, displaying the date, the specific accounts to be debited and credited, the monetary amounts, and an explanatory narrative for each transaction.

### 1.7.2 General Journal Formatting Standards
Standard accounting protocol dictates strict visual and syntactical formatting for journal entries:
1. **Date Column**: The fiscal year, month, and day are recorded.
2. **Account Titles Column**:
   - The account(s) to be **debited** are listed first, flushed against the left border of the column.
   - The account(s) to be **credited** are listed below the debits and **indented** approximately one-half inch to the right.
3. **Debit & Credit Monetary Columns**:
   - Debit amounts are placed in the left-hand numeric column.
   - Credit amounts are placed in the right-hand numeric column.
4. **Explanation Narrative**:
   - Immediately following the credited account(s), a brief narrative describing the business event and referencing source document numbers (e.g., check numbers, invoice IDs) is provided.

### 1.7.3 Journal Entries for Overnight Auto Service

#### General Journal Page 1:
```
                                   GENERAL JOURNAL                              Page: 1
========================================================================================
Date        Account Titles and Explanation                LP*      Debit ($)  Credit ($)
----------------------------------------------------------------------------------------
2015
Jan   20    Cash .......................................  101        80,000
               Capital Stock ...........................  301                     80,000
            (Owners invest cash in the business in exchange
             for 8,000 shares of capital stock at $10 par.)

      21    Land .......................................  130        52,000
               Cash ....................................  101                     52,000
            (Purchased land for operating facility for cash.)

      22    Building ...................................  140        36,000
               Cash ....................................  101                      6,000
               Notes Payable ...........................  210                     30,000
            (Purchased repair garage, paying $6,000 cash
             and issuing a 90-day promissory note.)

      23    Tools & Equipment ..........................  120        13,800
               Accounts Payable ........................  201                     13,800
            (Purchased shop equipment on 30-day account.)

      24    Accounts Receivable ........................  105         1,800
               Tools & Equipment .......................  120                      1,800
            (Sold surplus equipment at cost on credit to Ace Towing.)
========================================================================================
* Note: LP denotes the Ledger Posting Reference column, populated during Step 2.
```

---

## 1.8 Posting to Ledger Accounts & Ledger Formats

### 1.8.1 The Posting Process: Transferring Data from Journal to Ledger
While the journal maintains chronological order, it does not reveal the accumulated balance of any individual account. To ascertain how much cash remains or how much is owed to suppliers, entries must be transferred to the general ledger.

> [!info] Definition: Posting
> **Posting** is the administrative procedure of transferring debit and credit monetary figures and references from the chronological general journal into the individual accounts in the general ledger.

```mermaid
flowchart TD
    subgraph PostingStep1["Step 1: In General Journal"]
        J["Journal Entry Recorded<br/>Jan 20: Cash Dr $80,000 | Capital Stock Cr $80,000"]
    end

    subgraph PostingStep2["Step 2: Locate Ledger Accounts"]
        AC1["Locate Cash Account (101)"]
        AC2["Locate Capital Stock Account (301)"]
    end

    subgraph PostingStep3["Step 3: Transfer Figures & Update Balances"]
        P1["Post $80,000 to Debit Column of Cash<br/>Calculate New Running Balance = $80,000 Dr"]
        P2["Post $80,000 to Credit Column of Capital Stock<br/>Calculate New Running Balance = $80,000 Cr"]
    end

    subgraph PostingStep4["Step 4: Cross-Reference (Audit Trail)"]
        XR["Record Journal Page 'J-1' in Ledger<br/>Record Account Numbers '101' & '301' in Journal LP Column"]
    end

    J --> AC1 & AC2
    AC1 --> P1
    AC2 --> P2
    P1 & P2 --> XR
```

#### Step-by-Step Posting Walkthrough:
1. Locate the first account named in the journal entry (**Cash**, Account No. 101).
2. Enter the date (**2015 Jan 20**) in the date column of the Cash account.
3. Enter the journal reference (**J-1**) in the posting reference column of the ledger.
4. Record the debit amount (**\$80,000**) in the debit column of the Cash ledger account.
5. Compute and update the Cash account's running balance (**\$80,000** Debit).
6. Return to the General Journal and enter the Cash account number (**101**) into the posting reference (LP) column of the journal. *(This proves the item has been posted and provides a direct cross-reference).*
7. Repeat the exact sequence for the credited account (**Capital Stock**, Account No. 301).

### 1.8.2 The Running Balance (Three/Four-Column) Ledger Format
In formal bookkeeping and enterprise enterprise resource planning (ERP) platforms (such as SAP, Oracle ERP, NetSuite), accounts are not drawn as informal T-shapes. Instead, they utilize the **Running Balance Format** (also known as the four-column ledger).

The running balance format features dedicated columns for:
- `Date`: When the entry was posted.
- `Explanation / Item`: Optional memo or description.
- `Ref (LP)`: The journal page origin (e.g., `J-1`).
- `Debit`: Dollar additions to debits.
- `Credit`: Dollar additions to credits.
- `Balance`: The continuously updated net balance of the account after each posting.

#### General Ledger Accounts After Posting January 20 and January 21:

##### Account: Cash (Account No. 101)
```
                                     GENERAL LEDGER
Account: Cash                                                                 Account No: 101
=============================================================================================
Date          Explanation / Item           Ref        Debit ($)    Credit ($)     Balance ($)
---------------------------------------------------------------------------------------------
2015
Jan   20      Initial Investment           J-1          80,000                         80,000
      21      Land Purchase                J-1                        52,000           28,000
=============================================================================================
```

##### Account: Capital Stock (Account No. 301)
```
Account: Capital Stock                                                        Account No: 301
=============================================================================================
Date          Explanation / Item           Ref        Debit ($)    Credit ($)     Balance ($)
---------------------------------------------------------------------------------------------
2015
Jan   20      Initial Investment           J-1                        80,000           80,000
=============================================================================================
```

##### Account: Land (Account No. 130)
```
Account: Land                                                                 Account No: 130
=============================================================================================
Date          Explanation / Item           Ref        Debit ($)    Credit ($)     Balance ($)
---------------------------------------------------------------------------------------------
2015
Jan   21      Land Purchase                J-1          52,000                         52,000
=============================================================================================
```

#### Observation of Running Balance Mechanics:
- On Jan 20, the Cash account is debited by $\$80,000$. The running balance becomes **$\$80,000$ (Dr)**.
- On Jan 21, the Cash account is credited by $\$52,000$. Because Cash is an asset (normal debit balance), a credit reduces the balance:
  $$\text{Running Balance} = \$80,000 - \$52,000 = \mathbf{\$28,000}\ (\text{Dr})$$
- The running balance provides instant, real-time insight into the account's current position without requiring manual summation of prior columns.

### 1.8.3 Comparative Analysis: T-Accounts vs. Running Balance Ledger Formats

| Feature / Dimension | Traditional T-Account Model | Professional Running Balance Format |
| :--- | :--- | :--- |
| **Primary Visual Layout** | Divided into physical Left (Debit) and Right (Credit) columns resembling a "T". | Tabular rows displaying sequential transactions with side-by-side Debit, Credit, and Balance columns. |
| **Balance Calculation** | Balances are computed periodically (e.g., end-of-month) by summing both sides and calculating the net difference. | Balance is updated continuously (**running balance**) immediately following every individual transaction posting. |
| **Audit Trail & Metadata** | Minimal metadata; generally lists only date and dollar amount; lacks detailed source references. | Explicit audit columns including Journal Reference (`Ref`), transaction explanation, and posting marks. |
| **Primary Use Environment** | Academic analysis, chalkboard lecture walkthroughs, fast diagnostic scratchpads. | Real-world general ledgers, corporate ERP systems, statutory audit schedules, and automated accounting software. |

```mermaid
flowchart LR
    subgraph TAccountVisual["T-Account: Scratchpad Abstraction"]
        direction TB
        TA_Title["Account Title"]
        TA_Left["Left: Dr<br/>(Periodic Sum)"]
        TA_Right["Right: Cr<br/>(Periodic Sum)"]
        TA_Title --- TA_Left & TA_Right
    end

    subgraph RunningBalanceVisual["Running Balance: Production Standard"]
        direction TB
        RB_Row1["Date | Ref | Debit | Credit | Running Balance"]
        RB_Row2["Jan 20 | J-1 | 80,000 | -----  | 80,000"]
        RB_Row3["Jan 21 | J-1 | -----  | 52,000 | 28,000"]
        RB_Row1 --> RB_Row2 --> RB_Row3
    end

    TAccountVisual -.->|"Real-world Implementation"| RunningBalanceVisual
```

---

## 1.9 Chapter Summary & Conceptual Blueprint

### 1.9.1 Core Takeaways
1. **The Accounting Cycle**: An 8-step procedural cycle recurring across fiscal periods to translate raw business transactions into standardized financial statements.
2. **Double-Entry Equilibrium**: Every transaction is recorded with equal dollar values of debits and credits, preserving the core identity $\mathbf{Assets = Liabilities + Owner's\ Equity}$.
3. **Debit vs. Credit Mechanics**:
   - Assets, Expenses, and Dividends increase with **Debits**.
   - Liabilities, Owner's Equity, and Revenues increase with **Credits**.
4. **The Journal vs. The Ledger**:
   - The **Journal** records transactions *chronologically* (book of original entry).
   - The **Ledger** classifies transactions *by account* (book of final entry).
5. **Posting & Running Balances**: Posting transfers journalized entries into ledger accounts, where modern running balance tables maintain continuous, real-time balances.


---

# Chapter 2: The Income Statement, GAAP Principles, and Profitability Analysis

## 2.1 The Nature, Purpose, and Mandate of Financial Reporting

### 2.1.1 The Four Mandatory Financial Statements
Under the statutory authority of regulatory accounting bodies—including the **Financial Accounting Standards Board (FASB)** under U.S. GAAP, the **International Accounting Standards Board (IASB)** under IFRS, and corporate securities commissions (such as the U.S. SEC)—every public enterprise is legally mandated to prepare and publish four fundamental financial statements at predictable intervals (quarterly via Form 10-Q and annually via Form 10-K):

```mermaid
flowchart TD
    subgraph RegulatoryMandate["Statutory Financial Reporting Framework"]
        direction TB
        F1["1. Income Statement<br/>(Profitability over a designated period)"]
        F2["2. Balance Sheet / Statement of Financial Position<br/>(Cumulative financial position at a specific date)"]
        F3["3. Statement of Cash Flows<br/>(Cash receipts & disbursements by activity)"]
        F4["4. Statement of Shareholders' Equity<br/>(Changes in common stock, paid-in capital, & retained earnings)"]

        F1 & F2 & F3 & F4
    end
```

1. **The Income Statement (Profit and Loss Statement)**: Measures enterprise operational performance and profits generated over an operating duration (a fiscal quarter or year).
2. **The Balance Sheet (Statement of Financial Position)**: Provides an instantaneous snapshot of resources owned (Assets), debts owed (Liabilities), and residual owner claims (Stockholders' Equity) as of a specific calendar date.
3. **The Statement of Cash Flows**: Tracks the gross and net movements of liquid cash across operating, investing, and financing spheres over the accounting period.
4. **The Statement of (Changes in) Shareholders' Equity**: Reconciles the beginning and ending equity balances, detailing changes in common stock par value, additional paid-in capital, dividend payouts, and net income reinvestment into retained earnings.

### 2.1.2 Defining the Income Statement
The **Income Statement** (historically termed the **Statement of Profit and Loss** or **P&L**) measures the economic value created by an enterprise over a specified interval.

$$\mathbf{Revenues\ (or\ Sales) - Expenses = Profits\ (or\ Net\ Income)}$$

- **Revenues (Sales)**: Gross inflows of economic value resulting from the delivery of goods or rendering of services within the company's primary business activities.
- **Expenses**: Outflows, asset devaluations, or liabilities incurred in generating those revenues.
- **Net Income (Profit or Earnings)**: The residual accounting profit available to equity owners after satisfying all manufacturing, administrative, financing, and tax obligations.

---

## 2.2 Core GAAP Principles Governing Income Measurement

Financial accounting does not record economic activity based simply on physical cash exchange. Instead, it adheres strictly to the **accrual basis of accounting**, anchored by two foundational tenets:

```mermaid
flowchart LR
    subgraph GAAPCore["Two Pillars of Accrual Accounting"]
        direction TB
        P1["The Revenue Recognition Principle<br/><b>WHEN EARNED</b><br/>Record revenue when goods/services are delivered,<br/>regardless of when cash is received."]
        P2["The Matching Principle<br/><b>CAUSE & EFFECT</b><br/>Record expenses in the exact period<br/>whose revenues they helped create."]
    end
```

### 2.2.1 The Revenue Recognition Principle
Under U.S. GAAP (ASC 606) and IFRS 15, revenue is recognized when it is **earned and realizable**, which occurs when performance obligations are satisfied by transferring promised goods or services to the customer:
- **Cash Received Prior to Delivery**: If an enterprise receives cash upfront before fulfilling services (e.g., software license subscriptions, airline tickets), it records a liability titled **Unearned Revenue** (Deferred Revenue), *not* revenue. Revenue is recognized only as services are delivered.
- **Delivery Prior to Cash Receipt**: When goods are delivered on credit, revenue is immediately recognized on the Income Statement, and an asset (**Accounts Receivable**) is established on the Balance Sheet.

### 2.2.2 The Matching Principle (Expense Recognition)
The **Matching Principle** mandates that expenses must be matched directly against the revenues they helped generate within the same accounting period:
- **Direct Costs**: The cost of inventory sold (**Cost of Goods Sold**) is held on the Balance Sheet as an asset until the exact period the inventory is delivered to a customer, at which point it is recognized as an expense.
- **Capital Asset Allocation (Depreciation)**: Long-lived productive assets (factory machinery, server farms, corporate headquarters) provide utility across many years. Rather than expensing the entire asset purchase price in Year 1, historical cost is allocated periodically across its useful lifespan via **Depreciation Expense**.

### 2.2.3 GAAP Flexibility and Earnings Management
While U.S. GAAP provides standardized rules, managerial accounting estimates are required in several areas (e.g., allowance for doubtful accounts, asset useful lives, salvage values, inventory cost-flow assumptions like FIFO vs. Average Cost).

> [!important] The Agency Problem & Earnings Management
> - **Incentives to Tamper**: Corporate executive compensation is heavily tied to financial performance metrics (stock price, earnings targets, EPS thresholds). Furthermore, equity markets penalize companies that miss consensus analyst expectations. Consequently, managers face incentives to engage in **Earnings Management**—manipulating accounting accruals to artificially smooth or inflate reported earnings.
> - **Governance & Auditing**: To protect shareholders and debt holders, statutory law mandates that independent Certified Public Accounting (CPA) auditing firms conduct rigorous external audits, verifying that financial statements present a true, fair, and materially accurate representation of enterprise condition.

---

## 2.3 The Multi-Step Income Statement Architecture

Enterprise income statements follow a **multi-step format** that segregates gross operational manufacturing profit, administrative overhead, financing costs, and statutory taxes.

```mermaid
flowchart TD
    Rev["Gross Sales / Revenues"] --> COGS["Less: Cost of Goods Sold (COGS)"]
    COGS --> GP["Equals: GROSS PROFIT"]

    GP --> Opex["Less: Operating Expenses<br/>- Selling Expenses<br/>- General & Administrative (G&A)<br/>- Depreciation & Amortization"]
    Opex --> EBIT["Equals: NET OPERATING INCOME (EBIT)"]

    EBIT --> Int["Less: Interest Expense<br/>(Financing Cost of Debt)"]
    Int --> EBT["Equals: EARNINGS BEFORE TAXES (EBT)"]

    EBT --> Tax["Less: Income Taxes<br/>(Corporate Tax Obligation)"]
    Tax --> NI["Equals: NET INCOME"]

    NI --> Div["Cash Dividends Paid to Stockholders"]
    NI --> RE["Retained Earnings Reinvestment in the Enterprise"]
```

### 2.3.1 Step-by-Step Component Breakdown
1. **Revenues (Gross Sales)**: Total billings to clients for merchandise delivered or services rendered during the fiscal period.
2. **Cost of Goods Sold (COGS)**: Direct costs attributable to the production or acquisition of goods sold (direct raw materials, direct factory labor, allocated production overhead).
3. **Gross Profit**: The initial markup cushion:
   $$\text{Gross Profit} = \text{Sales} - \text{COGS}$$
4. **Operating Expenses (OPEX)**: Operating overhead necessary to maintain sales, administration, and organizational infrastructure:
   - **Selling Expenses**: Advertising, marketing campaigns, sales commissions, distribution freight.
   - **General & Administrative (G&A) Expenses**: Executive executive salaries, headquarters office rent, legal, accounting, HR costs.
   - **Depreciation & Amortization**: Non-cash allocation of capital expenditure assets over their useful economic lifespans.
5. **Net Operating Income (EBIT)**: Earnings Before Interest and Taxes; isolates operational efficiency before financing capital structure choices.
   $$\text{EBIT} = \text{Gross Profit} - \text{Total Operating Expenses}$$
6. **Interest Expense**: Contractual cost of debt capital; depends on debt leverage, loan covenants, and interest rates.
7. **Earnings Before Taxes (EBT / Taxable Income)**:
   $$\text{EBT} = \text{EBIT} - \text{Interest Expense}$$
8. **Income Taxes**: Statutory corporate income taxes assessed on EBT.
9. **Net Income**: The bottom-line profit belonging to common equity shareholders.
   $$\text{Net Income} = \text{EBT} - \text{Income Taxes}$$

---

### 2.3.2 Institutional Case Study: H.J. Boswell, Inc. Income Statement
The following multi-step income statement represents the annual operating performance of **H.J. Boswell, Inc.** for the year ended December 31, 2023:

#### Table 2.1: H.J. Boswell, Inc. Income Statement (USD millions, except per share data)
| Line Item | Component Detail (USD M) | Statement Total (USD M) | Economic & Operational Interpretation |
| :--- | :---: | :---: | :--- |
| **Sales** | | **\$2,700.00** | Gross operating revenues earned from commercial delivery. |
| **Cost of goods sold (COGS)** | | **(2,025.00)** | Direct manufacturing / product acquisition costs. |
| **Gross profit** | | **\$675.00** | Initial production profit margin available for overhead. |
| *Operating expenses:* | | | Overhead incurred to sustain corporate operations. |
| - Selling expense | $(90.00)$ | | Sales personnel compensation, advertising, delivery logistics. |
| - General and administrative expense | $(67.50)$ | | Executive, legal, compliance, and corporate HQ upkeep. |
| - Depreciation and amortization expense | $(135.00)$ | | Non-cash allocation of fixed plant and equipment wear. |
| **Total operating expenses** | | **(292.50)** | Combined commercial operational overhead. |
| **Net operating income (EBIT)** | | **\$382.50** | **Operating earnings** earned strictly from core activities. |
| **Interest expense** | | **(67.50)** | Direct financing cost paid to bank lenders and bondholders. |
| **Earnings before taxes (EBT)** | | **\$315.00** | Taxable corporate income base. |
| **Income taxes** | | **(66.15)** | Corporate income taxes (Effective statutory tax rate: $21\%$). |
| **Net income** | | **\$248.85** | **Net bottom-line earnings** attributable to equity owners. |

#### Supplementary Per-Share & Dividend Distribution Data:
- **Dividends paid to stockholders during the year**: $\$45.00\text{ million}$
- **Number of common shares outstanding**: $90.00\text{ million shares}$
- **Earnings Per Share (EPS)**:
  $$\text{EPS} = \frac{\text{Net Income}}{\text{Common Shares Outstanding}} = \frac{\$248.85\text{M}}{90.00\text{M}} = \mathbf{\$2.765 \approx \$2.77\ \text{per share}}$$
  *(Note: Text slide 12 illustrates an alternate textbook calculation showing $\$2.28$; the exact audited figure from Table 3.1 is $\$2.765 \approx \$2.77$ per share).*
- **Dividends Per Share (DPS)**:
  $$\text{DPS} = \frac{\text{Dividends Paid}}{\text{Common Shares Outstanding}} = \frac{\$45.00\text{M}}{90.00\text{M}} = \mathbf{\$0.50\ \text{per share}}$$

---

### 2.3.3 Connecting the Income Statement to the Balance Sheet
A firm's Net Income is distributed across two primary pathways:
1. **Direct Cash Distribution**: Paid to equity holders as cash dividends.
2. **Reinvestment into Retained Earnings**: Kept in the business to fund capital investments, debt retirement, or working capital expansion.

$$\mathbf{Net\ Income = Dividends\ Paid + Addition\ to\ Retained\ Earnings}$$

For H.J. Boswell, Inc. in 2023:
$$\text{Addition to Retained Earnings} = \$248.85\text{M} - \$45.00\text{M} = \mathbf{\$203.85\ \text{million}}$$

This $\$203.85\text{ million}$ flows directly into the **Stockholders' Equity** section of the Balance Sheet, increasing accumulated Retained Earnings from $\$382.50\text{ million}$ to $\$542.25\text{ million}$ (as verified in Section 3.5).

```mermaid
flowchart LR
    NI["Net Income<br/>$248.85M"]
    Div["Cash Dividends<br/>$45.00M (DPS: $0.50)"]
    RE["Retained Earnings Reinvested<br/>$203.85M"]
    BS["Balance Sheet Equity<br/>Ending RE = $542.25M"]

    NI --> Div
    NI --> RE
    RE --> BS
```

---

## 2.4 Profitability Margin Dissection & Diagnostic Ratios

Financial analysts evaluate income statements by normalizing absolute dollar profits into percentage margins relative to revenues. This permits cross-sectional comparison across firms of different scales.

| Profitability Metric | Mathematical Formula | H.J. Boswell Inc. Computation | Strategic & Diagnostic Interpretation |
| :--- | :---: | :---: | :--- |
| **Gross Profit Margin (GPM)** | $\frac{\text{Gross Profit}}{\text{Sales}}$ | $\frac{\$675.00\text{M}}{\$2,700.00\text{M}} = \mathbf{25.0\%}$ | Measures production pricing efficiency. Represents the percentage of each sales dollar remaining after paying manufacturing/acquisition costs. |
| **Markup Percentage** | $\frac{\text{Gross Profit}}{\text{COGS}}$ | $\frac{\$675.00\text{M}}{\$2,025.00\text{M}} = \mathbf{33.33\%}$ | Indicates the percentage markup added on top of cost of goods sold to establish sales price. |
| **Operating Profit Margin (OPM)** | $\frac{\text{Net Operating Income (EBIT)}}{\text{Sales}}$ | $\frac{\$382.50\text{M}}{\$2,700.00\text{M}} = \mathbf{14.17\% \approx 14.2\%}$ | Evaluates pure operational profitability, abstracting away financial leverage (interest debt) and tax jurisdictions. |
| **Net Profit Margin (NPM)** | $\frac{\text{Net Income}}{\text{Sales}}$ | $\frac{\$248.85\text{M}}{\$2,700.00\text{M}} = \mathbf{9.22\% \approx 9.2\%}$ | Bottom-line efficiency: the net cents generated for equity shareholders per dollar of gross sales after all operating, debt, and tax expenses. |

```mermaid
flowchart TD
    Sales["Gross Sales: $2,700.00M (100%)"]
    GP["Gross Profit: $675.00M (25.0% GPM)"]
    EBIT["Net Operating Income: $382.50M (14.2% OPM)"]
    NI["Net Income: $248.85M (9.2% NPM)"]

    Sales -->|"Absorbs COGS: $2,025.00M (75.0%)"| GP
    GP -->|"Absorbs OPEX: $292.50M (10.8%)"| EBIT
    EBIT -->|"Absorbs Interest ($67.50M) & Taxes ($66.15M)"| NI
```

---

## 2.5 Practical Application: Checkpoint 3.1 Step-by-Step Income Statement Reconstruction

### Problem Specification:
An enterprise wishes to reconstruct its annual income statement under an operational efficiency initiative where it achieves a **$10\%$ reduction in its Cost of Goods Sold (COGS)**. 
- Original Revenues: $\$15,898,000$
- Original COGS: $\$10,033,000 \implies$ Revised COGS after $10\%$ reduction: $\$9,029,700$
- Operating Expenses: $\$5,055,000$
- Interest Expense: $\$162,000$
- Corporate Statutory Tax Rate: $21\%$
- Number of Common Shares Outstanding: $376,000\text{ shares}$

#### 2.5.1.1 Structural Income Statement Template:
$$\text{Revenues} - \text{COGS} = \text{Gross Profit}$$
$$\text{Gross Profit} - \text{Operating Expenses} = \text{Net Operating Income (EBIT)}$$
$$\text{EBIT} - \text{Interest Expense} = \text{Earnings Before Taxes (EBT)}$$
$$\text{EBT} - \text{Taxes (21\%)} = \text{Net Income}$$

#### 2.5.1.2 & 3: Numerical Execution:
| Line Item | Calculation | Balance (USD) |
| :--- | :--- | :---: |
| **Revenues** | Stated gross sales | **\$15,898,000** |
| **Less: Cost of goods sold** | $\$10,033,000 \times (1 - 0.10)$ | **(9,029,700)** |
| **Equals: Gross Profit** | $\$15,898,000 - \$9,029,700$ | **\$6,868,300** |
| **Less: Operating and other expenses** | Stated corporate overhead | **(5,055,000)** |
| **Equals: Net Operating Income (EBIT)**| $\$6,868,300 - \$5,055,000$ | **\$1,813,300** |
| **Less: Interest expense** | Financing debt obligation | **(162,000)** |
| **Equals: Earnings Before Taxes (EBT)**| $\$1,813,300 - \$162,000$ | **\$1,651,300** |
| **Less: Income taxes (21%)** | $\$1,651,300 \times 0.21$ | **(346,773)** |
| **Equals: NET INCOME** | $\$1,651,300 - \$346,773$ | **\$1,304,527** |

#### Per-Share Computation:
$$\text{Revised EPS} = \frac{\text{Net Income}}{\text{Common Shares}} = \frac{\$1,304,527}{376,000\ \text{shares}} = \mathbf{\$3.469 \approx \$3.47\ \text{per share}}$$

#### 2.5.1.3 Analytical Takeaway:
Through supply-chain optimization and a $10\%$ reduction in production costs, net income surged to $\$1,304,527$, allowing common shareholders to generate an EPS of **$\$3.47$** compared to the prior benchmark baseline of **$\$1.96$**, demonstrating the high operating leverage inherent in corporate cost structures.


---

# Chapter 3: The Balance Sheet, Asset Valuation, and Corporate Liquidity

## 3.1 Overview and the Fundamental Balance Sheet Identity

### 3.1.1 The Balance Sheet as a Temporal Snapshot
Unlike the Income Statement, which captures transactions across an operational interval, the **Balance Sheet** (or **Statement of Financial Position**) provides a financial snapshot of the firm's assets, liabilities, and owners' equity as of a **single, specific point in time** (e.g., midnight on December 31).

```mermaid
flowchart LR
    subgraph BalanceSheetIdentity["The Fundamental Balance Sheet Equation"]
        direction LR
        A["<b>TOTAL ASSETS</b><br/>(Economic Resources Owned)"] --- Eq["<b>=</b>"] --- L["<b>TOTAL LIABILITIES</b><br/>(Creditor Debts Owed)"] --- Plus["<b>+</b>"] --- E["<b>STOCKHOLDERS' EQUITY</b><br/>(Residual Owner Claims)"]
    end
```

### 3.1.2 Definitions of Fundamental Components
1. **Assets**: Future economic resources owned or legally controlled by the enterprise, resulting from past transactions, expected to generate future cash inflows or utility.
2. **Liabilities**: Present legal and contractual obligations of the enterprise arising from past economic events, the settlement of which requires an outflow of resources embodying economic benefits (negative future cash flows).
3. **Stockholders' Equity (Owners' Equity / Net Assets)**: The residual interest in the assets of the entity remaining after deducting all of its liabilities:
   $$\mathbf{Stockholders'\ Equity = Total\ Assets - Total\ Liabilities}$$

---

## 3.2 Asset Classification, Historical Costs, and Valuation Dynamics

On the left-hand side of the balance sheet, assets are categorized into two primary tiers based on operational liquidity and economic lifespan:

```mermaid
flowchart TD
    Assets["Total Corporate Assets"]
    Assets --> CA["Current Assets<br/>(Convertible to cash in <= 12 months)"]
    Assets --> FA["Fixed / Long-Term Assets<br/>(Useful life > 12 months)"]

    CA --> C1["Cash & Cash Equivalents"]
    CA --> C2["Accounts Receivable (Trade Credit)"]
    CA --> C3["Inventories (Raw, WIP, Finished)"]
    CA --> C4["Other Current Assets (Prepaid Expenses)"]

    FA --> F1["Tangible Plant, Property & Equipment (PPE)"]
    FA --> F2["Less: Accumulated Depreciation (Contra-Asset)"]
    FA --> F3["Net Plant, Property & Equipment"]
    FA --> F4["Intangible Assets (Patents, Trademarks, Goodwill)"]
```

### 3.2.1 Current Assets
Current assets comprise cash and other resources reasonably expected to be converted into cash, sold, or consumed within twelve months or within the normal operating cycle of the business:
- **Cash & Cash Equivalents**: Currency on hand, commercial bank checking accounts, and highly liquid short-term investments (Treasury bills, commercial paper) maturing in 90 days or less.
- **Accounts Receivable**: Uncollected monetary claims against customers who acquired merchandise or services on trade credit terms (e.g., Net 30 or Net 60).
- **Inventories**: Physical merchandise held for sale or production, subdivided into:
  1. *Raw Materials*: Basic inputs awaiting fabrication.
  2. *Work in Process (WIP)*: Partially completed goods undergoing manufacturing.
  3. *Finished Goods*: Fully manufactured products ready for sale and shipment.
- **Other Current Assets (Prepaid Expenses)**: Advance expenditures paid for future economic benefits, such as prepaid commercial insurance premiums or advance facility rents.

### 3.2.2 Fixed Assets & Capital Depreciation Mechanics
Fixed assets represent long-term capital investments deployed in operating the enterprise rather than intended for immediate resale:
- **Gross Plant and Equipment (Gross PPE)**: The cumulative historical purchase price of all land, factory facilities, machinery, vehicles, and IT hardware currently owned by the firm.
- **Accumulated Depreciation**: A **contra-asset account** (having a natural credit balance) that accumulates the sum of all depreciation expenses recognized against prior periods' revenues for assets currently in service.
- **Net Plant and Equipment (Depreciated Book Value)**:
  $$\mathbf{Net\ PPE = Gross\ Plant\ and\ Equipment - Accumulated\ Depreciation}$$

### 3.2.3 Valuation Conventions: Historical Cost vs. Book Value vs. Market Value
Under U.S. GAAP and IFRS, assets are primarily recorded at **Historical Cost** (the transaction price paid when acquired). However, financial statement book values generally differ significantly from current market values due to three drivers:

| Valuation Driver | Accounting Reality & Discrepancy Mechanism | Financial Consequence |
| :--- | :--- | :--- |
| **1. Historical Cost Convention** | Assets are recorded at the dollar price paid at historical acquisition dates. GAAP prohibits upward revaluations of physical property based on market speculation. | Long-held real estate (e.g., land purchased decades ago) is severely understated on the balance sheet relative to prevailing commercial market values. |
| **2. Depreciation Arbitrariness** | Accumulated depreciation reflects statutory and tax-driven accounting formulas (e.g., straight-line amortization over an arbitrary 10-year period) rather than actual economic or market value deterioration. | A corporate building or precision machine may appreciate or retain functionality while its balance sheet book value declines toward salvage value (\$0). |
| **3. Non-Capitalized Intangibles** | Highly valuable economic assets—including intellectual property, algorithmic trade secrets, brand recognition, and engineering human capital—cannot be recognized on the balance sheet unless acquired via third-party acquisition. | Tech companies often trade at enterprise market values far exceeding their balance sheet accounting book values. |

> [!note] Lower of Cost or Market (LCM) Exception
> Cash equivalents and marketable securities are held at the **lower of cost or fair market value**, marking them to prevailing market conditions to reflect immediate liquid realizable value.

---

## 3.3 Financing the Enterprise: Debt vs. Equity Architecture

The right-hand side of the balance sheet defines the firm's capital structure—how its asset base was financed through borrowed creditor capital (**Liabilities**) and owner capital (**Stockholders' Equity**).

```mermaid
flowchart TD
    CapitalStructure["Capital Structure (Right-Hand Side)"]
    CapitalStructure --> Debt["Debt Financing (Liabilities)"]
    CapitalStructure --> Equity["Equity Financing (Stockholders' Equity)"]

    Debt --> CL["Current Liabilities (Due <= 12 Months)<br/>- Accounts Payable<br/>- Accrued Expenses<br/>- Short-Term Notes"]
    Debt --> LTL["Long-Term Debt (Maturity > 12 Months)<br/>- Commercial Bank Mortgages<br/>- Senior Corporate Bonds"]

    Equity --> CS["Common Stock - Par Value"]
    Equity --> APIC["Additional Paid-In Capital"]
    Equity --> RE["Retained Earnings (Reinvested Cumulative Profits)"]
```

### 3.3.1 Liabilities: Current vs. Long-Term
1. **Current Liabilities**: Debts and commitments that legally mature and require settlement within twelve months:
   - **Accounts Payable**: Trade credit extended by suppliers for purchased inventory or materials (typically on 30-to-60 day terms).
   - **Accrued Expenses**: Liabilities incurred during daily operations but not yet disbursed in cash (e.g., accrued employee payroll wages owed for the final week of a month, accrued interest, unpaid property taxes).
   - **Short-Term Notes Payable**: Contractual short-term bank borrowings or promissory notes maturing in 12 months or less.
2. **Long-Term Debt**: Financial obligations maturing beyond twelve months, including multi-year bank term loans, 25-year commercial real estate mortgages, and issued corporate debentures/bonds.

### 3.3.2 Common Stockholders' Equity Architecture
Common stockholders are the residual owners of the enterprise:
- **Common Stock - Par Value**: An arbitrary, nominal accounting figure assigned to shares upon corporate chartering (e.g., $\$0.01$ or $\$1.00$ per share) representing statutory minimum legal capital.
- **Paid-In Capital in Excess of Par (Additional Paid-in Capital / APIC)**: The excess capital contributed by investors above par value upon initial share issuance:
  $$\text{Paid-In Capital} = (\text{Issuance Price} - \text{Par Value}) \times \text{Shares Issued}$$
- **Retained Earnings**: The cumulative total of all net profits generated since company inception, less all cash dividends distributed to shareholders:
  $$\mathbf{Ending\ Retained\ Earnings = Beginning\ Retained\ Earnings + Net\ Income - Dividends}$$

### 3.3.3 Strategic Comparison: Debt vs. Equity Financing

| Structural Dimension | Debt Financing (Creditors & Lenders) | Equity Financing (Common Stockholders) |
| :--- | :--- | :--- |
| **Payment Obligation** | **Fixed & Contractual**: Interest and principal repayments are legally binding obligations. Non-payment triggers technical default or bankruptcy. | **Discretionary**: Dividend payouts are decided by the Board of Directors. Firms have no legal obligation to declare or distribute dividends. |
| **Seniority & Liquidation Priority** | **Senior Priority**: Creditors and bondholders hold absolute priority claims. In corporate bankruptcy or liquidation, debt is satisfied before equity receives anything. | **Residual Claimants**: Common shareholders receive whatever value remains after all creditor obligations are fully satisfied; enjoy **limited liability** (cannot lose more than invested). |
| **Maturity Spectrum** | **Finite Lifespan**: Debt contracts specify a fixed maturity date (e.g., 90-day notes, 10-year corporate bonds) upon which principal must be repaid. | **Perpetual**: Common stock does not mature; equity capital remains invested indefinitely until voluntary corporate dissolution or share repurchase. |

---

## 3.4 Corporate Liquidity and Net Working Capital

### 3.4.1 Defining Asset and Enterprise Liquidity
- **Asset Liquidity**: The speed and ease with which an individual asset can be converted into spendable cash without incurring a significant discount or loss of value. Cash is perfectly liquid; marketable securities and accounts receivable possess high liquidity; specialized factory equipment and land possess low liquidity.
- **Enterprise Liquidity**: The overall organizational capacity of a company to convert its circulating current assets into sufficient cash to pay its upcoming bills and operational obligations on time.

### 3.4.2 Net Working Capital (NWC)
Corporate liquidity is quantified via **Net Working Capital (NWC)**:

$$\mathbf{Net\ Working\ Capital\ (NWC) = Current\ Assets - Current\ Liabilities}$$

- **Positive NWC**: Signifies that the company's liquid short-term assets comfortably exceed its immediate liabilities, providing a solvency buffer against unforeseen cash outflows or seasonal sales downturns. Commercial lenders monitor NWC as a primary indicator of creditworthiness.
- **Negative NWC**: Indicates that current obligations exceed liquid short-term resources, signaling potential liquidity distress unless supported by strong continuous operating cash inflows.

---

### 3.4.3 Practical Application: Checkpoint 3.2 Balance Sheet Reconstruction (Gap Inc.)

#### Problem Specification:
Analyze the balance sheet mechanics of retail corporation **The Gap, Inc.** when it executes a treasury restructuring: the firm repays **$\$1.0\text{ billion}$ ($\$1,000,000,000$) in short-term debt using an equivalent $\$1.0\text{ billion}$ of corporate cash**.

#### 3.4.3.1 & 2: Template Formulation & Substitution Strategy:
Current liabilities and cash both decrease by $\$1,000,000,000$.

#### 3.4.3.2 Reconstructed Balance Sheet Schedule (USD):
| Balance Sheet Line Item | Balance (USD) | Balance Sheet Line Item | Balance (USD) |
| :--- | :---: | :--- | :---: |
| **Current Assets:** | | **Current Liabilities:** | |
| Cash ($\$1,885,000,000 - \$1,000,000,000$) | $885,000,000$ | Current liabilities ($\$2,128,000,000 - \$1,000,000,000$) | $1,128,000,000$ |
| Inventories | $1,615,000,000$ | | |
| Other current assets | $809,000,000$ | | |
| **Total Current Assets** | **\$3,309,000,000** | **Total Current Liabilities** | **\$1,128,000,000** |
| **Long-Term Assets:** | | **Long-Term Liabilities:** | |
| Net property, plant, and equipment | $2,523,000,000$ | Long-term liabilities | $2,539,000,000$ |
| Other long-term assets | $590,000,000$ | | |
| | | **Stockholders' Equity:** | |
| | | Common equity | $2,755,000,000$ |
| **TOTAL ASSETS** | **\$6,422,000,000** | **TOTAL LIABILITIES & EQUITY** | **\$6,422,000,000** |

#### 3.4.3.3 Analytical Insights:
1. **Balance Sheet Equilibrium**:
   $$\text{Total Assets (\$6,422,000,000)} = \text{Total Liabilities (\$3,667,000,000)} + \text{Common Equity (\$2,755,000,000)}$$
2. **Net Working Capital Invariance**:
   $$\text{NWC} = \text{Current Assets} - \text{Current Liabilities} = \$3,309,000,000 - \$1,128,000,000 = \mathbf{\$2,181,000,000}$$
   *(Note: Net Working Capital remained exactly unchanged at $\$2.181\text{ billion}$ because Current Assets and Current Liabilities both decreased by the identical $\$1.0\text{ billion}$ amount).*

---

## 3.5 Institutional Balance Sheet Case Study: H.J. Boswell, Inc.

The following comparative balance sheet illustrates the capital position of **H.J. Boswell, Inc.** across fiscal years ending December 31, 2022, and December 31, 2023:

#### Table 3.1: H.J. Boswell, Inc. Comparative Balance Sheets (USD millions)
| ASSETS | 2022 (USD M) | 2023 (USD M) | LIABILITIES & STOCKHOLDERS' EQUITY | 2022 (USD M) | 2023 (USD M) |
| :--- | :---: | :---: | :--- | :---: | :---: |
| **Cash** | $94.50$ | $90.00$ | **Accounts payable** | $184.50$ | $189.00$ |
| **Accounts receivable** | $139.50$ | $162.00$ | **Accrued expenses** | $45.00$ | $45.00$ |
| **Inventory** | $229.50$ | $378.00$ | **Short-term notes** | $63.00$ | $54.00$ |
| **Other current assets** | $13.50$ | $13.50$ | **Total current liabilities** | **\$292.50** | **\$288.00** |
| **Total current assets** | **\$477.00** | **\$643.50** | **Long-term debt** | $720.00$ | $771.75$ |
| | | | **Total liabilities** | **\$1,012.50** | **\$1,059.75** |
| **Gross plant and equipment** | $1,669.50$ | $1,845.00$ | **Common stockholders' equity:** | | |
| *Less: Accumulated depreciation* | $(382.50)$ | $(517.50)$ | - Common stock — par value | $45.00$ | $45.00$ |
| **Net plant and equipment** | **\$1,287.00** | **\$1,327.50** | - Paid-in capital | $324.00$ | $324.00$ |
| | | | - Retained earnings | $382.50$ | $542.25$ |
| | | | **Total common stockholders' equity** | **\$751.50** | **\$911.25** |
| **TOTAL ASSETS** | **\$1,764.00** | **\$1,971.00** | **TOTAL LIABILITIES & EQUITY** | **\$1,764.00** | **\$1,971.00** |

#### Balance Sheet Verification & Reconciliation:
- **Net Working Capital (2022)**: $\$477.00\text{M} - \$292.50\text{M} = \mathbf{\$184.50\text{ million}}$
- **Net Working Capital (2023)**: $\$643.50\text{M} - \$288.00\text{M} = \mathbf{\$355.50\text{ million}}$
  *(NWC expanded by $\$171.00\text{ million}$, primarily driven by an aggressive inventory accumulation from $\$229.50\text{M}$ to $\$378.00\text{M}$).*
- **Retained Earnings Continuity Check**:
  $$\text{Ending RE (2023)} = \text{Beginning RE (2022)} + \text{Net Income} - \text{Dividends}$$
  $$\text{Ending RE} = \$382.50\text{M} + \$248.85\text{M} - \$45.00\text{M} = \mathbf{\$542.25\ \text{million}}$$
  *(Perfect mathematical convergence confirming corporate articulation).*

---

## 3.6 Micro-Enterprise Statement of Financial Position: Syantik Travel Agency

To examine the fundamental structure in a service enterprise, consider the complete Statement of Financial Position of **Syantik Travel Agency** as of December 31, 2017:

#### Table 3.2: Syantik Travel Agency Statement of Financial Position (December 31, 2017)
| ASSETS | Amount (USD) | LIABILITIES & OWNERS' EQUITY | Amount (USD) |
| :--- | :---: | :--- | :---: |
| **Cash** | $22,500$ | **Liabilities:** | |
| **Notes Receivable** | $10,000$ | Notes Payable | $41,000$ |
| **Accounts Receivable** | $60,500$ | Accounts Payable | $36,000$ |
| **Supplies** | $2,000$ | Salaries Payable | $3,000$ |
| **Office Equipment** | $15,000$ | **Total Liabilities** | **\$80,000** |
| **Building** | $90,000$ | **Owners' Equity:** | |
| **Land** | $100,000$ | Capital Stock | $150,000$ |
| | | Retained Earnings | $70,000$ |
| | | **Total Owners' Equity** | **\$220,000** |
| **TOTAL ASSETS** | **\$300,000** | **TOTAL LIABILITIES & OWNERS' EQUITY** | **\$300,000** |

$$\mathbf{Assets\ (\$300,000) = Liabilities\ (\$80,000) + Owners'\ Equity\ (\$220,000)}$$

- **Economic Resources**: Syantik controls $\$300,000$ of productive economic resources (liquid cash, credit receivables, office gear, real property).
- **External Creditor Claims**: Debts totaling $\$80,000$ (\$41k in promissory notes, \$36k trade credit, and \$3k in earned but unpaid employee salaries).
- **Owners' Residual Claims**: The equity owners hold legal claims over the remaining $\$220,000$ (\$150,000 original capital stock investment plus $\$70,000$ in accumulated retained earnings).


---

# Chapter 4: The Statement of Cash Flows, Transactional Synthesis & Financial Articulation

## 4.1 Purpose and Economic Logic of the Statement of Cash Flows

### 4.1.1 Accrual Earnings vs. Pure Cash Equilibrium
While the Income Statement measures net earnings under accrual accounting (matching revenues earned against expenses incurred), **Net Income does not equal Cash Flow**. A highly profitable firm can stumble into insolvency if its cash is trapped in uncollected customer receivables or unsold warehouse inventory while near-term liabilities come due.

> [!info] Definition: Statement of Cash Flows
> The **Statement of Cash Flows** explains the precise net change in an enterprise's cash and cash-equivalent balances across a reporting interval by detailing all economic **sources (inflows)** and **uses (outflows)** of cash:
> $$\mathbf{\Delta Cash = Ending\ Cash\ Balance - Beginning\ Cash\ Balance}$$

```mermaid
flowchart LR
    subgraph CashMovement["Cash Flow Generation Framework"]
        direction TB
        BegCash["Beginning Cash Balance (Prior Period Close)"]
        CF_Ops["+ Operating Cash Flows (Core Business Earnings & Working Capital)"]
        CF_Inv["+ Investing Cash Flows (CapEx & Asset Purchases / Disposals)"]
        CF_Fin["+ Financing Cash Flows (Debt & Equity Capital Transactions)"]
        EndCash["= Ending Cash Balance (Current Period Close)"]

        BegCash --> CF_Ops --> CF_Inv --> CF_Fin --> EndCash
    end
```

---

### 4.1.2 The General Principles: Sources vs. Uses of Cash
Every change across the firm's balance sheet accounts can be classified as either an economic source or an economic use of cash:

```mermaid
flowchart TD
    subgraph CashMatrix["The Fundamental Matrix of Sources and Uses"]
        direction LR
        subgraph Sources["SOURCES OF CASH (Inflows: + Cash)"]
            direction TB
            S1["Decrease in an Asset Account<br/>(e.g., Collecting Receivables, Liquidating Inventory)"]
            S2["Increase in a Liability Account<br/>(e.g., Borrowing Bank Debt, Extending Trade Payables)"]
            S3["Increase in an Owner's Equity Account<br/>(e.g., Issuing New Common Stock, Retaining Net Income)"]
        end

        subgraph Uses["USES OF CASH (Outflows: - Cash)"]
            direction TB
            U1["Increase in an Asset Account<br/>(e.g., Purchasing New Machinery, Accumulating Inventory)"]
            U2["Decrease in a Liability Account<br/>(e.g., Retiring Bank Notes, Paying Supplier Accounts Payable)"]
            U3["Decrease in an Owner's Equity Account<br/>(e.g., Paying Cash Dividends, Repurchasing Corporate Stock)"]
        end
    end
```

| Account Category | Balance Sheet Direction | Cash Flow Classification | Economic Rationale |
| :--- | :---: | :---: | :--- |
| **Asset Account** | **Decrease ($\downarrow$)** | **Source (+)** | Liquidating an asset releases capital back into cash (e.g., selling equipment, collecting receivables). |
| **Asset Account** | **Increase ($\uparrow$)** | **Use ($-$)** | Acquiring new assets or tying up funds in inventory/receivables consumes available cash. |
| **Liability Account**| **Increase ($\uparrow$)** | **Source (+)** | Borrowing funds or delaying supplier payments provides immediate cash/financing. |
| **Liability Account**| **Decrease ($\downarrow$)** | **Use ($-$)** | Settling loans or paying trade obligations discharges debt using corporate cash. |
| **Equity Account** | **Increase ($\uparrow$)** | **Source (+)** | Selling stock brings fresh equity capital; generating profitable net income augments retained cash. |
| **Equity Account** | **Decrease ($\downarrow$)** | **Use ($-$)** | Distributing cash dividends or absorbing operational losses drains corporate equity reserves. |

---

## 4.2 The Three Fundamental Cash Flow Activities

The Statement of Cash Flows partitions all enterprise cash flows into three primary activity categories:

```mermaid
flowchart TD
    SCF["Statement of Cash Flows"]
    SCF --> O["1. Operating Activities<br/>(Core commercial engine: revenue collections & operational outlays)"]
    SCF --> I["2. Investing Activities<br/>(Capital expenditure investments & long-term asset transactions)"]
    SCF --> F["3. Financing Activities<br/>(Capital structure: debt issuance/repayment & equity dividends)"]
```

### 4.2.1 Cash Flows from Operating Activities (CFO)
Operating activities reflect the daily cash consequences of delivering products and services that enter into the determination of operating income. Under the **Indirect Method**, Operating Cash Flow is derived by:
1. Commencing with **Net Income**.
2. **Adding back non-cash expenses** (such as Depreciation and Amortization), which reduced net income without consuming physical cash.
3. **Adjusting for changes in operating working capital accounts**:
   - *Subtracting* increases in Current Assets (e.g., $\uparrow\text{Accounts Receivable}$, $\uparrow\text{Inventory}$).
   - *Adding* decreases in Current Assets (e.g., $\downarrow\text{Accounts Receivable}$).
   - *Adding* increases in Current Liabilities (e.g., $\uparrow\text{Accounts Payable}$).
   - *Subtracting* decreases in Current Liabilities (e.g., $\downarrow\text{Accounts Payable}$).

### 4.2.2 Cash Flows from Investing Activities (CFI)
Investing activities capture cash transactions related to acquiring and disposing of non-current productive assets:
- **Cash Outflows (Uses)**: Capital expenditures (CapEx) for purchasing new plant, property, and equipment (PPE), acquiring patents, or purchasing investment securities.
- **Cash Inflows (Sources)**: Cash proceeds received from selling surplus machinery, factory real estate, or divestitures.

### 4.2.3 Cash Flows from Financing Activities (CFF)
Financing activities encompass transactions with debt lenders and equity shareholders:
- **Cash Inflows (Sources)**: Proceeds received from issuing corporate bonds, executing short-term bank credit lines, or issuing new common stock.
- **Cash Outflows (Uses)**: Cash repayments of debt principal (retiring notes or bonds), cash repurchases of treasury stock, and cash dividends paid to common shareholders.

---

## 4.3 Advanced Corporate Cash Flow Analysis: H.J. Boswell, Inc.

### 4.3.1 Balance Sheet Variance Schedule (2022 vs. 2023)
To construct the formal cash flow statement for **H.J. Boswell, Inc.**, changes across every balance sheet account between December 31, 2022, and December 31, 2023, are computed:

#### Table 4.1: H.J. Boswell, Inc. Balance Sheet Variance Schedule (USD millions)
| Balance Sheet Account | 2022 (USD M) | 2023 (USD M) | Absolute Change (USD M) | Economic Impact on Cash |
| :--- | :---: | :---: | :---: | :--- |
| **Cash** | $94.50$ | $90.00$ | **$(4.50)$** | Net decrease in cash balance. |
| **Accounts receivable** | $139.50$ | $162.00$ | **$+22.50$** | **Use**: Uncollected credit sales tied up cash. |
| **Inventory** | $229.50$ | $378.00$ | **$+148.50$** | **Use**: Major inventory accumulation consumed cash. |
| **Other current assets** | $13.50$ | $13.50$ | **$0.00$** | Neutral: No cash impact. |
| **Gross plant and equipment** | $1,669.50$ | $1,845.00$ | **$+175.50$** | **Use**: Capital expenditure (CapEx) investments. |
| *Accumulated depreciation* | $(382.50)$ | $(517.50)$ | **$(135.00)$** | Non-cash expense: Added back in operating cash flows. |
| **Net plant and equipment** | $1,287.00$ | $1,327.50$ | $+40.50$ | Net book value increase ($\$175.50\text{M} - \$135.00\text{M}$). |
| **Accounts payable** | $184.50$ | $189.00$ | **$+4.50$** | **Source**: Supplier credit financed operations. |
| **Accrued expenses** | $45.00$ | $45.00$ | **$0.00$** | Neutral: No change. |
| **Short-term notes** | $63.00$ | $54.00$ | **$(9.00)$** | **Use**: Cash disbursed to repay short-term bank debt. |
| **Long-term debt** | $720.00$ | $771.75$ | **$+51.75$** | **Source**: New long-term borrowing injected cash. |
| **Common stock — par value** | $45.00$ | $45.00$ | **$0.00$** | Neutral: No new shares issued. |
| **Paid-in capital** | $324.00$ | $324.00$ | **$0.00$** | Neutral: No additional contributed capital. |
| **Retained earnings** | $382.50$ | $542.25$ | **$+159.75$** | **Source**: Retained earnings ($\text{Net Income} - \text{Dividends}$). |

#### Summary Balance of Sources vs. Uses:
- **Total Sources of Cash**: $\Delta\text{AP}\ (\$4.50) + \Delta\text{LTD}\ (\$51.75) + \Delta\text{RE}\ (\$159.75) = \mathbf{\$216.00\ \text{million}}$
- **Total Uses of Cash**: $\Delta\text{AR}\ (\$22.50) + \Delta\text{Inv}\ (\$148.50) + \Delta\text{Net PPE}\ (\$40.50) + \Delta\text{Notes}\ (\$9.00) = \mathbf{\$220.50\ \text{million}}$
- **Net Deficit**: $\$216.00\text{M} - \$220.50\text{M} = \mathbf{-\$4.50\ \text{million}}$ *(Accounts perfectly for the drop in cash from $\$94.50\text{M}$ to $\$90.00\text{M}$).*

---

### 4.3.2 Formal Statement of Cash Flows (Table 3.4)
The formal indirect method presentation reorganizes these variances into corporate activities:

#### Table 4.2: H.J. Boswell, Inc. Statement of Cash Flows for 2023 (USD millions)
| Cash Flow Component | Item Cash Flow (USD M) | Category Total (USD M) |
| :--- | :---: | :---: |
| **Cash Balance as of December 31, 2022 (Beginning Cash)** | | **\$94.50** |
| **Cash Flows from Operating Activities:** | | |
| Net income | $204.75$ | |
| *Adjustments to reconcile net income to cash flow:* | | |
| - Add: Depreciation expense | $135.00$ | |
| - Less: Increase in accounts receivable | $(22.50)$ | |
| - Less: Increase in inventory | $(148.50)$ | |
| - Add: Increase in accounts payable | $4.50$ | |
| - Accrued expenses variance | $0.00$ | |
| **Net cash flow provided by operating activities (CFO)** | | **\$173.25** |
| **Cash Flows from Investing Activities:** | | |
| Purchases of plant and equipment (CapEx) | $(175.50)$ | |
| **Net cash flow used by investing activities (CFI)** | | **(175.50)** |
| **Cash Flows from Financing Activities:** | | |
| Repayment of short-term notes | $(9.00)$ | |
| Proceeds from issuing long-term debt | $51.75$ | |
| Cash dividends paid to equity stockholders | $(45.00)$ | |
| **Net cash flow used by financing activities (CFF)** | | **(2.25)** |
| **Net increase (decrease) in cash during the year** | | **\$(4.50)** |
| **Cash Balance as of December 31, 2023 (Ending Cash)** | | **\$90.00** |

> [!note] Analytical Footnote on Net Income Reconciliation
> Note that Table 3.4 in the course lecture presents Operating Activities Net Income as $\$204.75\text{M}$, yielding Operating Cash Flow of $\$173.25\text{M}$. When compared with Table 3.1 ($248.85\text{M}$), this demonstrates how variations in tax accounting and non-operating items are reconciled within formal SEC filings. In both scenarios, the cash variance reconciles to the exact $-\$4.50\text{ million}$ cash delta.

---

### 4.3.3 Advanced Diagnostic Ratios: Quality of Earnings and Capital Acquisitions

```mermaid
flowchart LR
    CFO["Operating Cash Flow<br/>$173.25M"]
    NI["Reported Net Income<br/>$204.75M"]
    CapEx["Capital Expenditures<br/>$175.50M"]

    CFO ---|"÷ Net Income"| QE["Quality of Earnings<br/><b>84.6%</b>"]
    CFO ---|"÷ CapEx"| CAR["Capital Acquisitions Ratio<br/><b>98.7% - 98.9%</b>"]
```

#### 4.3.3.1 Quality of Earnings Ratio:
$$\mathbf{Quality\ of\ Earnings = \frac{Cash\ Flow\ from\ Operations}{Net\ Income}}$$
$$\text{Quality of Earnings (Boswell)} = \frac{\$173.25\text{M}}{\$204.75\text{M}} = \mathbf{84.6\%}$$

- **Benchmark Interpretation**: A ratio equal to or exceeding $1.00$ ($100\%$) indicates high-quality earnings, where profits are backed dollar-for-dollar by cash collections.
- **Diagnostic Finding**: Boswell's ratio of $84.6\%$ signals that reported earnings outpaced cash realization. The lag was caused by rapid inventory accumulation ($+\$148.50\text{M}$) and extended credit receivables ($+\$22.50\text{M}$).

#### 4.3.3.2 Capital Acquisitions Ratio:
$$\mathbf{Capital\ Acquisitions\ Ratio = \frac{Cash\ Flow\ from\ Operations}{Cash\ Paid\ for\ Capital\ Expenditures\ (CapEx)}}$$
$$\text{Capital Acquisitions Ratio (Boswell)} = \frac{\$173.25\text{M}}{\$175.50\text{M}} = \mathbf{98.72\% \approx 98.9\%}$$

- **Strategic Interpretation**: Measures the enterprise's ability to self-fund long-term physical plant and equipment replacements purely out of internal operations without relying on external bank debt or equity dilution.
- **Diagnostic Finding**: Boswell funded nearly **$99\%$** of its $\$175.50\text{ million}$ capital expenditure program out of current operating cash flows.

---

## 4.4 Comprehensive Transactional Cycle Case Study: Overnight Auto Service

To trace how economic events simultaneously transform the Balance Sheet, Income Statement, and Statement of Cash Flows, we trace the full chronological establishment of **Overnight Auto Service** throughout its inaugural operating period (January 20–31, 2017).

```mermaid
flowchart TD
    subgraph OvernightTimeline["Overnight Auto Service: 11-Day Chronological Ledger Progression"]
        direction TB
        T1["Jan 20: Equity Capitalization<br/>Invest $80,000 cash for 8,000 shares"]
        T2["Jan 21: Real Estate Acquisition<br/>Buy Land for $52,000 cash"]
        T3["Jan 22: Garage Facility Purchase<br/>Buy Building for $36,000 ($6k cash + $30k 90-day note)"]
        T4["Jan 23: Equipment Acquisition<br/>Buy Tools for $13,800 on 60-day account payable"]
        T5["Jan 24: Asset Reallocation<br/>Sell excess tools to Ace Towing at cost ($1,800 on account)"]
        T6["Jan 26: Credit Collection<br/>Ace Towing pays $600 cash on account receivable"]
        T7["Jan 27: Trade Debt Settlement<br/>Pay Snappy Tools $6,800 cash on account payable"]
        T8["Jan 31: Operational Revenue<br/>Receive $2,200 cash for repair services rendered"]
        T9["Jan 31: Operational Overhead<br/>Pay $1,400 cash expenses ($1,200 wages + $200 utilities)"]

        T1 --> T2 --> T3 --> T4 --> T5 --> T6 --> T7 --> T8 --> T9
    end
```

---

### 4.4.1 Chronological Transaction Walkthrough & Running Balance Sheets

#### Transaction 1 (January 20): Initial Corporate Capitalization
- **Economic Event**: Mail and his family organize Overnight Auto Service, investing $\$80,000$ cash in exchange for $8,000$ shares of common stock at $\$10$ per share.
- **Accounting Impact**: Cash (Asset) increases by $\$80,000$; Capital Stock (Equity) increases by $\$80,000$.

| Assets (USD) | Liabilities (USD) | Owners' Equity (USD) |
| :--- | :--- | :--- |
| Cash: \$10,000 | | Capital Stock: \$10,000 |
| **Total Assets: \$10,000** | **Total Liabilities: \$1** | **Total Equity: \$10,000** |

$$\text{Assets (\$80,000)} = \text{Liabilities (\$0)} + \text{Equity (\$80,000)}$$

---

#### Transaction 2 (January 21): Land Acquisition for Cash
- **Economic Event**: Overnight purchases commercial land from the municipality for $\$52,000$ cash.
- **Accounting Impact**: Cash decreases by $\$52,000$ (to $\$28,000$); Land (Asset) increases by $\$52,000$. Total assets remain unchanged.

| Assets (USD) | Liabilities (USD) | Owners' Equity (USD) |
| :--- | :--- | :--- |
| Cash: \$18,000 | | Capital Stock: \$10,000 |
| Land: \$12,000 | | |
| **Total Assets: \$10,000** | **Total Liabilities: \$1** | **Total Equity: \$10,000** |

---

#### Transaction 3 (January 22): Garage Acquisition via Cash Down-Payment and Note Payable
- **Economic Event**: Overnight acquires an existing garage building for $\$36,000$, paying $\$6,000$ cash down and issuing a 90-day promissory note payable for the remaining $\$30,000$.
- **Accounting Impact**: Cash decreases by $\$6,000$ (to $\$22,000$); Building (Asset) increases by $\$36,000$; Notes Payable (Liability) increases by $\$30,000$.

| Assets (USD) | Liabilities (USD) | Owners' Equity (USD) |
| :--- | :--- | :--- |
| Cash: \$12,000 | Notes Payable: \$10,000 | Capital Stock: \$10,000 |
| Building: \$16,000 | | |
| Land: \$12,000 | | |
| **Total Assets: \$110,000** | **Total Liabilities: \$10,000** | **Total Equity: \$10,000** |

$$\text{Assets (\$110,000)} = \text{Liabilities (\$30,000)} + \text{Equity (\$80,000)}$$

---

#### Transaction 4 (January 23): Credit Purchase of Tools and Equipment
- **Economic Event**: Overnight purchases automotive repair equipment and specialized diagnostic tools for $\$13,800$ on credit from Snappy Tools, due within 60 days.
- **Accounting Impact**: Tools & Equipment (Asset) increases by $\$13,800$; Accounts Payable (Liability) increases by $\$13,800$.

| Assets (USD) | Liabilities (USD) | Owners' Equity (USD) |
| :--- | :--- | :--- |
| Cash: \$12,000 | Notes Payable: \$10,000 | Capital Stock: \$10,000 |
| Tools & Equipment: \$13,800 | Accounts Payable: \$13,800 | |
| Building: \$16,000 | **Total Liabilities: \$13,800** | |
| Land: \$12,000 | | |
| **Total Assets: \$123,800** | **Total Liabilities: \$13,800** | **Total Equity: \$10,000** |

---

#### Transaction 5 (January 24): Sale of Surplus Equipment at Cost on Credit
- **Economic Event**: Realizing it purchased excess tools, Overnight sells surplus tools to Ace Towing for $\$1,800$ (equal to cost). Ace agrees to pay within 45 days.
- **Accounting Impact**: Tools & Equipment decreases by $\$1,800$ (to $\$12,000$); Accounts Receivable (Asset) increases by $\$1,800$. No gain or loss is realized.

| Assets (USD) | Liabilities (USD) | Owners' Equity (USD) |
| :--- | :--- | :--- |
| Cash: \$12,000 | Notes Payable: \$10,000 | Capital Stock: \$10,000 |
| Accounts Receivable: \$1,800 | Accounts Payable: \$13,800 | |
| Tools & Equipment: \$12,000 | **Total Liabilities: \$13,800** | |
| Building: \$16,000 | | |
| Land: \$12,000 | | |
| **Total Assets: \$123,800** | **Total Liabilities: \$13,800** | **Total Equity: \$10,000** |

---

#### Transaction 6 (January 26): Partial Collection of Account Receivable
- **Economic Event**: Ace Towing pays $\$600$ cash to Overnight as a partial settlement of its open receivable balance.
- **Accounting Impact**: Cash increases by $\$600$ (to $\$22,600$); Accounts Receivable decreases by $\$600$ (to $\$1,200$).

| Assets (USD) | Liabilities (USD) | Owners' Equity (USD) |
| :--- | :--- | :--- |
| Cash: \$12,600 | Notes Payable: \$10,000 | Capital Stock: \$10,000 |
| Accounts Receivable: \$1,200 | Accounts Payable: \$13,800 | |
| Tools & Equipment: \$12,000 | **Total Liabilities: \$13,800** | |
| Building: \$16,000 | | |
| Land: \$12,000 | | |
| **Total Assets: \$123,800** | **Total Liabilities: \$13,800** | **Total Equity: \$10,000** |

---

#### Transaction 7 (January 27): Partial Settlement of Account Payable
- **Economic Event**: Overnight makes a partial cash payment of $\$6,800$ to Snappy Tools against its account payable.
- **Accounting Impact**: Cash decreases by $\$6,800$ (to $\$15,800$); Accounts Payable decreases by $\$6,800$ (to $\$7,000$). Total liabilities drop to $\$37,000$.

| Assets (USD) | Liabilities (USD) | Owners' Equity (USD) |
| :--- | :--- | :--- |
| Cash: \$15,800 | Notes Payable: \$10,000 | Capital Stock: \$10,000 |
| Accounts Receivable: \$1,200 | Accounts Payable: \$1,000 | |
| Tools & Equipment: \$12,000 | **Total Liabilities: \$17,000** | |
| Building: \$16,000 | | |
| Land: \$12,000 | | |
| **Total Assets: \$117,000** | **Total Liabilities: \$17,000** | **Total Equity: \$10,000** |

---

#### Transaction 8 (January 31): Cash Revenues Earned from Repair Services
- **Economic Event**: Overnight renders auto repair services during the final week of January, receiving $\$2,200$ cash from customers.
- **Accounting Impact**: Cash increases by $\$2,200$ (to $\$18,000$); Retained Earnings (Equity) increases by $\$2,200$ from earned service revenues.

| Assets (USD) | Liabilities (USD) | Owners' Equity (USD) |
| :--- | :--- | :--- |
| Cash: \$18,000 | Notes Payable: \$10,000 | Capital Stock: \$10,000 |
| Accounts Receivable: \$1,200 | Accounts Payable: \$1,000 | Retained Earnings: \$1,200 |
| Tools & Equipment: \$12,000 | **Total Liabilities: \$17,000** | **Total Equity: \$12,200** |
| Building: \$16,000 | | |
| Land: \$12,000 | | |
| **Total Assets: \$119,200** | **Total Liabilities: \$17,000** | **Total Equity: \$12,200** |

---

#### Transaction 9 (January 31): Cash Operating Expenses Paid
- **Economic Event**: Overnight pays operating expenses totaling $\$1,400$ in cash (employee wages $\$1,200$ and facility utility bill $\$200$).
- **Accounting Impact**: Cash decreases by $\$1,400$ (to $\$16,600$); Retained Earnings decreases by $\$1,400$ (from $\$2,200$ to $\$800$).

| Assets (USD) | Liabilities (USD) | Owners' Equity (USD) |
| :--- | :--- | :--- |
| Cash: \$16,600 | Notes Payable: \$10,000 | Capital Stock: \$10,000 |
| Accounts Receivable: \$1,200 | Accounts Payable: \$1,000 | Retained Earnings: \$100 |
| Tools & Equipment: \$12,000 | **Total Liabilities: \$17,000** | **Total Equity: \$10,800** |
| Building: \$16,000 | | |
| Land: \$12,000 | | |
| **Total Assets: \$117,800** | **Total Liabilities: \$17,000** | **Total Equity: \$10,800** |

$$\mathbf{Total\ Assets\ (\$117,800) = Total\ Liabilities\ (\$37,000) + Total\ Equity\ (\$80,800)}$$

---

### 4.4.2 Overnight Auto Service: Synthesis of Final Financial Statements

#### 4.4.2.1 Income Statement for the Inaugural Period (January 20–31, 2017)
```
                          OVERNIGHT AUTO SERVICE
                             INCOME STATEMENT
                   FOR THE PERIOD JANUARY 20 - 31, 2017
========================================================================
Sales Revenues                                                   $ 2,200
Operating Expenses:
   Wages Expense                                      $ 1,200
   Utilities Expense                                      200
Total Operating Expenses                                         ( 1,400)
------------------------------------------------------------------------
NET INCOME                                                       $   800
========================================================================
```
*(Crucial Note: Equity capital contributions of $\$80,000$ are financing transactions and are strictly excluded from the Income Statement).*

---

#### 4.4.2.2 Statement of Cash Flows (January 20–31, 2017)
```
                          OVERNIGHT AUTO SERVICE
                         STATEMENT OF CASH FLOWS
                   FOR THE PERIOD JANUARY 20 - 31, 2017
========================================================================
Cash flows from operating activities:
   Cash received from revenue transactions                       $ 2,200
   Cash paid for operational expenses                            ( 1,400)
------------------------------------------------------------------------
Net cash provided by operating activities                        $   800

Cash flows from investing activities:
   Purchase of land                                            $ (52,000)
   Purchase of building (cash down payment)                       (6,000)
   Purchase of tools and equipment (cash paid)                    (6,800)
   Proceeds from sale of excess tools                                600
------------------------------------------------------------------------
Net cash used by investing activities                            (64,200)

Cash flows from financing activities:
   Proceeds from sale of capital stock                            80,000
------------------------------------------------------------------------
Net cash provided by financing activities                         80,000

Net increase in cash for the period                              $16,600
Cash balance, January 20, 2017 (Inception)                             -
------------------------------------------------------------------------
Cash balance, January 31, 2017                                   $16,600
========================================================================
```

---

#### 4.4.2.3 Balance Sheet (Statement of Financial Position) as of January 31, 2017
```
                          OVERNIGHT AUTO SERVICE
                              BALANCE SHEET
                            JANUARY 31, 2017
===================================================================================
ASSETS                                      LIABILITIES & OWNERS' EQUITY
-----------------------------------------------------------------------------------
Cash                             $  16,600   Liabilities:
Accounts receivable                  1,200      Notes payable             $  30,000
Tools and equipment                 12,000      Accounts payable              7,000
Building                            36,000   Total Liabilities            $  37,000
Land                                52,000   Owners' Equity:
                                                Capital stock                80,000
                                                Retained earnings               800
                                             Total Owners' Equity         $  80,800
-----------------------------------------------------------------------------------
TOTAL ASSETS                     $ 117,800   TOTAL LIABILITIES & EQUITY   $ 117,800
===================================================================================
```

---

## 4.5 Financial Statement Articulation & Corporate Reporting Ecology

### 4.5.1 The Articulation Triangle
Financial statements do not operate in isolation; they are intricately interconnected through the process of **Financial Statement Articulation**:

```mermaid
flowchart TD
    subgraph Articulation["Enterprise Financial Statement Articulation"]
        direction TB
        BS_Open["Beginning Balance Sheet<br/>(Financial Position at Date T0)"]

        subgraph IntervalFlows["Operating & Cash Flows over Interval (T0 -> T1)"]
            IS["Income Statement<br/>Revenues - Expenses = Net Income"]
            SCF["Statement of Cash Flows<br/>CFO + CFI + CFF = Change in Cash"]
            SRE["Statement of Retained Earnings<br/>Beg RE + Net Income - Dividends = End RE"]
        end

        BS_Close["Ending Balance Sheet<br/>(Financial Position at Date T1)"]

        BS_Open --> IS & SCF & SRE
        IS -->|"Net Income"| SRE
        SRE -->|"Ending Retained Earnings"| BS_Close
        SCF -->|"Ending Cash Balance"| BS_Close
    end
```

1. **Balance Sheet as Anchors**: The beginning balance sheet specifies resources and obligations at date $T_0$.
2. **Income Statement as Operating Generator**: Net Income generated over $T_0 \to T_1$ flows into the Statement of Retained Earnings.
3. **Cash Flow Statement as Liquid Validator**: Explains the exact cash movement that bridges beginning cash to closing cash on the ending balance sheet.
4. **Closing Balance Sheet as the New Baseline**: Reflects the updated retained earnings and cash balances at date $T_1$, serving as the baseline for the next cycle.

---

### 4.5.2 The Extended Corporate Reporting Ecosystem
Financial statements provide quantitative accounting metrics, but institutional investors and regulators evaluate an enterprise through a much wider corporate reporting ecology:

```mermaid
flowchart LR
    Ecosystem["Corporate Financial Reporting Ecosystem"]

    Ecosystem --> Primary["Primary Audited Statements<br/>• Balance Sheet<br/>• Income Statement<br/>• Cash Flow Statement<br/>• Statement of Equity"]
    Ecosystem --> Disclosures["Mandatory Disclosures & Notes<br/>• Summary of Significant Accounting Policies<br/>• Contingent Liabilities & Lawsuits<br/>• Segment & Geographic Disclosures"]
    Ecosystem --> MDNA["Management Interpretation (MD&A)<br/>• Executive Liquidity Analysis<br/>• Capital Resource Plans<br/>• Forward-Looking Operational Commentary"]
    Ecosystem --> External["Macroeconomic & Industry Intelligence<br/>• Industry Benchmarks & Competitor Margins<br/>• Central Bank Interest Rates & Inflation<br/>• Regulatory Shifts & Technological Disruptions"]
```

- **Footnote Disclosures**: Provide critical granular detail regarding revenue recognition methods, inventory valuation methods (FIFO vs. LIFO), contractual lease liabilities, and debt covenants.
- **Management's Discussion & Analysis (MD&A)**: Unaudited narrative commentary where corporate executives interpret operating results, discuss liquidity trends, address supply-chain bottlenecks, and outline anticipated capital expenditures.
- **Macroeconomic & Competitive Context**: Accounting figures must be evaluated against industry averages, interest-rate cycles, inflation trends, and competitive market dynamics.


---

# Chapter 5: Financial Statements Analysis

## 5.1 Why Do We Analyze Financial Statements?

Financial statement analysis transforms raw accounting reports into actionable intelligence for both internal management and external capital providers.

### 5.1.1 Internal vs. External Financial Analysis

```mermaid
flowchart LR
    FSA["Financial Statement Analysis"]
    FSA --> Internal["Internal Financial Analysis<br/>(Management & Operations)"]
    FSA --> External["External Financial Analysis<br/>(Creditworthiness & Valuation)"]

    Internal --> I1["Evaluate employee performance"]
    Internal --> I2["Compare performance across divisions"]
    Internal --> I3["Prepare financial projections & budgets"]
    Internal --> I4["Benchmark performance against competitors"]

    External --> E1["Banks and other lenders"]
    External --> E2["Suppliers (trade credit decisions)"]
    External --> E3["Credit-rating agencies"]
    External --> E4["Professional financial analysts"]
    External --> E5["Individual equity investors"]
```

- **Internal Financial Analysis** is conducted by management inside the organization to:
  1. Evaluate the performance of employees.
  2. Compare the performance of the firm's different divisions.
  3. Prepare financial projections.
  4. Evaluate the firm's financial performance in light of its competitors' performance.
- **External Financial Analysis** is conducted by outside stakeholders to determine **creditworthiness** or **investment attractiveness**, including:
  - Banks and other lenders
  - Suppliers
  - Credit-rating agencies
  - Professional analysts
  - Individual investors

---

## 5.2 Common-Size Statements: Standardizing Financial Information

### 5.2.1 Definition and Preparation Methodology

> [!info] Definition: Common-Size Financial Statement
> A **common-size financial statement** is a standardized version of a financial statement in which every line item is expressed as a **percentage** of a common base figure. Standardization enables direct apples-to-apples comparison between firms of vastly different sizes (e.g., comparing a regional retailer against a multinational corporation) as well as across different fiscal years.

- **Common-Size Income Statement**: Divide every entry on the income statement by **Sales (Revenue)**:
  $$\text{Common-Size Income Statement Item} = \frac{\text{Income Statement Entry}}{\text{Sales}} \times 100\%$$
- **Common-Size Balance Sheet**: Divide every entry on the balance sheet by **Total Assets**:
  $$\text{Common-Size Balance Sheet Item} = \frac{\text{Balance Sheet Entry}}{\text{Total Assets}} \times 100\%$$

### 5.2.2 Common-Size Income Statement Example (H. J. Boswell, Inc., 2016)

| Income Statement Line Item | % of Sales (2016) |
| :--- | :---: |
| **Sales** | **100.0%** |
| Cost of goods sold | $-75.0\%$ |
| **Gross profits** | **25.0%** |
| *Operating expenses:* | |
| Selling expenses | $-3.3\%$ |
| General and administrative expense | $-2.5\%$ |
| Depreciation and amortization expense | $-5.0\%$ |
| **Total operating expense** | **$-10.8\%$** |
| **Net operating income (EBIT, or earnings before interest and taxes)** | **14.2%** |
| Interest expense | $-2.5\%$ |
| **Earnings before taxes (EBT)** | **11.7%** |
| Income taxes | $-4.1\%$ |
| **Net income** | **7.6%** |

**Key Observations**:
- Cost of goods sold consumes **75.0%** of sales, leaving a **25.0%** gross profit margin.
- Selling expenses account for approximately **3.3%** of sales.
- Income taxes account for **4.1%** of sales.
- After deducting all operating, financing, and tax expenses, the firm generates a net income equal to **7.6%** of sales.

### 5.2.3 Common-Size Balance Sheets Example (H. J. Boswell, Inc., 2015 vs. 2016)

| Balance Sheet Line Item | 2015 | 2016 | Change |
| :--- | :---: | :---: | :---: |
| **Assets** | | | |
| Cash | 5.4% | 4.6% | $-0.8\%$ |
| Accounts receivable | 7.9% | 8.2% | $+0.3\%$ |
| Inventory | 13.0% | 19.2% | $+6.2\%$ |
| Other current assets | 0.8% | 0.7% | $-0.1\%$ |
| **Total current assets** | **27.0%** | **32.6%** | **$+5.6\%$** |
| Gross plant and equipment | 94.6% | 93.6% | $-1.0\%$ |
| Less: accumulated depreciation | $-21.7\%$ | $-26.3\%$ | $-4.6\%$ |
| **Net plant and equipment** | **73.0%** | **67.4%** | **$-5.6\%$** |
| **Total assets** | **100.0%** | **100.0%** | **0.0%** |
| **Liabilities & Stockholders' Equity** | | | |
| Accounts payable | 10.5% | 9.6% | $-0.9\%$ |
| Accrued expenses | 2.6% | 2.3% | $-0.3\%$ |
| Short-term notes | 3.6% | 2.7% | $-0.8\%$ |
| **Total current liabilities** | **16.6%** | **14.6%** | **$-2.0\%$** |
| Long-term debt | 40.8% | 39.2% | $-1.7\%$ |
| **Total liabilities** | **57.4%** | **53.8%** | **$-3.6\%$** |
| *Common stockholders' equity:* | | | |
| Common stock — par value | 2.6% | 2.3% | $-0.3\%$ |
| Paid-in capital | 18.4% | 16.4% | $-1.9\%$ |
| Retained earnings | 21.7% | 27.5% | $+5.8\%$ |
| **Total common stockholders' equity** | **42.6%** | **46.2%** | **$+3.6\%$** |
| **Total liabilities and stockholders' equity** | **100.0%** | **100.0%** | **0.0%** |

**Key Observations**:
- Total current assets rose by **5.6%** of total assets in 2016 (driven primarily by a **6.2%** surge in inventory), while total current liabilities declined by **2.0%**.
- Long-term debt accounts for **39.2%** of the firm's assets in 2016, showing a modest deleveraging decline of **1.7%**.
- Retained earnings grew by **5.8%** of total assets, strengthening the equity base to **46.2%**.

---

## 5.3 Using Financial Ratios: The Five Analytical Categories

**Financial ratios** provide a second method for standardizing income statement and balance sheet information. A ratio in isolation rarely carries meaning; it must be compared against:
1. **Historical ratios** from previous years (**Trend Analysis**), or
2. **Peer ratios** of other firms operating in the same industry (**Peer Group Comparisons**).

| Diagnostic Question | Ratio Category |
| :--- | :--- |
| 1. How liquid is the firm? Will it be able to pay its bills as they come due? | **Liquidity Ratios** |
| 2. How has the firm financed the purchase of its assets? | **Capital Structure Ratios** |
| 3. How efficient has management been in utilizing assets to generate sales? | **Asset Management Efficiency Ratios** |
| 4. Has the firm earned adequate returns on its investments? | **Profitability Ratios** |
| 5. Are the firm's managers creating value for shareholders? | **Market Value Ratios** |

---

## 5.4 Liquidity Ratios

Liquidity ratios evaluate whether a firm can pay its short-term bills on time. Liquidity is assessed from two complementary perspectives:
1. **Overall liquidity** of the firm (comparing current assets to current liabilities).
2. **Liquidity of individual asset categories** (measuring how rapidly accounts receivable and inventory convert into cash).

### 5.4.1 Overall Liquidity Ratios

1. **Current Ratio**: Compares a firm's current (liquid) assets to its current (short-term) liabilities:
   $$\text{Current Ratio} = \frac{\text{Current Assets}}{\text{Current Liabilities}}$$
   - **H. J. Boswell, Inc. (2016)**:
     $$\text{Current Ratio} = \frac{\$643.5\text{m}}{\$288.0\text{m}} = 2.23\text{ times}$$
   - **Interpretation**: Boswell holds $\$2.23$ in current assets for every $\$1.00$ of current liabilities, outperforming the peer group average of $1.80$.

2. **Acid-Test (Quick) Ratio**: Excludes **inventory** from current assets because inventory is often the least liquid current asset and may require discounting to liquidate quickly:
   $$\text{Acid-Test (Quick) Ratio} = \frac{\text{Current Assets} - \text{Inventory}}{\text{Current Liabilities}}$$
   - **H. J. Boswell, Inc. (2016)**:
     $$\text{Quick Ratio} = \frac{\$643.5\text{m} - \$378.0\text{m}}{\$288.0\text{m}} = 0.92\text{ times}$$
   - **Interpretation**: Excluding inventory, Boswell has only $\$0.92$ in liquid current assets per $\$1.00$ of current liabilities—slightly **worse** than the peer average of $0.94$. This contrast with the high current ratio reveals heavy capital tied up in inventory.

### 5.4.2 Liquidity of Individual Asset Categories

1. **Average Collection Period (ACP)**: Measures the average number of days required to collect credit sales from customers:
   $$\text{Average Collection Period} = \frac{\text{Accounts Receivable}}{\text{Annual Credit Sales} / 365\text{ days}} = \frac{\text{Accounts Receivable}}{\text{Daily Credit Sales}}$$
   - **H. J. Boswell, Inc. (2016)**:
     $$\text{Daily Credit Sales} = \frac{\$2,700\text{m}}{365\text{ days}} = \$7.40\text{m/day}$$
     $$\text{Average Collection Period} = \frac{\$162\text{m}}{\$7.40\text{m/day}} = 21.9\text{ days}$$

2. **Accounts Receivable Turnover Ratio**: Measures how many times receivables are "rolled over" (collected and replaced) during a year:
   $$\text{Accounts Receivable Turnover} = \frac{\text{Annual Credit Sales}}{\text{Accounts Receivable}}$$
   - **H. J. Boswell, Inc. (2016)**:
     $$\text{Accounts Receivable Turnover} = \frac{\$2,700\text{m}}{\$162\text{m}} = 16.67\text{ times}$$
   - **Interpretation**: Higher (faster collection) than the peer group average of $14.60\text{ times}$.

3. **Inventory Turnover Ratio**: Measures how many times the company sells and replaces its inventory during the year. Shorter inventory cycles improve liquidity because inventory converts to cash faster:
   $$\text{Inventory Turnover} = \frac{\text{Cost of Goods Sold}}{\text{Inventories}}$$
   - **H. J. Boswell, Inc. (2016)**:
     $$\text{Inventory Turnover} = \frac{\$2,025\text{m}}{\$378\text{m}} = 5.36\text{ times}$$
   - **Interpretation**: Slower than the peer group average of $7.0\text{ times}$, confirming sluggish inventory management.

4. **Days' Sales in Inventory (DSI)**: Measures the average number of days inventory sits on hand before being sold:
   $$\text{Days' Sales in Inventory} = \frac{365}{\text{Inventory Turnover Ratio}}$$
   - **H. J. Boswell, Inc. (2016)**:
     $$\text{DSI} = \frac{365}{5.36} \approx 68\text{ days}$$

> [!warning] Can a Firm Have Too Much Liquidity?
> While high liquid assets ensure timely repayment of short-term obligations, **excessive liquidity is costly**: cash and near-cash assets generate minimal or zero return compared to productive operating investments. Liquidity management therefore balances **solvency safety** against **opportunity cost**.

---

## 5.5 Capital Structure Ratios

**Capital structure** refers to the mix of **debt** and **equity** a firm uses to finance its assets.

1. **Debt Ratio**: Measures the proportion of total assets financed with current plus long-term liabilities:
   $$\text{Debt Ratio} = \frac{\text{Total Liabilities}}{\text{Total Assets}}$$
   - **H. J. Boswell, Inc. (2016)**:
     $$\text{Debt Ratio} = \frac{\$1,059.75\text{m}}{\$1,971\text{m}} = 53.80\%$$
   - **Interpretation**: Boswell finances $53.80\%$ of its assets with debt, significantly higher than the peer group average of $35\%$, indicating greater financial leverage and risk.

2. **Times Interest Earned (TIE) Ratio**: Measures the firm's ability to service its debt interest obligations from operating income:
   $$\text{Times Interest Earned} = \frac{\text{Net Operating Income (EBIT)}}{\text{Interest Expense}}$$
   - **H. J. Boswell, Inc. (2016)**:
     $$\text{TIE} = \frac{\$382.5\text{m}}{\$67.5\text{m}} = 5.67\text{ times}$$
   - **Interpretation**: Interest consumes $1/5.67 = 17.7\%$ of operating income, meaning operating earnings could shrink by **$82.3\%$** before the firm would be unable to cover its interest payments.

3. **Debt-to-Equity Ratio**: Measures dollars of debt financing for every dollar of equity financing:
   $$\text{Debt-to-Equity Ratio} = \frac{\text{Total Debt}}{\text{Total Equity}}$$

4. **Equity Multiplier Ratio**: Measures dollars of total assets on the balance sheet for every dollar of equity financing:
   $$\text{Equity Multiplier} = \frac{\text{Total Assets}}{\text{Total Equity}} = \frac{\text{Total Assets}}{\text{Common Stockholders' Equity}}$$

> [!tip] Extra Notes: Algebraic Identity Linking Capital Structure Ratios
> All three leverage measures are mathematically equivalent transformations of one another:
> $$\text{Equity Multiplier} = \frac{1}{1 - \text{Debt Ratio}} = \text{Debt-to-Equity Ratio} + 1$$
> For Boswell: $\text{Equity Multiplier} = \frac{1}{1 - 0.538} \approx 2.16$. As a firm increases its debt ratio, its equity multiplier rises, amplifying both returns and losses to equity holders.

---

## 5.6 Asset Management Efficiency Ratios

Also called **turnover ratios**, asset management efficiency ratios measure how effectively management uses its assets to generate sales.

1. **Total Asset Turnover Ratio (TATO)**: Sales generated per dollar invested in total assets:
   $$\text{Total Asset Turnover} = \frac{\text{Sales}}{\text{Total Assets}}$$
   - **H. J. Boswell, Inc. (2016)**:
     $$\text{TATO} = \frac{\$2,700\text{m}}{\$1,971\text{m}} = 1.37\text{ times} \quad (\text{Peer Group} = 1.15\text{ times})$$

2. **Fixed Asset Turnover Ratio**: Efficiency in utilizing fixed assets (property, plant, and equipment):
   $$\text{Fixed Asset Turnover} = \frac{\text{Sales}}{\text{Net Plant and Equipment}}$$
   - **H. J. Boswell, Inc. (2016)**:
     $$\text{Fixed Asset Turnover} = \frac{\$2,700\text{m}}{\$1,327\text{m}} = 2.03\text{ times} \quad (\text{Peer Group} = 1.75\text{ times})$$

### 5.6.1 Asset Utilization Efficiency Summary (H. J. Boswell, Inc.)

| Asset Utilization Efficiency Metric | H. J. Boswell | Peer Group | Assessment |
| :--- | :---: | :---: | :---: |
| Total asset turnover | $1.37$ | $1.15$ | **Good** |
| Fixed asset turnover | $2.03$ | $1.75$ | **Good** |
| Receivables turnover | $16.67$ | $14.60$ | **Good** |
| Inventory turnover | $5.36$ | $7.00$ | **Poor** |

Overall, Boswell's management utilizes total assets efficiently, with inventory turnover standing out as the primary operational weakness.

---

## 5.7 Profitability Ratios & The DuPont Analysis

Profitability is governed by two fundamental determinants:
1. **Cost Control**: How well the firm controls costs relative to each dollar of sales (profit margins).
2. **Efficiency of Asset Utilization**: How effectively the firm uses its assets to generate sales (asset turnover).

### 5.7.1 Cost Control Ratios (Profit Margins)

1. **Gross Profit Margin**:
   $$\text{Gross Profit Margin} = \frac{\text{Gross Profits}}{\text{Sales}}$$
   - **Boswell (2016)**: $\frac{\$675\text{m}}{\$2,700\text{m}} = 25.0\%$ ($\$0.75$ spent on COGS, $\$0.25$ retained as gross profit per sales dollar).

2. **Operating Profit Margin (OPM)**: Measures profit per dollar of sales after both COGS and operating expenses:
   $$\text{Operating Profit Margin (OPM)} = \frac{\text{Net Operating Income (EBIT)}}{\text{Sales}}$$
   - **Boswell (2016)**: $\frac{\$382.5\text{m}}{\$2,700\text{m}} = 14.2\%$ (lower than Peer Group average of $15.5\%$).

3. **Net Profit Margin (NPM)**: Measures income per dollar of sales after **all** expenses including interest and income taxes:
   $$\text{Net Profit Margin} = \frac{\text{Net Income}}{\text{Sales}}$$
   - **Boswell (2016)**: $\frac{\$204.75\text{m}}{\$2,700\text{m}} = 7.6\%$ (lower than Peer Group average of $10.2\%$).

### 5.7.2 Return on Invested Capital: OROA and ROA

1. **Operating Return on Assets (OROA)**: Summary measure of operating profitability combining cost control and asset efficiency:
   $$\text{Operating Return on Assets (OROA)} = \frac{\text{Net Operating Income (EBIT)}}{\text{Total Assets}}$$
   - **Boswell (2016)**: $\frac{\$382.5\text{m}}{\$1,971\text{m}} = 19.4\%$ (higher than Peer Group average of $17.8\%$).

   **Decomposing OROA**:
   $$\text{OROA} = \underbrace{\text{Operating Profit Margin (OPM)}}_{\text{Cost Control}} \times \underbrace{\text{Total Asset Turnover (TATO)}}_{\text{Asset Utilization}} = \left(\frac{\text{EBIT}}{\text{Sales}}\right) \times \left(\frac{\text{Sales}}{\text{Total Assets}}\right)$$

   | Firm | OROA | = | OPM | $\times$ | TATO |
   | :--- | :---: | :---: | :---: | :---: | :---: |
   | **H. J. Boswell** | $19.4\%$ | = | $14.2\%$ | $\times$ | $1.37$ |
   | **Peer Group** | $17.8\%$ | = | $15.5\%$ | $\times$ | $1.15$ |

   - **Diagnostic Observations**: Boswell's OROA beats peers ($19.4\%$ vs. $17.8\%$) because its superior **Total Asset Turnover** ($1.37$ vs. $1.15$) more than offsets its weaker **Operating Profit Margin** ($14.2\%$ vs. $15.5\%$).
   - **Actionable Recommendations**:
     1. **Reduce costs**: Investigate COGS and operating expenses for cost-reduction opportunities to improve OPM.
     2. **Reduce inventories**: Investigate ways to slim down inventory balances to improve inventory turnover and liquidity.

2. **Return on Assets (ROA)**: Measures overall return on the firm's assets **inclusive of financial leverage (interest) and taxes**:
   $$\text{Return on Assets (ROA)} = \frac{\text{Net Income Available to Common Stockholders}}{\text{Total Assets}}$$

### 5.7.3 Return on Equity (ROE) & The DuPont Decomposition

**Return on Equity (ROE)** measures the accounting return earned on common stockholders' investment. High ROE is generally positive, **unless** it is driven artificially by excessive financial leverage.

$$\text{Return on Equity (ROE)} = \frac{\text{Net Income}}{\text{Common Equity}}$$

- **H. J. Boswell, Inc. (2016)**:
  $$\text{ROE} = \frac{\$204.75\text{m}}{\$911.25\text{m}} = 22.5\% \quad (\text{Peer Group Average} = 18.0\%)$$

#### The 3-Factor DuPont Identity

The **DuPont Method** decomposes ROE into three distinct operational and financial levers:

$$\text{ROE} = \text{Profitability} \times \text{Efficiency} \times \text{Equity Multiplier}$$
$$\text{ROE} = \text{Net Profit Margin} \times \text{Total Asset Turnover} \times \text{Equity Multiplier}$$
$$\text{ROE} = \left(\frac{\text{Net Income}}{\text{Sales}}\right) \times \left(\frac{\text{Sales}}{\text{Total Assets}}\right) \times \left(\frac{1}{1 - \text{Debt Ratio}}\right)$$

| Firm | ROE | = | Net Profit Margin | $\times$ | Total Asset Turnover | $\times$ | Equity Multiplier |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **H. J. Boswell, Inc.** | $22.5\%$ | = | $7.6\%$ | $\times$ | $1.37$ | $\times$ | $2.16$ |
| **Peer-Group Averages** | $18.0\%$ | = | $10.2\%$ | $\times$ | $1.15$ | $\times$ | $1.54$ |

> [!note] Diagnostic Insight from Boswell's DuPont Analysis
> Boswell's ROE ($22.5\%$) exceeds the peer group ($18.0\%$) **despite** having a significantly lower Net Profit Margin ($7.6\%$ vs. $10.2\%$). The outperformance is driven by two factors: higher asset efficiency ($1.37$ vs. $1.15$) and substantially higher financial leverage (Equity Multiplier of $2.16$ vs. $1.54$).

#### Expanded DuPont Tree for H. J. Boswell, Inc. (2016)

```mermaid
flowchart TD
    ROE["Return on Equity<br/>22.5%"]
    ROE --> NPM["Net Profit Margin<br/>7.6%"]
    ROE --> TATO["Total Asset Turnover<br/>1.37"]
    ROE --> EM["Equity Multiplier<br/>2.16"]

    NPM -->|"divided by"| NI["Net Income<br/>USD 204.75m"]
    NPM -->|"denominator"| Sales1["Sales<br/>USD 2,700m"]

    NI -->|"Sales minus Total Costs"| Sales2["Sales<br/>USD 2,700m"]
    NI -->|"subtracted from Sales"| TC["Total Costs<br/>USD 2,495.25m"]

    TC --> COGS["Cost of Goods Sold: USD 2,025m"]
    TC --> OpEx["Operating Expenses: USD 292.50m"]
    TC --> Int["Interest Expense: USD 67.50m"]
    TC --> Tax["Income Taxes: USD 110.25m"]

    TATO -->|"numerator"| Sales3["Sales<br/>USD 2,700m"]
    TATO -->|"divided by"| TA["Total Assets<br/>USD 1,971m"]

    TA -->|"plus"| FA["Fixed Assets<br/>USD 1,327.50m"]
    TA -->|"plus"| CA["Current Assets<br/>USD 643.50m"]

    CA --> Cash["Cash: USD 90m"]
    CA --> AR["Accounts Receivable: USD 162m"]
    CA --> Inv["Inventory: USD 378m"]
    CA --> Oth["Other Current Assets: USD 13.50m"]
```

---

## 5.8 Market Value Ratios

Market value ratios evaluate how investors in the stock market price the firm's shares relative to its accounting earnings and book equity.

1. **Price-Earnings (P/E) Ratio**: Indicates how much investors are willing to pay for $\$1.00$ of reported earnings:
   $$\text{EPS} = \frac{\text{Net Income}}{\text{Number of Common Shares Outstanding}}$$
   $$\text{Price-Earnings (P/E) Ratio} = \frac{\text{Market Price per Share}}{\text{Earnings per Share (EPS)}}$$
   - **H. J. Boswell, Inc. (2016)**:
     $$\text{P/E Ratio} = \frac{\$32.00}{\$2.28} = 14.07\text{ times}$$

2. **Market-to-Book Ratio**: Measures the relationship between the stock's market value and the accumulated historical equity investment (book value per share):
   $$\text{Market-to-Book Ratio} = \frac{\text{Market Price per Share}}{\text{Book Value per Share}} = \frac{\text{Market Price per Share}}{\text{Common Shareholders' Equity} / \text{Common Shares Outstanding}}$$
   - **H. J. Boswell, Inc. (2016)**:
     $$\text{Market-to-Book Ratio} = \frac{\$32.00}{\$911.25\text{m} / 90\text{m}} = \frac{\$32.00}{\$10.13} = 3.16\times \quad (\text{Peer Firm} = 2.7\times)$$

3. **Dividend Payout Ratio**: Measures the fraction of earnings distributed to common stockholders as cash dividends:
   $$\text{Dividend Payout Ratio} = \frac{\text{Common Stock Dividends}}{\text{Net Income Available to Common Stockholders}}$$

---

## 5.9 Selecting a Performance Benchmark

Two primary benchmarking approaches contextualize financial ratios:

1. **Trend Analysis (Time-Series Comparisons)**: Compares a firm's recent ratios with its own historical ratios across multiple years to detect whether performance is improving or deteriorating.
   - *Example (Home Depot vs. Lowe's Inventory Turnover, 2001–2015)*: Plotting both home-improvement retailers over 15 years reveals that **Home Depot (HD)** consistently sustained higher inventory turnover (~$5.45$ in 2001, dipping to ~$4.20$ in 2010, rebounding to ~$4.93$ by 2015) than **Lowe's (LOW)** (~$4.36$ in 2001, dipping to ~$3.73$ in 2009, ending near ~$4.07$ in 2015).

2. **Peer-Firm Comparisons (Cross-Sectional Comparisons)**: Compares the subject firm against a group of comparable companies in the same industry. Industry averages can be sourced from financial databases (e.g., **Compustat**) and public portals (e.g., **Yahoo Finance**, **Google Finance**).

### 5.9.1 Peer Comparison Case Study: The Gap, Inc. (2016)

| Financial Ratio | The Gap, Inc. | Industry Average |
| :--- | :---: | :---: |
| Price-earnings ratio | $10.52$ | $21.69$ |
| Market-to-book ratio | $3.21$ | $13.40$ |
| Gross margin | $39.63\%$ | $36.98\%$ |
| Net profit margin | $5.82\%$ | $6.61\%$ |
| Operating profit margin | $9.65\%$ | $11.88\%$ |
| Return on equity | $36.15\%$ | $46.22\%$ |
| Debt ratio | $65.94\%$ | $39.39\%$ |
| Current ratio | $1.57$ | $1.62$ |
| Total assets turnover ratio | $2.11$ | $1.87$ |
| Inventory turnover ratio | $5.38$ | $4.69$ |

---

## 5.10 Limitations of Ratio Analysis

Financial ratios are powerful diagnostic tools, but analysts must recognize **seven key limitations**:
1. **Benchmark Selection Difficulty**: Picking a truly comparable industry benchmark can be difficult (especially for diversified conglomerates).
2. **Unrepresentative Averages**: Published peer-group or industry averages are not always representative of the specific firm being analyzed.
3. **Average Does Not Equal Ideal**: An industry average is not necessarily a desirable performance target or norm.
4. **Divergent Accounting Practices**: Accounting policies (e.g., depreciation methods, inventory valuation such as FIFO vs. LIFO) differ widely across firms, distorting ratio comparisons.
5. **Seasonality**: Many firms experience strong seasonal fluctuations in sales, receivables, and inventory; year-end snapshots may not reflect average annual conditions.
6. **Clues, Not Conclusions**: Financial ratios merely offer diagnostic clues that highlight areas requiring deeper managerial or forensic investigation.
7. **Garbage In, Garbage Out**: The results of financial analysis are no better than the underlying quality and integrity of the financial statements.


---

# Chapter 6: Time Value of Money & Capital Budgeting

## 6.1 The Role of Time Value in Finance

> [!info] Definition: Time Value of Money (TVM)
> The **Time Value of Money** refers to the fundamental financial principle that a dollar received **sooner** is worth more than a dollar received **later**, because money received today can be invested immediately to earn a positive rate of return.

### 6.1.1 Future Value vs. Present Value & Timelines

Suppose a firm can spend $\$15,000$ today ($t = 0$) on an investment that produces $\$17,000$ in nominal cash inflows spread over the next five years:

| Year | 0 | 1 | 2 | 3 | 4 | 5 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Cash Flow** | $-\$15,000$ | $\$3,000$ | $\$5,000$ | $\$4,000$ | $\$3,000$ | $\$2,000$ |

Simply summing nominal inflows ($\$17,000 > \$15,000$) is **insufficient** to judge whether the investment is wise because cash flows occurring at different points in time cannot be directly compared without adjusting for the time value of money.

- **Timeline**: A horizontal line with time zero ($t = 0$) at the leftmost end and future periods marked from left to right, used to visualize the magnitude and timing of cash flows.
- **Compounding**: Moving cash flows **forward** in time ($t = 0 \to t = n$) to find their **Future Value (FV)** at the end of an investment's life.
- **Discounting**: Moving cash flows **backward** in time ($t = n \to t = 0$) to find their **Present Value (PV)** at time zero.

```mermaid
flowchart LR
    T0["Time 0<br/>Present Value (PV)"]
    T1["Year 1"]
    T2["Year 2"]
    Tn["Year n<br/>Future Value (FV)"]

    T0 -->|"Compounding: multiply by (1 + r)^n"| Tn
    Tn -.->|"Discounting: divide by (1 + r)^n"| T0
    T0 --- T1 --- T2 --- Tn
```

### 6.1.2 Basic Patterns of Cash Flow

1. **Single Amount**: A single lump-sum amount either currently held or expected at some future date.
2. **Annuity**: A level (equal) periodic stream of cash flows over a specified time period.
3. **Mixed Stream**: A stream of unequal periodic cash flows that reflects no particular pattern (not an annuity).

---

## 6.2 Single Amounts

### 6.2.1 Future Value of a Single Amount

- **Future Value ($FV_n$)**: The value on some future date of money invested today.
- **Principal ($PV_0$)**: The initial amount of money on which interest is paid.
- **Compound Interest**: Interest earned on a given deposit that becomes part of the principal at the end of a specified period, thereby earning "interest on interest" in subsequent periods.

$$FV_n = PV_0 \times (1 + r)^n$$

where:
- $FV_n$ = future value after $n$ periods
- $PV_0$ = initial principal (present value at $t = 0$)
- $r$ = interest rate per period
- $n$ = number of compounding periods (typically years)

> [!example] Worked Example: Future Value of a Single Amount (Jane Farber)
> Jane Farber deposits $\$800$ in a savings account paying $3\%$ interest compounded annually for $5$ years ($PV_0 = \$800$, $r = 0.03$, $n = 5$):
> $$FV_5 = \$800 \times (1 + 0.03)^5 = \$800 \times 1.15927 = \$927.42$$
> **Financial Calculator Inputs**: `P/Y = 1`, `N = 5`, `I/Y = 3`, `PV = -800`, `PMT = 0` $\implies$ `CPT FV = 927.42`.
> *(Note: Outflows are entered as negative values so the calculator returns inflows as positive values.)*

**Graphical Behavior of Future Value**:
1. The **higher** the interest rate per period ($r$), the **higher** the future value (exponential growth diverges sharply at higher rates).
2. The **longer** the money remains invested ($n$), the **higher** the future value.

### 6.2.2 Present Value of a Single Amount

- **Present Value ($PV_0$)**: The value in today's dollars of a future cash flow.
- **Discounting Cash Flows**: The inverse process of compounding interest.

$$PV_0 = \frac{FV_n}{(1 + r)^n}$$

> [!example] Worked Example: Present Value of a Single Amount (Pam Valenti)
> Pam Valenti can receive $\$1,700$ in $8$ years, with an opportunity cost (required return) of $4\%$ ($FV_8 = \$1,700$, $r = 0.04$, $n = 8$):
> $$PV_0 = \frac{\$1,700}{(1 + 0.04)^8} = \frac{\$1,700}{1.36857} = \$1,242.17$$
> **Financial Calculator Inputs**: `N = 8`, `I/Y = 4`, `FV = 1700`, `PMT = 0` $\implies$ `CPT PV = -1,242.17` (negative sign indicates the maximum cash outflow Pam should pay today).

**Graphical Behavior of Present Value**:
1. The **higher** the discount rate ($r$), the **lower** the present value.
2. The **longer** the waiting period ($n$), the **lower** the present value.

---

## 6.3 Annuities and Perpetuities

### 6.3.1 Ordinary Annuity vs. Annuity Due

- **Ordinary Annuity**: Cash flows occur at the **end** of each period ($t = 1, 2, \dots, n$).
- **Annuity Due**: Cash flows occur at the **beginning** of each period ($t = 0, 1, \dots, n - 1$).

| End of Year | Annuity A (Ordinary Annuity) | Annuity B (Annuity Due) |
| :---: | :---: | :---: |
| 0 | $\$0$ | $\$1,000$ |
| 1 | $\$1,000$ | $\$1,000$ |
| 2 | $\$1,000$ | $\$1,000$ |
| 3 | $\$1,000$ | $\$1,000$ |
| 4 | $\$1,000$ | $\$1,000$ |
| 5 | $\$1,000$ | $\$0$ |
| **Total Nominal Cash Flows** | **$\$5,000$** | **$\$5,000$** |

> [!important] Fundamental Annuity Dominance Rule
> Because every cash flow in an **annuity due** arrives **one period earlier** than in an otherwise identical ordinary annuity, each cash flow compounds for one extra period (or is discounted for one fewer period). Therefore, **both the present value and the future value of an annuity due are always strictly greater** than those of an identical ordinary annuity (by a factor of $(1 + r)$).

### 6.3.2 Future Value of an Ordinary Annuity

$$FV_n = CF_1 \times \left[ \frac{(1 + r)^n - 1}{r} \right]$$

> [!example] Worked Example: FV of an Ordinary Annuity (Fran Abrams — Annuity A)
> Fran deposits $\$1,000$ at the **end** of each year for $5$ years at $7\%$ annual interest. The first deposit earns interest for $4$ years, the second for $3$ years, and the fifth for $0$ years:
> $$FV_5 = \$1,000 \times \left[ \frac{(1 + 0.07)^5 - 1}{0.07} \right] = \$5,750.74$$
> **Financial Calculator Inputs (END mode)**: `N = 5`, `I/Y = 7`, `PMT = -1000`, `PV = 0` $\implies$ `CPT FV = 5,750.74`.

### 6.3.3 Present Value of an Ordinary Annuity

$$PV_0 = \left(\frac{CF_1}{r}\right) \times \left[ 1 - \frac{1}{(1 + r)^n} \right]$$

> [!example] Worked Example: PV of an Ordinary Annuity (Braden Company)
> Braden Company receives $\$700$ at the **end** of each year for $5$ years, discounted at $4\%$:
> $$PV_0 = \left(\frac{\$700}{0.04}\right) \times \left[ 1 - \frac{1}{(1.04)^5} \right] = \$3,116.28$$
>
> **Long Method Verification (Discounting Each Individual Cash Flow)**:
>
> | Year ($t$) | Cash Flow | Discounting Calculation | Present Value |
> | :---: | :---: | :--- | :---: |
> | 1 | $\$700$ | $\$700 / (1.04)^1$ | $\$673.08$ |
> | 2 | $\$700$ | $\$700 / (1.04)^2$ | $\$647.19$ |
> | 3 | $\$700$ | $\$700 / (1.04)^3$ | $\$622.30$ |
> | 4 | $\$700$ | $\$700 / (1.04)^4$ | $\$598.36$ |
> | 5 | $\$700$ | $\$700 / (1.04)^5$ | $\$575.35$ |
> | **Total** | **$\$3,500$** | | **$\$3,116.28$** |
>
> **Financial Calculator Inputs (END mode)**: `N = 5`, `I/Y = 4`, `PMT = 700`, `FV = 0` $\implies$ `CPT PV = -3,116.28`.

### 6.3.4 Future Value of an Annuity Due

$$FV_n = CF_0 \times \left[ \frac{(1 + r)^n - 1}{r} \right] \times (1 + r)$$

> [!example] Worked Example: FV of an Annuity Due (Fran Abrams — Annuity B)
> Fran deposits $\$1,000$ at the **beginning** of each year for $5$ years at $7\%$:
> $$FV_5 = \$1,000 \times \left[ \frac{(1.07)^5 - 1}{0.07} \right] \times (1.07) = \$5,750.74 \times 1.07 = \$6,153.29$$
> **Financial Calculator**: Switch to **BGN** mode (`2ND [BGN] 2ND [SET]`), enter `N = 5`, `I/Y = 7`, `PMT = -1000`, `PV = 0` $\implies$ `CPT FV = 6,153.29`. Always switch back to **END** mode afterward.

### 6.3.5 Present Value of an Annuity Due

$$PV_0 = \left(\frac{CF_0}{r}\right) \times \left[ 1 - \frac{1}{(1 + r)^n} \right] \times (1 + r)$$

> [!example] Worked Example: PV of an Annuity Due (Braden Company)
> If Braden's $\$700$ annual cash inflows occur at the **start** of each year for $5$ years at $4\%$:
> $$PV_0 = \$3,116.28 \times (1 + 0.04) = \$3,240.93$$
> **Financial Calculator (BGN mode)**: `N = 5`, `I/Y = 4`, `PMT = 700`, `FV = 0` $\implies$ `CPT PV = -3,240.93`.

### 6.3.6 Present Value of a Perpetuity

> [!info] Definition: Perpetuity
> A **perpetuity** is an annuity with an **infinite life**, providing a constant periodic cash flow forever.

$$PV_0 = \frac{CF_1}{r}$$

> [!example] Worked Example: Endowed Chair Perpetuity (Ross Clark)
> Ross Clark wishes to endow a university chair requiring $\$400,000$ per year forever starting in one year, invested at $5\%$:
> $$PV_0 = \frac{\$400,000}{0.05} = \$8,000,000$$
> Earning $5\%$ annually on $\$8,000,000$ generates exactly $\$400,000$ each year in perpetuity without ever depleting the original $\$8,000,000$ principal.

---

## 6.4 Mixed Streams of Cash Flows

### 6.4.1 Future Value of a Mixed Stream

Compute the future value of **each individual cash flow** to the target future date and sum them:

$$FV_n = \sum_{t=1}^{n} CF_t \times (1 + r)^{n - t}$$

> [!example] Worked Example: FV of a Mixed Stream (Shrell Industries)
> Shrell Industries expects the following end-of-year cash flows invested immediately at $8\%$ over $5$ years:
>
> | Year ($t$) | Cash Flow ($CF_t$) | Compounding Periods ($5 - t$) | Future Value at Year 5 |
> | :---: | :---: | :---: | :---: |
> | 0 | $\$0$ | — | $\$0.00$ |
> | 1 | $\$11,500$ | 4 | $\$11,500 \times (1.08)^4 = \$15,645.62$ |
> | 2 | $\$14,000$ | 3 | $\$14,000 \times (1.08)^3 = \$17,635.97$ |
> | 3 | $\$12,900$ | 2 | $\$12,900 \times (1.08)^2 = \$15,046.56$ |
> | 4 | $\$16,000$ | 1 | $\$16,000 \times (1.08)^1 = \$17,280.00$ |
> | 5 | $\$18,000$ | 0 | $\$18,000 \times (1.08)^0 = \$18,000.00$ |
> | **Total** | | | **$\$83,608.15$** |
>
> **Calculator Two-Step Shortcut**: Enter `CF0 = 0`, `C01 = 11500`, `C02 = 14000`, `C03 = 12900`, `C04 = 16000`, `C05 = 18000` in the `CF` register; compute `NPV` at `I = 8` $\implies PV = \$56,902.30$; then compound forward 5 years: $\$56,902.30 \times (1.08)^5 = \$83,608.15$.

### 6.4.2 Present Value of a Mixed Stream

Discount each individual cash flow back to time zero and sum them:

$$PV_0 = \sum_{t=1}^{n} \frac{CF_t}{(1 + r)^t}$$

> [!example] Worked Example: PV of a Mixed Stream (Frey Company)
> Frey Company expects the following end-of-year cash flows discounted at $9\%$:
>
> | Year ($t$) | Cash Flow ($CF_t$) | Present Value at $t = 0$ |
> | :---: | :---: | :---: |
> | 0 | $\$0$ | $\$0.00$ |
> | 1 | $\$400$ | $\$400 / (1.09)^1 = \$366.97$ |
> | 2 | $\$800$ | $\$800 / (1.09)^2 = \$673.34$ |
> | 3 | $\$500$ | $\$500 / (1.09)^3 = \$386.09$ |
> | 4 | $\$400$ | $\$400 / (1.09)^4 = \$283.37$ |
> | 5 | $\$300$ | $\$300 / (1.09)^5 = \$194.98$ |
> | **Total** | | **$\$1,904.76$** |
>
> **Calculator**: Enter `CF0 = 0`, `C01 = 400`, `C02 = 800`, `C03 = 500`, `C04 = 400`, `C05 = 300`; in `NPV` register enter `I = 9` $\implies$ `CPT NPV = 1,904.76`.

---

## 6.5 Compounding Interest More Frequently Than Annually

### 6.5.1 Intra-Year Compounding & General Equation

When interest compounds $m$ times per year (e.g., semiannually $m = 2$, quarterly $m = 4$, monthly $m = 12$, weekly $m = 52$, daily $m = 365$), the periodic interest rate is $r/m$ and the total number of compounding periods is $m \times n$:

$$FV_n = PV_0 \times \left(1 + \frac{r}{m}\right)^{m \times n}$$

> [!example] Worked Example: Intra-Year Compounding Comparison (Fred Moreno)
> Fred Moreno invests $\$100$ at an $8\%$ nominal annual interest rate for $2$ years ($24$ months):
> - **Annual ($m = 1$)**: $FV_2 = \$100 \times (1 + 0.08)^2 = \$116.64$
> - **Semiannual ($m = 2$, $4\%$ per 6 months over 4 periods)**:
>   $$FV_2 = \$100 \times \left(1 + \frac{0.08}{2}\right)^{2 \times 2} = \$100 \times (1.04)^4 = \$116.99$$
>   *(6 mos: $\$104.00$ $\to$ 12 mos: $\$108.16$ $\to$ 18 mos: $\$112.49$ $\to$ 24 mos: $\$116.99$)*
> - **Quarterly ($m = 4$, $2\%$ per 3 months over 8 periods)**:
>   $$FV_2 = \$100 \times \left(1 + \frac{0.08}{4}\right)^{4 \times 2} = \$100 \times (1.02)^8 = \$117.17$$
>   *(3 mos: $\$102.00$ $\to$ 6 mos: $\$104.04$ $\to$ 9 mos: $\$106.12$ $\to$ 12 mos: $\$108.24$ $\to$ 15 mos: $\$110.41$ $\to$ 18 mos: $\$112.62$ $\to$ 21 mos: $\$114.87$ $\to$ 24 mos: $\$117.17$)*
>
> | End of Year | Annual ($m = 1$) | Semiannual ($m = 2$) | Quarterly ($m = 4$) |
> | :---: | :---: | :---: | :---: |
> | Year 1 | $\$108.00$ | $\$108.16$ | $\$108.24$ |
> | Year 2 | $\$116.64$ | $\$116.99$ | $\$117.17$ |
>
> **Core Principle**: For any positive interest rate ($r > 0$) and any time horizon, **the more frequently interest compounds, the greater the accumulated future value**.

### 6.5.2 Nominal vs. Effective Annual Rates (EAR, APR, and APY)

- **Nominal (Stated) Annual Rate ($r$)**: The contractual annual rate of interest charged by a lender or promised by a borrower.
- **Effective (True) Annual Rate (EAR)**: The annual rate of interest **actually** paid or earned once intra-year compounding is accounted for:

$$\text{EAR} = \left(1 + \frac{r}{m}\right)^m - 1$$

> [!example] Worked Example: EAR for an 8% Nominal Rate
> - **Annual ($m = 1$)**: $\text{EAR} = (1 + 0.08/1)^1 - 1 = 8.00\%$
> - **Semiannual ($m = 2$)**: $\text{EAR} = (1 + 0.08/2)^2 - 1 = (1.04)^2 - 1 = 8.16\%$
> - **Quarterly ($m = 4$)**: $\text{EAR} = (1 + 0.08/4)^4 - 1 = (1.02)^4 - 1 = 8.24\%$

- **Annual Percentage Rate (APR)**: The **nominal** annual rate (periodic rate $\times$ periods per year) that lenders must disclose to consumers on credit cards and loans under *"truth-in-lending laws"*.
- **Annual Percentage Yield (APY)**: The **effective** annual rate (EAR) that banks must disclose to consumers on savings products under *"truth-in-savings laws"*.


---

## 6.6 Overview of Capital Budgeting

> [!info] Definition: Capital Budgeting & Capital Expenditure
> - **Capital Budgeting**: The process of evaluating and selecting long-term investments that are worth more than they cost and create wealth for investors.
> - **Capital Expenditure**: An outlay of funds that is expected to produce benefits over several years.

### 6.6.1 The Five-Step Capital Budgeting Process

```mermaid
flowchart LR
    S1["1: Proposal Generation<br/>(Ideas from all management levels)"]
    S2["2: Review & Analysis<br/>(Formal financial merit assessment)"]
    S3["3: Decision Making<br/>(Approval by dollar authority limits)"]
    S4["4: Implementation<br/>(Phased capital expenditures)"]
    S5["5: Follow-Up<br/>(Monitor actual vs. projected results)"]

    S1 --> S2 --> S3 --> S4 --> S5
    S5 -.->|"Expand, contract, or shut down"| S1
```

1. **Proposal Generation**: Managers at all organizational levels propose new investment projects.
2. **Review and Analysis**: Financial managers formally evaluate the financial merits of proposals; larger outlays receive stricter scrutiny.
3. **Decision Making**: Authority is delegated by dollar limits—senior executives or the Board of Directors authorize major expenditures, while mid-level managers approve routine, smaller outlays.
4. **Implementation**: Following approval, funds are spent and projects are executed (often in phased stages for large projects).
5. **Follow-Up**: Managers monitor post-implementation performance, comparing actual costs and benefits against original projections, and decide whether to expand, contract, or shut down underperforming projects.

### 6.6.2 Key Capital Budgeting Terminology

- **Independent Projects**: Projects whose cash flows are unrelated to one another; accepting or rejecting one does not affect the desirability of others.
- **Mutually Exclusive Projects**: Competing projects serving a similar function, where accepting one eliminates all others from consideration.
- **Unlimited Funds**: Financial situation in which the firm has sufficient internal or external capital to fund **all** attractive projects.
- **Capital Rationing**: Financial situation in which the firm has a **fixed** investment budget and multiple projects compete for limited funds.
- **Accept–Reject Decision**: Evaluating proposals against the firm's minimum acceptance criterion.

### 6.6.3 Master Case Study: Bennett Company's Projects A and B

Bennett Company, a medium-sized metal fabricator with a **10% cost of capital**, is evaluating two mutually exclusive projects:

| Period | Project A (Annuity) | Project B (Mixed Stream) |
| :---: | :---: | :---: |
| **Initial Investment ($t = 0$)** | $-\$420,000$ | $-\$450,000$ |
| Year 1 Cash Inflow | $\$140,000$ | $\$280,000$ |
| Year 2 Cash Inflow | $\$140,000$ | $\$120,000$ |
| Year 3 Cash Inflow | $\$140,000$ | $\$100,000$ |
| Year 4 Cash Inflow | $\$140,000$ | $\$100,000$ |
| Year 5 Cash Inflow | $\$140,000$ | $\$100,000$ |

---

## 6.7 Payback Period

> [!info] Definition: Payback Period
> The **Payback Period** is the exact length of time required for an investment to generate sufficient cumulative cash inflows to recoup its initial cash outlay.

**Decision Criteria**:
- **Accept** if $\text{Payback Period} < \text{Maximum Acceptable Payback Period}$.
- **Reject** if $\text{Payback Period} > \text{Maximum Acceptable Payback Period}$.

> [!example] Worked Example: Bennett Company Payback Periods
> - **Project A (Annuity)**:
>   $$\text{Payback}_A = \frac{\$420,000}{\$140,000/\text{yr}} = 3.0\text{ years}$$
> - **Project B (Mixed Stream)**:
>   - End of Year 1: $\$280,000$ recovered ($\$170,000$ remaining).
>   - End of Year 2: $\$280,000 + \$120,000 = \$400,000$ recovered ($\$50,000$ remaining).
>   - Year 3 inflow is $\$100,000$, so only $\$50,000 / \$100,000 = 0.5\text{ years}$ is needed:
>   $$\text{Payback}_B = 2 + \frac{\$50,000}{\$100,000} = 2.5\text{ years}$$
> - **Decision Sensitivity**: At a $2.75$-year cutoff, Bennett accepts B and rejects A. At a $2.25$-year cutoff, Bennett rejects both. Ranking favors B ($2.5 < 3.0$).

### 6.7.1 Critical Flaw of the Payback Method (DeYarman Enterprises)

The payback period **ignores both the time value of money and all cash flows occurring after the payback date**.

| Period | Project Gold | Project Silver |
| :---: | :---: | :---: |
| Initial Investment | $-\$50,000$ | $-\$50,000$ |
| Year 1 | $\$5,000$ | $\$40,000$ |
| Year 2 | $\$5,000$ | $\$2,000$ |
| Year 3 | $\$40,000$ | $\$8,000$ |
| Year 4 | $\$10,000$ | $\$10,000$ |
| Year 5 | $\$10,000$ | $\$10,000$ |
| **Payback Period** | **3 years** | **3 years** |

Both Gold and Silver have identical **3-year** payback periods, making them appear equally attractive under payback analysis. However, **Project Silver** returns $\$40,000$ in Year 1 (versus only $\$5,000$ for Gold). Because of the time value of money, any discounted cash flow tool rightly prefers **Silver** over **Gold**.

---

## 6.8 Net Present Value (NPV) and Profitability Index (PI)

### 6.8.1 Net Present Value (NPV)

**Net Present Value (NPV)** measures an investment's net wealth creation by subtracting the initial outlay from the present value of all future cash inflows discounted at the firm's cost of capital ($r$):

$$\text{NPV} = \sum_{t=1}^{n} \frac{CF_t}{(1 + r)^t} - CF_0$$

**Decision Criteria**:
- **Accept** if $\text{NPV} > \$0$ (project earns more than the cost of capital and increases the firm's market value by exactly the NPV amount).
- **Reject** if $\text{NPV} < \$0$ (project destroys shareholder wealth).

> [!example] Worked Example: Bennett Company NPVs ($r = 10\%$)
> - **Project A**:
>   $$\text{NPV}_A = -\$420,000 + \frac{\$140,000}{(1.10)^1} + \frac{\$140,000}{(1.10)^2} + \frac{\$140,000}{(1.10)^3} + \frac{\$140,000}{(1.10)^4} + \frac{\$140,000}{(1.10)^5}$$
>   $$\text{NPV}_A = \$530,710 - \$420,000 = \$110,710$$
>   *Calculator*: `CF0 = -420000`, `C01 = 140000`, `F01 = 5`, `I = 10` $\implies$ `CPT NPV = 110,710`.
> - **Project B**:
>   $$\text{NPV}_B = -\$450,000 + \frac{\$280,000}{(1.10)^1} + \frac{\$120,000}{(1.10)^2} + \frac{\$100,000}{(1.10)^3} + \frac{\$100,000}{(1.10)^4} + \frac{\$100,000}{(1.10)^5}$$
>   $$\text{NPV}_B = \$559,244 - \$450,000 = \$109,244$$
>   *Calculator*: `CF0 = -450000`, `C01 = 280000`, `C02 = 120000`, `C03 = 100000`, `F03 = 3`, `I = 10` $\implies$ `CPT NPV = 109,244`.
> - **Conclusion**: Both projects have positive NPVs and are acceptable independently, but if mutually exclusive, **Project A** is preferred ($\$110,710 > \$109,244$).

### 6.8.2 Profitability Index (PI)

A variation of NPV measuring present value of inflows per dollar of initial investment:

$$\text{PI} = \frac{\sum_{t=1}^{n} \frac{CF_t}{(1 + r)^t}}{|CF_0|}$$

- **Accept** if $\text{PI} > 1.0$ (mathematically equivalent to $\text{NPV} > \$0$).
- **Bennett Company**:
  $$\text{PI}_A = \frac{\$530,710}{\$420,000} = 1.26, \qquad \text{PI}_B = \frac{\$559,244}{\$450,000} = 1.24$$
- Both projects pass ($\text{PI} > 1.0$), and here both NPV and PI rank A over B. However, **NPV and PI can conflict in ranking** when mutually exclusive projects have very different initial investment scales.

---

## 6.9 Internal Rate of Return (IRR) and Modified IRR (MIRR)

### 6.9.1 Internal Rate of Return (IRR)

> [!info] Definition: Internal Rate of Return (IRR)
> The **IRR** is the exact discount rate that makes an investment's $\text{NPV} = \$0$ (equating the present value of inflows to the initial investment). It represents the compound annual rate of return the project earns.

$$\$0 = \sum_{t=1}^{n} \frac{CF_t}{(1 + \text{IRR})^t} - CF_0 \qquad \text{or generally:} \qquad \$0 = \sum_{t=0}^{n} \frac{CF_t}{(1 + \text{IRR})^t}$$

**Decision Criteria**:
- **Accept** if $\text{IRR} > \text{Cost of Capital } (r)$.
- **Reject** if $\text{IRR} < \text{Cost of Capital } (r)$.

> [!example] Worked Example 1: Bennett Company IRRs ($r = 10\%$)
> - **Project A**: Solving $0 = -\$420,000 + \sum_{t=1}^{5} \frac{\$140,000}{(1 + \text{IRR}_A)^t}$ by trial-and-error (at $15\%$, $\text{NPV} = \$49,302 > 0$, so IRR is higher) or calculator `CPT IRR` yields **$\text{IRR}_A = 19.9\% > 10.0\%$**.
> - **Project B**: Solving $0 = -\$450,000 + \frac{\$280,000}{(1+\text{IRR}_B)^1} + \frac{\$120,000}{(1+\text{IRR}_B)^2} + \sum_{t=3}^{5} \frac{\$100,000}{(1+\text{IRR}_B)^t}$ yields **$\text{IRR}_B = 21.7\% > 10.0\%$**.
> - Notice the **ranking conflict**: NPV prefers **Project A** ($\$110,710 > \$109,244$), whereas IRR prefers **Project B** ($21.7\% > 19.9\%$).

> [!example] Worked Example 2: Multi-Phase Cash Flows with Terminal Sale (Lorenzo Flores)
> Lorenzo considers an investment costing $\$7,500$ today ($CF_0 = -\$7,500$), yielding $\$500$/yr in Years 1–4, $\$700$/yr in Years 5–7, and $\$700 + \$9,000 = \$9,700$ in Year 8 (including liquidation proceeds). His required return is $9\%$:
> - Computing `CPT IRR` across $CF_0 \dots CF_8$ yields **$\text{IRR} = 9.54\% > 9.0\%$** $\implies$ **Accept**.

### 6.9.2 Modified Internal Rate of Return (MIRR)

When a project has non-conventional cash flows (e.g., negative cash flows occurring in later years), standard IRR can yield multiple solutions. **MIRR** resolves this by discounting all negative outflows to $t = 0$ and compounding all positive inflows to the terminal period $t = n$ at the cost of capital $r$:

$$\text{MIRR} = \left(\frac{\text{Terminal Value of Positive Inflows}}{\text{Present Value of Negative Outflows}}\right)^{1/n} - 1$$

> [!example] Worked Example: MIRR Calculation ($r = 15\%$, $n = 2$)
> Given outflows of $-\$93$ at $t = 0$ and $-\$160$ at $t = 2$, and an inflow of $+\$248$ at $t = 1$:
> $$\text{MIRR} = \left[\frac{\$248 \times (1 + 0.15)^1}{\$93 + \frac{\$160}{(1 + 0.15)^2}}\right]^{1/2} - 1 = \left(\frac{\$285.20}{\$213.98}\right)^{1/2} - 1 = 0.1545 = 15.45\%$$
> Because $\text{MIRR} = 15.45\% > 15.0\%$ cost of capital, the project is worth undertaking.

---

## 6.10 Comparing NPV and IRR Techniques

| Perspective | Assessment of NPV vs. IRR |
| :--- | :--- |
| **Theoretical View ("Gold Standard": NPV)** | 1. **Direct Wealth Measurement**: NPV measures the exact dollar wealth created (or destroyed) for shareholders.<br/>2. **Uniqueness**: NPV always produces a single, unambiguous answer, whereas non-conventional cash flows can produce **multiple IRRs**, making accept/reject decisions problematic. |
| **Practical View (Why Managers Love IRR)** | Financial managers use IRR as frequently as (or more than) NPV because executives naturally think in terms of **percentage rates of return** rather than abstract dollar figures. In practice, firms typically compute **both** NPV and IRR together to avoid suboptimal rankings. |


---

# Chapter 7: Cost-Volume-Profit (CVP) Analysis

## 7.1 Cost Behavior & Cost-Volume-Profit Relationships

**Cost-Volume-Profit (CVP) Analysis** examines how changes in costs, sales volume, and selling prices impact operating income. It answers strategic managerial questions such as:
- How much must we sell to earn a desired target operating income?
- How will income be affected if we reduce selling prices to boost sales volume?
- What happens to profitability if we expand production capacity?

### 7.1.1 Cost Behavior Classifications

1. **Fixed Costs (and Fixed Expenses)**:
   - **Total fixed costs** remain **constant** across wide ranges of activity (e.g., monthly basic telephone fee, factory rent).
   - **Fixed cost per unit** **decreases** as activity increases (fixed overhead is spread across more units).
2. **Variable Costs (and Variable Expenses)**:
   - **Total variable costs** increase **proportionally** as activity increases (e.g., long-distance call charges per minute, direct materials).
   - **Variable cost per unit** remains **constant** regardless of activity level.
3. **Semivariable (Mixed) Costs**:
   - Contain both a **fixed component** (incurred even at zero usage) and a **variable component** that increases linearly with usage (slope = unit variable cost).
   - *Example*: Monthly electric utility bill = fixed monthly service fee + variable charge per kilowatt-hour used.
   - *Step-Wise Semivariable Costs*: Total cost remains constant within a narrow activity band and jumps to a new higher tier at the next activity range.
4. **Curvilinear Costs & The Relevant Range**:
   - True economic cost functions are often curved (curvilinear). Within a limited operational band known as the **relevant range**, a straight-line approximation (constant unit variable cost and constant total fixed cost) closely approximates the curvilinear cost curve.

| Cost Dimension | Variable Costs | Fixed Costs |
| :--- | :--- | :--- |
| **Per Unit** | Remains the **same** even when activity level changes. | **Decreases** as activity level increases. |
| **In Total** | **Changes** proportionally as activity level changes. | Remains the **same** over wide ranges of activity. |

### 7.1.2 Economies of Scale

**Economies of scale** are most pronounced in capital-intensive industries with high fixed costs—such as **utility companies**, **oil refineries**, **steel mills**, **automobile plants**, and **airlines**—because higher output drastically lowers fixed cost per unit:

| Automobile Plant Monthly Fixed Costs | Cars Produced per Month | Fixed Cost per Unit |
| :---: | :---: | :---: |
| $\$8,400,000$ | $4,000$ | $\$2,100$ |
| $\$8,400,000$ | $6,000$ | $\$1,400$ |
| $\$8,400,000$ | $7,000$ | $\$1,200$ |

### 7.1.3 Graphical CVP Analysis

On a CVP graph (horizontal axis = Volume in Units; vertical axis = Costs and Revenue in Dollars):
1. **Total Revenue Line**: Starts at the origin $(0, 0)$ with slope equal to the **unit selling price ($P$)**.
2. **Total Fixed Cost Line**: Extends horizontally from the vertical axis at $y = \text{Fixed Costs}$.
3. **Total Cost Line**: Starts at the fixed-cost intercept on the vertical axis and rises with slope equal to the **unit variable cost ($V$)**.
4. **Break-Even Point**: The intersection of the Total Revenue and Total Cost lines. Volume below this intersection yields a **Loss**; volume above yields a **Profit**.

---

## 7.2 Break-Even Point, Target Income, and Margin of Safety

### 7.2.1 Contribution Margin & Break-Even Formulas

> [!info] Definition: Break-Even Point & Contribution Margin
> - **Break-Even Point**: The unique sales level (in units or dollars) at which total revenue equals total costs—the firm earns exactly **$\$0$ operating income** (neither profit nor loss).
> - **Contribution Margin (CM)**: The amount by which sales revenue exceeds variable costs ($\text{Sales} - \text{Variable Costs}$), available to first cover fixed costs and then generate operating income.

$$\text{Unit Contribution Margin (UCM)} = \text{Unit Sales Price} - \text{Variable Cost per Unit}$$
$$\text{Contribution Margin Ratio (CMR)} = \frac{\text{Unit Contribution Margin}}{\text{Unit Sales Price}} = \frac{\text{Sales} - \text{Total Variable Costs}}{\text{Sales}}$$
$$\text{Break-Even Point (Units)} = \frac{\text{Fixed Costs}}{\text{Contribution Margin per Unit}}$$
$$\text{Break-Even Point (Dollars)} = \frac{\text{Fixed Costs}}{\text{Contribution Margin Ratio}}$$

> [!example] Worked Example 1: SnowGlide Snowboards (Master Case)
> | Contribution Format Income Statement | Total (900 units) | Per Unit | % of Sales |
> | :--- | :---: | :---: | :---: |
> | Sales Revenue | $\$81,000$ | $\$90$ | $100\%$ |
> | Less: Variable costs | $\$32,400$ | $\$36$ | $40\%$ |
> | **Contribution margin** | **$\$48,600$** | **$\$54$** | **$60\%$** |
> | Less: Fixed costs | $\$37,800$ | | |
> | **Operating income** | **$\$10,800$** | | |
>
> - **Break-Even Units**: $\frac{\$37,800}{\$54/\text{unit}} = \mathbf{700\text{ units}}$
> - **Break-Even Sales Dollars**: $\frac{\$37,800}{60\%} = \mathbf{\$63,000}$

> [!example] Worked Example 2: ABC Co. (Product XYZ)
> Selling price $= \$5.00$, unit variable cost $= \$3.00$, fixed costs $= \$200,000$:
> - $\text{UCM} = \$5.00 - \$3.00 = \$2.00$; $\text{CMR} = \$2.00 / \$5.00 = 40\%$
> - **Break-Even Units**: $\$200,000 / \$2.00 = \mathbf{100,000\text{ units}}$
> - **Break-Even Dollars**: $\$200,000 / 0.40 = \mathbf{\$500,000}$

### 7.2.2 Target Operating Income

$$\text{Unit Sales for Target Income} = \frac{\text{Fixed Costs} + \text{Target Operating Income}}{\text{Contribution Margin per Unit}}$$
$$\text{Dollar Sales for Target Income} = \frac{\text{Fixed Costs} + \text{Target Operating Income}}{\text{Contribution Margin Ratio}}$$

- **SnowGlide** (Target monthly operating income $= \$5,400$):
  - Unit sales $= \frac{\$37,800 + \$5,400}{\$54} = \mathbf{800\text{ units/month}}$
  - Dollar sales $= \frac{\$37,800 + \$5,400}{60\%} = \mathbf{\$72,000/\text{month}}$
- **ABC Co.** (Target operating income $= \$40,000$):
  - Unit sales $= \frac{\$200,000 + \$40,000}{\$2.00} = \mathbf{120,000\text{ units}}$

### 7.2.3 Margin of Safety & Incremental Profit Analysis

- **Margin of Safety**: The cushion by which actual (or budgeted) sales can decline before reaching break-even:
  $$\text{Margin of Safety} = \text{Actual Sales} - \text{Break-Even Sales}$$
  *SnowGlide (at $\$72,000$ sales)*: $\$72,000 - \$63,000 = \mathbf{\$9,000}$.
- **Quick Operating Income Shortcut**:
  $$\text{Operating Income} = \text{Margin of Safety} \times \text{Contribution Margin Ratio}$$
  *SnowGlide*: $\$9,000 \times 60\% = \mathbf{\$5,400}$.
- **Change in Operating Income** (once break-even is exceeded, every additional dollar of contribution margin flows directly to operating income):
  $$\Delta \text{Operating Income} = \Delta \text{Sales Volume (Dollars)} \times \text{Contribution Margin Ratio}$$
  *SnowGlide (if sales rise by $\$5,000$)*: $\$5,000 \times 0.60 = \mathbf{+\$3,000}$.

---

## 7.3 Business Applications of CVP (SnowGlide Sensitivity Scenarios)

Starting from SnowGlide's baseline ($900$ boards, price $\$90$, variable cost $\$36$, fixed cost $\$37,800$, operating income $\$10,800$):

1. **Scenario 1 — Advertising Campaign**: Should SnowGlide spend $\$1,500$ more on advertising (fixed costs rise to $\$39,300$) to boost sales by $500$ boards (to $1,400$ boards)?
   - Sales $= 1,400 \times \$90 = \$126,000$; Variable costs $= 1,400 \times \$36 = \$50,400$; Contribution margin $= \$75,600$.
   - Less Fixed costs $(\$39,300)$ $\implies$ **Operating income $= \$36,300$** (a $+\$25,500$ gain $\implies$ **Yes**).

2. **Scenario 2 — Overtime Labor Impact**: If higher volume forces overtime that adds $\$1.80$/unit to direct labor (new variable cost $= \$37.80$, new $\text{UCM} = \$90.00 - \$37.80 = \$52.20$), how many units are needed to still hit $\$36,300$ operating income?
   $$\text{Projected Unit Sales} = \frac{\$39,300 + \$36,300}{\$52.20} = \mathbf{1,448\text{ units/month}}$$

3. **Scenario 3 — Conservative Volume + Price Adjustment**: If the VP of Sales projects only $+350$ units ($1,250$ total units) with the $\$1.80$ overtime cost, what selling price is required to earn $\$36,300$?
   $$1,250 = \frac{\$39,300 + \$36,300}{\text{Required UCM}} \implies \text{Required UCM} = \$60.48$$
   $$\text{Required Unit Selling Price} = \$60.48 + \$37.80 = \mathbf{\$98.28}$$

---

## 7.4 Multi-Product CVP (Sales Mix) & The High-Low Method

### 7.4.1 Sales Mix Analysis

**Sales Mix** is the relative proportion in which a company sells its different products. When multiple products have different contribution margin ratios, break-even analysis uses the **weighted-average contribution margin ratio**:

| Product | CM Ratio | $\times$ | % of Sales | Weighted CM Ratio |
| :--- | :---: | :---: | :---: | :---: |
| Snowboards | $60\%$ | $\times$ | $90\%$ | $54\%$ |
| Goggles | $80\%$ | $\times$ | $10\%$ | $8\%$ |
| **Average Contribution Margin Ratio** | | | **$100\%$** | **$62\%$** |

> [!tip] Improving Sales Mix Quality
> Because goggles carry a higher CM ratio ($80\%$) than snowboards ($60\%$), SnowGlide can raise its overall average CM ratio and profitability—even without increasing total sales dollars—by **shifting its sales mix toward higher-CM products**.

### 7.4.2 Separating Semivariable Costs: The High-Low Method

The **High-Low Method** estimates the variable and fixed components of a mixed cost using only the **highest** and **lowest** activity observations:

1. **Variable Cost per Unit**:
   $$v = \frac{\text{Cost at High Activity} - \text{Cost at Low Activity}}{\text{High Activity Units} - \text{Low Activity Units}} = \frac{\Delta \text{Cost}}{\Delta \text{Units}}$$
2. **Total Fixed Cost**:
   $$F = \text{Total Cost}_{\text{high}} - (v \times \text{Units}_{\text{high}})$$
3. **Total Cost Formula**:
   $$\text{Total Cost} = F + v \cdot x$$

> [!example] Worked Example 1: SnowGlide Maintenance Costs
> - High activity: $950$ units $\to \$25,280$; Low activity: $850$ units $\to \$25,040$ ($\Delta = 100$ units, $\Delta = \$240$).
> 1. $v = \$240 \div 100 = \mathbf{\$2.40\text{ per unit}}$
> 2. $F = \$25,280 - (\$2.40 \times 950) = \$25,280 - \$2,280 = \mathbf{\$23,000}$
> 3. **Cost Formula**: $\text{Total Cost} = \$23,000 + \$2.40x$

> [!example] Worked Example 2: Sales Commissions
> - High activity: $120,000$ units $\to \$14,000$; Low activity: $80,000$ units $\to \$10,000$ ($\Delta = 40,000$ units, $\Delta = \$4,000$).
> 1. Variable commission per unit: $\$4,000 \div 40,000 = \mathbf{\$0.10\text{ per unit}}$
> 2. Fixed commission: $\$14,000 - (\$0.10 \times 120,000) = \$14,000 - \$12,000 = \mathbf{\$2,000}$

---

## 7.5 CVP Assumptions, Formula Summary, and Governance

### 7.5.1 Core Assumptions Underlying CVP Analysis

1. **Linearity within the Relevant Range**:
   - Unit selling price remains constant.
   - Unit variable costs remain constant.
   - Total fixed costs remain constant.
2. **Constant Sales Mix**: In multi-product firms, the relative sales mix remains unchanged.
3. **Zero Inventory Change**: Production volume equals sales volume ($\text{Production} = \text{Sales}$).

### 7.5.2 Master Summary of CVP Relationships

| Measurement | Method of Computation |
| :--- | :--- |
| **Contribution Margin** | $\text{Sales Revenue} - \text{Total Variable Costs}$ |
| **Unit Contribution Margin** | $\text{Unit Sales Price} - \text{Variable Costs per Unit}$ |
| **Contribution Margin Ratio** | $\dfrac{\text{Unit Sales Price} - \text{Variable Costs per Unit}}{\text{Unit Sales Price}} \;\text{ or }\; \dfrac{\text{Sales} - \text{Total Variable Costs}}{\text{Sales}}$ |
| **Sales Volume (in units)** | $\dfrac{\text{Fixed Costs} + \text{Target Operating Income}}{\text{Unit Contribution Margin}}$ |
| **Sales Volume (in dollars)** | $\dfrac{\text{Fixed Costs} + \text{Target Operating Income}}{\text{Contribution Margin Ratio}}$ |
| **Margin of Safety** | $\text{Actual Sales Volume} - \text{Break-Even Sales Volume}$ |
| **Operating Income** | $\text{Margin of Safety} \times \text{Contribution Margin Ratio}$ |
| **Change in Operating Income** | $\text{Change in Sales Volume} \times \text{Contribution Margin Ratio}$ |

> [!note] Ethics, Fraud, and Corporate Governance (Sarbanes-Oxley Act)
> In industries characterized by massive fixed-cost equipment commitments (such as **airlines**), the **Sarbanes-Oxley Act (SOX)** requires public companies to disclose material changes in these fixed costs within **four business days** after they occur.


---

# Chapter 8: Job Costing

## 8.1 Cost Accounting Systems & Job Order Costing Overview

### 8.1.1 Role of Cost Accounting Systems

**Cost accounting systems** are the procedures and techniques used by management to accumulate, track, and allocate product and service costs to support strategic decisions:
- **Decision Support Functions**: Determining unit manufacturing costs, supporting planning and control functions, assessing operational efficiency and effectiveness, and delivering products/services to customers.
- **Management Control Functions**: Evaluating and rewarding employee performance, disclosing inventories and cost of goods sold (COGS) on financial statements, tracking resources consumed by products/services, and managing activities that consume resources.

### 8.1.2 Characteristics of Job Order Costing

**Job Order Costing** is used when an organization produces **large, unique, high-cost items** that are **built to order** rather than mass-produced, allowing many costs to be traced directly to each individual job.

- **Manufacturing Applications**: Special-order printing, building construction, custom furniture manufacturing.
- **Service Industry Applications**: Hospitals (patient treatment cases), law firms (client engagements).

```mermaid
flowchart LR
    Step1["1: Receive Orders<br/>from Customers"] --> Step2["2: Schedule Jobs"]
    Step2 --> Step3["3: Order Materials"]
    Step3 --> Step4["4: Begin Production"]
```

---

## 8.2 Predetermined Overhead Rates (POHR) & Cost Application

Every job accumulates three manufacturing cost elements:
1. **Direct Materials** — traced directly to each job via **Materials Requisition Forms**.
2. **Direct Labor** — traced directly to each job via **Employee Time Tickets**.
3. **Manufacturing Overhead (OH)** — applied to each job using a **Predetermined Overhead Rate (POHR)**.

### 8.2.1 Predetermined Overhead Rate (POHR) Formula

Because actual manufacturing overhead for a period is **not known until the end of the period**, managers compute a **predetermined overhead rate** *before* the period begins so total job costs can be estimated and billed promptly:

$$\text{POHR} = \frac{\text{Estimated Total Manufacturing Overhead Cost for the Coming Period}}{\text{Estimated Total Units in the Activity (Allocation) Base for the Coming Period}}$$

$$\text{Overhead Applied to Job} = \text{POHR} \times \text{Actual Activity}$$

- Ideally, the **activity base** is a **cost driver** that causes overhead (e.g., direct labor hours, direct labor cost, machine hours, or units produced).

> [!example] Worked Example: Compuline, Inc. POHR Calculation
> Compuline, Inc. applies overhead based on direct labor hours (DLH). Estimated annual overhead $= \$360,000$; estimated annual DLH $= 30,000$:
> $$\text{POHR} = \frac{\$360,000}{30,000\text{ DLH}} = \mathbf{\$12.00\text{ per DLH}}$$
> For every actual direct labor hour worked on a job, $\$12.00$ of manufacturing overhead is applied to that job.

---

## 8.3 The Job Cost Sheet

The **Job Cost Sheet** is the primary subsidiary ledger document used to track all direct materials, direct labor, and applied manufacturing overhead for a specific job.

### 8.3.1 Worked Example: Oak and Glass Furniture Co. — Job Cost Sheet 831

- **Product**: French Court Dining Tables | **Units**: 100 | **Date Started**: 1/03/11 | **Date Completed**: 1/21/11
- **POHR Basis**: $150\%$ of Direct Labor Cost

| Manufacturing Department | Direct Materials | Direct Labor Hours | Direct Labor Cost | Overhead Rate (POHR) | Overhead Applied |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Milling** | $\$10,000$ | $70$ | $\$14,000$ | $150\%$ | $\$21,000$ |
| **Finishing** | $\$15,000$ | $300$ | $\$6,000$ | $150\%$ | $\$9,000$ |
| **Total** | **$\$25,000$** | **$370$** | **$\$20,000$** | | **$\$30,000$** |

| Cost Summary (Job 831) | Total Cost | Unit Cost (100 Tables) |
| :--- | :---: | :---: |
| Direct materials used *(authorized via Materials Requisition Form)* | $\$25,000$ | $\$250$ |
| Direct labor *(accumulated via Employee Time Tickets)* | $\$20,000$ | $\$200$ |
| Manufacturing overhead applied *($150\% \times \$20,000$ DL cost)* | $\$30,000$ | $\$300$ |
| **Cost of Finished Goods Manufactured (100 tables)** | **$\$75,000$** | **$\$750$** |

---

## 8.4 Flow of Costs in Job Order Costing

```mermaid
flowchart LR
    MatInv["Materials Inventory<br/>(Purchases)"]
    Labor["Factory Labor<br/>(Time Tickets)"]
    OtherOH["Other Actual OH<br/>(Rent, Utilities, Depr.)"]

    WIP["Work in Process<br/>(Job Cost Sheets)"]
    MOH["Manufacturing Overhead<br/>(Actual Dr. vs. Applied Cr.)"]
    FG["Finished Goods<br/>Inventory"]
    COGS["Cost of Goods Sold<br/>(Income Statement)"]

    MatInv -->|"Direct Materials (Requisition)"| WIP
    MatInv -->|"Indirect Materials"| MOH
    Labor -->|"Direct Labor"| WIP
    Labor -->|"Indirect Labor"| MOH
    OtherOH -->|"Actual OH Charges"| MOH

    MOH -->|"Overhead Applied (POHR x Actual Activity)"| WIP
    WIP -->|"Cost of Goods Manufactured"| FG
    FG -->|"Cost of Goods Sold"| COGS
    MOH -.->|"Close Over/Underapplied OH"| COGS
```

### 8.4.1 Ledger Account Mechanics

1. **Materials Inventory**: Debited for material purchases; credited when materials are requisitioned—**Direct Materials** flow to **Work in Process (WIP)**, while **Indirect Materials** flow to **Manufacturing Overhead**.
2. **Labor**: **Direct Labor** flows directly to **Work in Process (Job Cost Sheets)**; **Indirect Labor** flows to **Manufacturing Overhead**.
3. **Manufacturing Overhead Account**:
   - **Debit side**: Accumulates **Actual** overhead costs (indirect materials, indirect labor, factory utilities, factory depreciation, etc.).
   - **Credit side**: Records **Applied** overhead ($\text{POHR} \times \text{Actual Activity}$) transferred into **Work in Process**.
4. **Work in Process $\to$ Finished Goods $\to$ COGS**:
   - Completed jobs transfer their **Cost of Goods Manufactured (COGM)** out of WIP and into **Finished Goods**.
   - Sold units transfer their **Cost of Goods Sold (COGS)** out of Finished Goods to the **COGS** expense account.

---

## 8.5 Overapplied vs. Underapplied Overhead

Because overhead is applied using an estimated rate (POHR), at period-end **Actual Factory Overhead** rarely equals **Applied Factory Overhead**. The difference is closed to **Cost of Goods Sold**:

| Overhead Variance | Condition | Effect of Closing to Cost of Goods Sold |
| :--- | :--- | :--- |
| **Underapplied Overhead** | $\text{Applied OH} < \text{Actual OH}$ (debit balance remaining in MOH) | **INCREASE** Cost of Goods Sold (Debit COGS, Credit MOH) |
| **Overapplied Overhead** | $\text{Applied OH} > \text{Actual OH}$ (credit balance remaining in MOH) | **DECREASE** Cost of Goods Sold (Debit MOH, Credit COGS) |


---

# Chapter 9: Process Costing

## 9.1 Process Costing vs. Job Order Costing

### 9.1.1 Characteristics of Process Costing

**Process Costing** is used when an organization manufactures **small, identical, low-cost items** that are **mass-produced** in an automated, continuous production process where costs cannot be economically traced to individual units.

- **Typical Applications**: Petrochemical refineries, paint manufacturers, paper mills, beverage bottlers.

### 9.1.2 Comparison: Job Costing vs. Process Costing

| Feature | Job Order Costing | Process Costing |
| :--- | :--- | :--- |
| **Product Nature** | Large, unique, high-cost, built-to-order items | Small, identical, low-cost, mass-produced items |
| **WIP Account Structure** | Consists of individual **Jobs** (Job Cost Sheets) | Consists of specific **Processes / Departments** |
| **Cost Accumulation** | Direct Materials, Direct Labor, and Overhead traced/applied per **job** | Direct Materials and **Conversion Costs** (Direct Labor + Factory Overhead) accumulated per **process/department** |
| **Unit Cost Metric** | Cost per unit for each **job** | Cost per **equivalent unit** processed |
| **Shared Fundamentals** | Same objective (determine product cost); same inventory accounts (Raw Materials, WIP, Finished Goods); same overhead assignment method ($\text{POHR} \times \text{Actual Activity}$). | Same objective, same inventory accounts, and same predetermined overhead rate method. |

---

## 9.2 Physical Flows and Cost Flows Across Departments

In multi-stage continuous manufacturing (e.g., **Metal Products Inc.**), physical units and their accumulated costs flow sequentially from one processing department to the next until entering Finished Goods Inventory:

```mermaid
flowchart LR
    Cut["Cutting Department<br/>Cuts large sheet metal into small forms<br/>(Beg WIP + Started - End WIP)"]
    Asm["Assembly Department<br/>Machines/polishes forms, adds trim,<br/>dips forms in chemical bath"]
    Pkg["Packaging Department<br/>Dries forms, adds individual packaging,<br/>boxes forms for shipment"]
    FG["Finished Goods<br/>Inventory"]

    Inputs["Direct Materials Used,<br/>Direct Labor Used,<br/>Applied Overhead"]

    Inputs --> Cut
    Inputs --> Asm
    Inputs --> Pkg

    Cut -->|"Transferred Out<br/>(e.g., 10,000 units = USD 200,000)"| Asm
    Asm -->|"Transferred Out<br/>(8,000 units = USD 394,000)"| Pkg
    Pkg -->|"Transferred to Finished Goods"| FG
```

Each processing department maintains its own **Work in Process (WIP)** T-account:
- **Debits**: Beginning WIP + Costs Transferred In from the prior department + Current period Direct Materials, Direct Labor, and Applied Overhead.
- **Credits**: Costs Transferred Out to the next department (or to Finished Goods Inventory).
- **Ending Balance**: Ending WIP Inventory remaining in that department at period-end.

---

## 9.3 Equivalent Units of Production & Conversion Costs

> [!info] Definition: Equivalent Units & Conversion Costs
> - **Equivalent Units of Production (EUP)**: Expresses a quantity of partially completed physical units as a smaller number of fully completed units (e.g., two half-full pitchers equal one full pitcher: $0.5 + 0.5 = 1.0$).
> - **Conversion Costs**: The combined costs required to convert direct materials into finished products:
>   $$\text{Conversion Costs} = \text{Direct Labor} + \text{Manufacturing Overhead}$$

$$\text{Cost per Equivalent Unit} = \frac{\text{Product Costs for the Period}}{\text{Equivalent Units for the Period}}$$

> [!example] Worked Example: PencilCo Equivalent Units & Unit Cost
> PencilCo started $15,000$ units, completed $10,000$ units, and left $5,000$ units in ending WIP at $30\%$ completion. Total production costs were $\$27,600$:
> 1. **Equivalent Units**: $10,000 + (5,000 \times 0.30) = \mathbf{11,500\text{ equivalent units}}$
> 2. **Cost per Equivalent Unit**: $\$27,600 \div 11,500 = \mathbf{\$2.40\text{ per equivalent unit}}$

### 9.3.1 Staged Completion: Materials vs. Conversion

Because direct materials and conversion costs are often added at different stages of production, **equivalent units must be computed separately for Materials and Conversion**:
- **Stage 1**: $40\%$ of Material added, $25\%$ of Conversion completed.
- **Stage 2**: Remaining $60\%$ of Material added ($100\%$ complete for Material), $+25\%$ of Conversion completed ($50\%$ complete for Conversion).
- **Stage 3**: Remaining $50\%$ of Conversion completed ($100\%$ complete for both Material and Conversion).

---

## 9.4 FIFO Process Costing Worked Example: Metal Products Inc. (Assembly Department, March)

**Given Data (March — Assembly Department)**:
- **Beginning WIP (March 1)**: $1,000$ units ($30\%$ complete for conversion; had already received Cut Materials from Cutting Dept., had not yet received Trim Materials or Step 2/3 conversion; carried-in cost $= \$29,500$).
- **Transferred In from Cutting Dept.**: $10,000$ units of cut materials (cost $= \$200,000$).
- **Additional March Costs**: Trim materials $= \$44,000$; Direct labor $= \$105,000$; Overhead $= \$147,500$ (Total Conversion $= \$252,500$).
- **Ending WIP (March 31)**: $3,000$ units ($100\%$ complete for Cut & Trim materials; $80\%$ complete for conversion).

### 9.4.1 Step 1: Units Started and Completed

| Physical Flow Reconciliation | Units |
| :--- | :---: |
| Beginning inventory, March 1 | $1,000$ |
| Add: Units started in March (transferred in from Cutting Dept.) | $10,000$ |
| **Total units in process** | **$11,000$** |
| Less: Ending inventory, March 31 | $(3,000)$ |
| **Units transferred to Packaging Department in March** | **$8,000$** |
| Less: Beginning inventory | $(1,000)$ |
| **Units started and completed in March** | **$7,000$** |

### 9.4.2 Step 2: Equivalent Units of Resource Inputs (FIFO)

| Resources Used To: | Cut Materials (Transferred In) | Trim Materials | Conversion |
| :--- | :---: | :---: | :---: |
| Finish beginning WIP ($1,000$ units: $0\%$ Cut, $100\%$ Trim, $70\%$ Conv.) | $0$ | $1,000$ | $700$ |
| Start and complete $7,000$ new units | $7,000$ | $7,000$ | $7,000$ |
| Start (but not complete) $3,000$ ending WIP ($100\%$ Cut/Trim, $80\%$ Conv.) | $3,000$ | $3,000$ | $2,400$ |
| **Total Equivalent Units of Input in March** | **$10,000$** | **$11,000$** | **$10,100$** |

### 9.4.3 Step 3: Cost per Equivalent Unit

- **Cut Materials**: $\$200,000 \div 10,000 = \mathbf{\$20.00}$
- **Trim Materials**: $\$44,000 \div 11,000 = \mathbf{\$4.00}$
- **Conversion**: $(\$105,000 + \$147,500) \div 10,100 = \$252,500 \div 10,100 = \mathbf{\$25.00}$
- **Total Cost per Fully Completed Unit**: $\$20 + \$4 + \$25 = \mathbf{\$49.00}$

### 9.4.4 Step 4: Cost Assignment & Transfer Journal Entry

| Costs to Account For | Amount | Costs Accounted For | Amount |
| :--- | :---: | :--- | :---: |
| Beginning WIP balance ($1,000$ units) | $\$29,500$ | **Transferred to Packaging ($8,000$ units):** | |
| Direct materials — Cut (from Cutting) | $\$200,000$ | (1) From Beg. WIP: Beg. balance | $\$29,500$ |
| Direct materials — Trim | $\$44,000$ | $\quad$ Trim ($1,000 \times \$4$) | $\$4,000$ |
| Direct labor | $\$105,000$ | $\quad$ Conversion ($700 \times \$25$) | $\$17,500$ |
| Manufacturing overhead | $\$147,500$ | (2) Started & completed ($7,000 \times \$49$) | $\$343,000$ |
| | | **Total Transferred Out ($8,000$ units)** | **$\$394,000$** |
| | | **Ending WIP ($3,000$ units):** | |
| | | $\quad$ Cut ($3,000 \times \$20$) | $\$60,000$ |
| | | $\quad$ Trim ($3,000 \times \$4$) | $\$12,000$ |
| | | $\quad$ Conversion ($2,400 \times \$25$) | $\$60,000$ |
| | | **Total Ending WIP ($3,000$ units)** | **$\$132,000$** |
| **Total Costs to Account For** | **$\$526,000$** | **Total Costs Accounted For** | **$\$526,000$** |

**Journal Entry to Transfer Completed Units from Assembly to Packaging**:
```text
Dr. Work in Process: Packaging          394,000
    Cr. Work in Process: Assembly               394,000
    (To transfer cost of completely processed units from Assembly to Packaging)
```

---

## 9.5 The Process Costing Production Report: RainTree Cola (Syrup Department, June)

A **Production Cost Report** summarizes a department's physical work completed, equivalent units, unit costs, and total cost assignment for a period (typically monthly).

**Given Data (June — Syrup Department)**:
- **Beginning WIP (June 1)**: $1,000$ gallons ($100\%$ complete for Direct Materials, $40\%$ complete for Conversion); carried-forward cost $= \$4,400$ ($\$4,000$ DM + $\$400$ Conversion).
- **Started in June**: $76,000$ gallons; **Transferred to Bottling**: $75,000$ gallons; **Ending WIP (June 30)**: $2,000$ gallons ($100\%$ DM, $20\%$ Conversion).
- **June Costs Incurred**: Direct Materials $= \$304,000$; Conversion $= \$75,000$ ($\$32,000$ Direct Labor + $\$43,000$ Manufacturing Overhead); Total June costs added $= \$379,000$.

### 9.5.1 Part I: Physical Flow (Gallons)

| Inputs | Gallons | Outputs | Gallons |
| :--- | :---: | :--- | :---: |
| Beginning WIP (June 1) | $1,000$ | Gallons completed & transferred | $75,000$ |
| Started in June | $76,000$ | Ending WIP (June 30) | $2,000$ |
| **Gallons to account for** | **$77,000$** | **Gallons accounted for** | **$77,000$** |

*(Units started and completed in June $= 75,000 - 1,000 = 74,000\text{ gallons}$.)*

### 9.5.2 Part II: Equivalent Units (FIFO)

| Equivalent Units Schedule | Direct Materials | Conversion |
| :--- | :---: | :---: |
| **Based on Monthly Input:** | | |
| Finish Beginning WIP ($1,000$ gal: $0\%$ DM, $60\%$ Conv.) | $0$ | $600$ |
| Start new units in June ($74,000$ completed + $2,000$ end WIP $\times 100\%$ DM / $20\%$ Conv.) | $76,000$ | $74,400$ |
| **Equivalent units of input** | **$76,000$** | **$75,000$** |
| **Based on Monthly Output (Reconciliation):** | | |
| Units transferred ($74,000$ DM; $600 + 74,000 = 74,600$ Conv.) | $74,000$ | $74,600$ |
| Ending WIP ($2,000 \times 100\%$ DM; $2,000 \times 20\%$ Conv.) | $2,000$ | $400$ |
| **Equivalent units of output** | **$76,000$** | **$75,000$** |

### 9.5.3 Part III: Cost per Equivalent Unit

| Calculation | Total Unit Cost | Direct Materials | Conversion Costs |
| :--- | :---: | :---: | :---: |
| Cost of input resources, June | | $\$304,000$ | $\$75,000$ |
| Equivalent units, June | | $\div\; 76,000$ | $\div\; 75,000$ |
| **Cost per equivalent unit, June** | **$\$5.00$** | **$\$4.00$** | **$\$1.00$** |

### 9.5.4 Part IV: Total Cost Assignment

| Cost Assignment Section | Total Costs | Direct Materials | Conversion Costs |
| :--- | :---: | :---: | :---: |
| **Costs to Account For:** | | | |
| Cost of beginning WIP, June 1 | $\$4,400$ | | |
| Cost added in June | $\$379,000$ | | |
| **Total cost to account for, June** | **$\$383,400$** | | |
| **Costs Accounted For:** | | | |
| *Cost of goods transferred in June:* | | | |
| Beginning WIP costs, June 1 | $\$4,400$ | $\$4,000$ *(1,000 × \$4)* | $\$400$ *(1,000 × 40% × \$1)* |
| Cost to complete beginning WIP | $\$600$ | $\$0$ | $\$600$ *(1,000 × 60% × \$1)* |
| Cost of units started and completed | $\$370,000$ | $\$296,000$ *(74,000 × \$4)* | $\$74,000$ *(74,000 × \$1)* |
| **Total cost transferred in June** | **$\$375,000$** | **$\$300,000$** | **$\$75,000$** |
| Add: Ending WIP, June 30 | $\$8,400$ | $\$8,000$ *(2,000 × \$4)* | $\$400$ *(2,000 × 20% × \$1)* |
| **Total cost accounted for in June** | **$\$383,400$** | **$\$308,000$** | **$\$75,400$** |

---

## 9.6 Evaluating Departmental Efficiency & Ethical Risks

### 9.6.1 Evaluating Departmental Efficiency

- **Isolate Departmental Costs**: Only costs **incurred within a department** should be evaluated when measuring that department's efficiency; **costs transferred in** from upstream departments must be excluded so upstream inefficiencies do not distort downstream evaluations.
- **Benchmarking**: Compare current-period unit costs (for materials and conversion) against **budgeted unit costs** or **prior-period unit costs**.

> [!warning] Ethics, Fraud, and Corporate Governance: Equivalent Unit Manipulation
> Intentionally **overstating the number of equivalent units** of production (e.g., inflating the estimated percentage of completion of ending WIP inventory):
> 1. **Understates** the cost per equivalent unit ($\text{Costs} \div \text{Inflated EUP}$),
> 2. **Understates** Cost of Goods Manufactured and Cost of Goods Sold (shifting more cost into Ending WIP Inventory on the Balance Sheet), and
> 3. Artificially **overstates** reported Net Income.
