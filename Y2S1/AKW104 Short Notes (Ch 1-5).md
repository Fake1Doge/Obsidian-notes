---
title: AKW104 Short Notes (Chapters 1-5)
course_code: AKW104
course_name: Accounting and Finance
course_type: free-module
classification: elective
semester: Y2S1
tags:
  - accounting
  - finance
  - free-module
  - short-notes
  - exam-prep
  - y2s1
aliases:
  - AKW104 Short Notes Ch 1-5
---

> [!note] Temporary Test Revision Sheet (Chapters 1-5)
> High-yield cheat sheet extracted from [[AKW104 Accounting and Finance]]. Safe to delete after your test without affecting the master note or knowledge bases.

---

# Chapter 1: Basic Accounting and the Recording Phase

> [!abstract] Source Section
> Full walkthrough & case study: [[AKW104 Accounting and Finance#Chapter 1: Basic Accounting & The Recording Phase of the Accounting Cycle|Chapter 1 Full Notes]]

## 1.1 The 8-Step Accounting Cycle

Repeated every fiscal period under the **Time Period (Periodicity) Assumption**:

1. **Journalize** transactions chronologically in the General Journal.
2. **Post** journal entries to individual ledger accounts in the General Ledger.
3. **Prepare Unadjusted Trial Balance** to verify $\sum \text{Debits} = \sum \text{Credits}$.
4. **Make End-of-Period Adjustments** (accruals, deferrals, depreciation).
5. **Prepare Adjusted Trial Balance**.
6. **Prepare Financial Statements** in order: Income Statement $\rightarrow$ Statement of Retained Earnings $\rightarrow$ Balance Sheet $\rightarrow$ Statement of Cash Flows.
7. **Journalize and Post Closing Entries** (reset temporary nominal accounts—revenues, expenses, dividends—to zero via Income Summary into Retained Earnings).
8. **Prepare After-Closing Trial Balance** (permanent/real accounts only).

## 1.2 Fundamental Equation and Debit-Credit Rules

$$\text{Assets} = \text{Liabilities} + \text{Owner's Equity}$$

> [!warning] Exam Trap: Debit vs. Credit Meaning
> **Debit (Dr.) strictly means LEFT** and **Credit (Cr.) strictly means RIGHT**. Neither inherently means "good/bad" or "increase/decrease"—direction depends on the account category.

| Account Classification | Normal Balance | To Increase (+) | To Decrease (−) | Statement |
| :--- | :---: | :---: | :---: | :--- |
| **Assets** | Debit | Debit | Credit | Balance Sheet |
| **Liabilities** | Credit | Credit | Debit | Balance Sheet |
| **Owner's Equity** | Credit | Credit | Debit | Balance Sheet |
| **Revenues** | Credit | Credit | Debit | Income Statement |
| **Expenses** | Debit | Debit | Credit | Income Statement |
| **Dividends / Drawings** | Debit | Debit | Credit | Retained Earnings |

## 1.3 Journal vs. Ledger and Key Account Distinctions

- **General Journal** (*Book of Original Entry*): Chronological record of transactions; debited accounts listed flush left, credited accounts indented below. A **compound journal entry** involves $>1$ debit and/or $>1$ credit, always preserving $\sum \text{Debits} = \sum \text{Credits}$.
- **General Ledger** (*Master Repository*): Groups transactions by account, indexed by the **Chart of Accounts** (`100s` Assets, `200s` Liabilities, `300s` Equity, `400s` Revenues, `500s` Expenses).
- **T-Account vs. Running Balance Ledger**: T-accounts are classroom scratchpads; ERP systems use 3/4-column **Running Balance** tables updating the net balance after every posting.
- **Accounts Payable vs. Notes Payable**:
  - **Accounts Payable**: Informal, unwritten short-term trade credit (e.g., Net 30), usually non-interest-bearing.
  - **Notes Payable**: Formal, legally binding written promissory note with a maturity date and explicit interest.

---

# Chapter 2: The Income Statement and GAAP Principles

> [!abstract] Source Section
> Full walkthrough & Boswell case study: [[AKW104 Accounting and Finance#Chapter 2: The Income Statement, GAAP Principles, and Profitability Analysis|Chapter 2 Full Notes]]

## 2.1 Four Mandatory Financial Statements

1. **Income Statement (P&L)**: Performance/profit over a **period of time**.
2. **Balance Sheet**: Financial position at a **specific point in time**.
3. **Statement of Cash Flows**: Cash inflows & outflows by activity over a **period of time**.
4. **Statement of Shareholders' Equity**: Reconciles changes in common stock, APIC, and retained earnings.

## 2.2 Core GAAP Accrual Principles

- **Revenue Recognition Principle**: Recognize revenue when **earned and realizable** (goods/services delivered), regardless of cash timing.
  - *Cash before delivery* $\rightarrow$ record **Unearned Revenue** (Liability).
  - *Delivery before cash* $\rightarrow$ record Revenue + **Accounts Receivable** (Asset).
- **Matching Principle**: Match expenses to the same period as the revenues they helped generate (e.g., **COGS** expensed when inventory is sold; **Depreciation** allocates fixed asset cost over useful life).
- **Earnings Management**: Executive bonuses/EPS targets create incentives to manipulate accruals/estimates; independent **CPA external audits** protect statement integrity.

## 2.3 Multi-Step Income Statement Flow

```mermaid
flowchart TD
    S["Sales / Revenues"] -->|"Less: COGS"| GP["Gross Profit"]
    GP -->|"Less: Operating Expenses (Selling, G&A, D&A)"| EBIT["Net Operating Income (EBIT)"]
    EBIT -->|"Less: Interest Expense"| EBT["Earnings Before Taxes (EBT)"]
    EBT -->|"Less: Income Taxes"| NI["Net Income"]
    NI -->|"Paid Out"| Div["Cash Dividends"]
    NI -->|"Reinvested"| RE["Addition to Retained Earnings"]
```

## 2.4 Key Formulas: Income Allocation and Margins

- **Net Income Distribution**:
  $$\text{Net Income} = \text{Dividends Paid} + \text{Addition to Retained Earnings}$$
- **Per-Share Metrics**:
  $$\text{EPS} = \frac{\text{Net Income}}{\text{Common Shares Outstanding}}, \qquad \text{DPS} = \frac{\text{Dividends Paid}}{\text{Common Shares Outstanding}}$$
- **Profitability Margins**:
  - $\text{Gross Profit Margin (GPM)} = \frac{\text{Gross Profit}}{\text{Sales}}$
  - $\text{Markup Percentage} = \frac{\text{Gross Profit}}{\text{COGS}}$
  - $\text{Operating Profit Margin (OPM)} = \frac{\text{EBIT}}{\text{Sales}}$
  - $\text{Net Profit Margin (NPM)} = \frac{\text{Net Income}}{\text{Sales}}$

---

# Chapter 3: The Balance Sheet, Asset Valuation, and Liquidity

> [!abstract] Source Section
> Full walkthrough & case studies: [[AKW104 Accounting and Finance#Chapter 3: The Balance Sheet, Asset Valuation, and Corporate Liquidity|Chapter 3 Full Notes]]

## 3.1 Balance Sheet Structure

$$\text{Stockholders' Equity} = \text{Total Assets} - \text{Total Liabilities}$$

- **Current Assets** ($\le 12$ months): Cash & cash equivalents ($\le 90$-day maturity), Accounts Receivable, Inventories (*Raw Materials*, *Work in Process*, *Finished Goods*), Prepaid Expenses.
- **Fixed / Long-Term Assets**:
  $$\text{Net PPE} = \text{Gross PPE} - \text{Accumulated Depreciation}$$
  *(Accumulated Depreciation is a **contra-asset** with a normal credit balance.)* Also includes Intangible Assets (patents, trademarks, goodwill).

## 3.2 Why Book Value Differs from Market Value

1. **Historical Cost Convention**: Assets are recorded at acquisition price; GAAP bars upward revaluation of PPE (exception: marketable securities use **Lower of Cost or Market**).
2. **Depreciation Arbitrariness**: Statutory/tax schedules rarely match true economic wear.
3. **Non-Capitalized Intangibles**: Internally created brands, IP, and human capital are omitted unless acquired externally.

## 3.3 Capital Structure: Liabilities and Equity

- **Current Liabilities** ($\le 12$ months): Accounts Payable, Accrued Expenses (unpaid wages/interest/taxes), Short-Term Notes Payable.
- **Long-Term Debt** ($> 12$ months): Multi-year loans, mortgages, corporate bonds.
- **Common Stockholders' Equity**:
  - **Common Stock (Par Value)**: Nominal statutory capital per share.
  - **Additional Paid-In Capital (APIC)**: $(\text{Issuance Price} - \text{Par Value}) \times \text{Shares Issued}$.
  - **Retained Earnings**:
    $$\text{Ending RE} = \text{Beginning RE} + \text{Net Income} - \text{Dividends}$$

| Dimension | Debt Financing (Creditors) | Equity Financing (Stockholders) |
| :--- | :--- | :--- |
| **Payment Obligation** | **Fixed & contractual** (default risk) | **Discretionary** (Board decides dividends) |
| **Liquidation Priority** | **Senior** (paid before equity) | **Residual** (limited liability) |
| **Maturity** | **Finite** maturity date | **Perpetual** (no maturity) |

## 3.4 Corporate Liquidity and Net Working Capital

$$\text{Net Working Capital (NWC)} = \text{Current Assets} - \text{Current Liabilities}$$

> [!tip] Key NWC Rule
> Using cash to pay off short-term debt reduces Current Assets and Current Liabilities by the **exact same amount**, leaving **NWC unchanged**.

---

# Chapter 4: Statement of Cash Flows and Articulation

> [!abstract] Source Section
> Full walkthrough & Boswell/Overnight cases: [[AKW104 Accounting and Finance#Chapter 4: The Statement of Cash Flows, Transactional Synthesis & Financial Articulation|Chapter 4 Full Notes]]

## 4.1 Accrual Earnings vs. Cash Flow

Accrual **Net Income $\ne$ Cash Flow**. A profitable firm can run out of cash if cash is trapped in Accounts Receivable or Inventory.

$$\Delta \text{Cash} = \text{Ending Cash} - \text{Beginning Cash} = \text{CFO} + \text{CFI} + \text{CFF}$$

| Account Type | Balance Sheet Change | Cash Flow Impact |
| :--- | :---: | :---: |
| **Asset** | Decrease ($\downarrow$) | **Source (+)** |
| **Asset** | Increase ($\uparrow$) | **Use (−)** |
| **Liability** | Increase ($\uparrow$) | **Source (+)** |
| **Liability** | Decrease ($\downarrow$) | **Use (−)** |
| **Equity** | Increase ($\uparrow$) | **Source (+)** |
| **Equity** | Decrease ($\downarrow$) | **Use (−)** |

## 4.2 Three Fundamental Cash Flow Activities

1. **Operating Activities (CFO — Indirect Method)**:
   - Start with **Net Income**
   - **Add back** non-cash expenses (Depreciation & Amortization)
   - **Subtract** $\uparrow$ Current Assets (e.g., $\uparrow$ AR, $\uparrow$ Inventory); **Add** $\downarrow$ Current Assets
   - **Add** $\uparrow$ Current Liabilities (e.g., $\uparrow$ AP); **Subtract** $\downarrow$ Current Liabilities
2. **Investing Activities (CFI)**: CapEx (purchasing PPE/patents/securities = outflow) and asset/divestiture sales (inflow).
3. **Financing Activities (CFF)**: Issuing debt or common stock (inflow); repaying debt principal, treasury stock buybacks, and **cash dividends paid** (outflow).

## 4.3 Cash Flow Diagnostic Ratios and Articulation

- **Quality of Earnings**:
  $$\text{Quality of Earnings} = \frac{\text{Cash Flow from Operations}}{\text{Net Income}}$$
  *(Benchmark $\ge 1.00$ / $100\%$ means profits are backed dollar-for-dollar by cash.)*
- **Capital Acquisitions Ratio**:
  $$\text{Capital Acquisitions Ratio} = \frac{\text{Cash Flow from Operations}}{\text{Cash Paid for CapEx}}$$
  *(Measures ability to self-fund CapEx without external debt or equity.)*
- **Articulation**: Beginning Balance Sheet $\xrightarrow{\text{IS, SRE, SCF}}$ Ending Balance Sheet. Extended ecosystem adds **Footnote Disclosures**, **MD&A** (unaudited narrative), and industry/macro context.

---

# Chapter 5: Financial Statements Analysis

> [!abstract] Source Section
> Full ratio breakdowns & peer benchmarks: [[AKW104 Accounting and Finance#Chapter 5: Financial Statements Analysis|Chapter 5 Full Notes]]

## 5.1 Standardization and Benchmarking

- **Internal vs. External Analysis**: Internal (management: budgets, division/employee evaluation, competitor comparison); External (banks, suppliers, rating agencies, investors: creditworthiness & valuation).
- **Common-Size Statements**:
  - **Income Statement**: Divide every item by **Sales** ($\frac{\text{Entry}}{\text{Sales}} \times 100\%$).
  - **Balance Sheet**: Divide every item by **Total Assets** ($\frac{\text{Entry}}{\text{Total Assets}} \times 100\%$).
- **Two Benchmark Types**: **Trend Analysis** (same firm over time) and **Peer-Group Comparisons** (same industry).

## 5.2 Master Ratio Cheat Sheet

### Liquidity Ratios

$$\text{Current Ratio} = \frac{\text{Current Assets}}{\text{Current Liabilities}} \qquad \text{Quick (Acid-Test) Ratio} = \frac{\text{Current Assets} - \text{Inventory}}{\text{Current Liabilities}}$$

$$\text{AR Turnover} = \frac{\text{Annual Credit Sales}}{\text{Accounts Receivable}} \qquad \text{Average Collection Period (ACP)} = \frac{\text{Accounts Receivable}}{\text{Annual Credit Sales} / 365}$$

$$\text{Inventory Turnover} = \frac{\text{COGS}}{\text{Inventories}} \qquad \text{Days' Sales in Inventory (DSI)} = \frac{365}{\text{Inventory Turnover}}$$

> [!warning] Liquidity Trade-Off
> Excessive liquidity is costly because idle cash earns little or no return (opportunity cost vs. solvency safety).

### Capital Structure (Leverage) Ratios

$$\text{Debt Ratio} = \frac{\text{Total Liabilities}}{\text{Total Assets}} \qquad \text{Times Interest Earned (TIE)} = \frac{\text{EBIT}}{\text{Interest Expense}}$$

$$\text{Debt-to-Equity} = \frac{\text{Total Debt}}{\text{Total Equity}} \qquad \text{Equity Multiplier} = \frac{\text{Total Assets}}{\text{Total Equity}} = \frac{1}{1 - \text{Debt Ratio}} = \text{Debt-to-Equity} + 1$$

### Asset Management Efficiency Ratios

$$\text{Total Asset Turnover (TATO)} = \frac{\text{Sales}}{\text{Total Assets}} \qquad \text{Fixed Asset Turnover} = \frac{\text{Sales}}{\text{Net Plant and Equipment}}$$

### Profitability Ratios and DuPont Analysis

$$\text{OROA} = \frac{\text{EBIT}}{\text{Total Assets}} = \text{OPM} \times \text{TATO}$$

$$\text{ROA} = \frac{\text{Net Income}}{\text{Total Assets}} \qquad \text{ROE} = \frac{\text{Net Income}}{\text{Common Equity}}$$

**3-Factor DuPont Identity**:
$$\text{ROE} = \underbrace{\left(\frac{\text{Net Income}}{\text{Sales}}\right)}_{\text{Net Profit Margin}} \times \underbrace{\left(\frac{\text{Sales}}{\text{Total Assets}}\right)}_{\text{Total Asset Turnover}} \times \underbrace{\left(\frac{\text{Total Assets}}{\text{Common Equity}}\right)}_{\text{Equity Multiplier}}$$

```mermaid
flowchart LR
    ROE["Return on Equity (ROE)"]
    NPM["Net Profit Margin (Net Income / Sales)"]
    TATO["Total Asset Turnover (Sales / Total Assets)"]
    EM["Equity Multiplier (1 / 1 - Debt Ratio)"]

    NPM -->|"Cost Control"| ROE
    TATO -->|"Asset Efficiency"| ROE
    EM -->|"Financial Leverage"| ROE
```

### Market Value Ratios

$$\text{P/E Ratio} = \frac{\text{Market Price per Share}}{\text{EPS}} \qquad \text{Market-to-Book Ratio} = \frac{\text{Market Price per Share}}{\text{Common Equity} / \text{Common Shares}}$$

$$\text{Dividend Payout Ratio} = \frac{\text{Common Stock Dividends}}{\text{Net Income Available to Common Stockholders}}$$

## 5.3 Seven Limitations of Ratio Analysis

1. **Benchmark selection difficulty** (especially for diversified conglomerates).
2. **Unrepresentative industry averages**.
3. **Average $\ne$ ideal** performance target.
4. **Divergent accounting practices** (e.g., FIFO vs. LIFO, depreciation methods).
5. **Seasonality** skewing year-end snapshots.
6. **Clues, not conclusions** (ratios signal where to investigate, not final answers).
7. **Garbage in, garbage out** (reliability depends on underlying financial statement integrity).
