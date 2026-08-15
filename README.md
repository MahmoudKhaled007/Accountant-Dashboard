# Accountant System Demo

Single-file browser demo of a Canadian accounting and tax workspace. No build step, no dependencies, no backend. Open `index.html` and it runs.

## Run it

```
python -m http.server 8777
```

Then open http://localhost:8777/index.html — or just double-click the file.

Demo data seeds into `localStorage` on first load and is editable in the UI. Clear site data to reset.

## What it does

| Screen | Purpose |
| --- | --- |
| Overview | KPIs, monthly income/expense/payroll chart, net profit trend, expense mix, deadlines |
| Clients | Roster with per-client net income and its own tax estimate |
| Ledger | Transactions with sales tax, categories, review flags, and posting form |
| GST/HST return | Form GST34 lines 101/103/106/115 plus a quick method election comparison |
| Payroll | Register, paycheque detail, employer cost, CRA remittance, salary calculator |
| Tax estimate | T1 for sole proprietors, T2 for corporations, with the ledger-to-taxable-income reconciliation |
| CCA schedule | Schedule 8 declining balance with the half-year rule |
| Invoice | Line items with place-of-supply sales tax, printable |
| Engine checks | 21 assertions against the tax engine, run on every page load |

Every calculation renders as a computation tape showing each line and the formula behind it.

## Tax engine

2025 tax year. All rates live in the `RATES` object at the top of `index.html` — update it once a year.

- Federal brackets (14.5% blended low rate), basic personal amount, Canada employment amount, Quebec 16.5% abatement
- Provincial brackets and BPA for ON, BC, AB, QC, NS; Ontario surtax and health premium
- CPP: $3,500 exemption, 5.95% to YMPE, CPP2 4% to YAMPE, split correctly between the 4.95% credit portion and the deductible enhanced portion; self-employed pays both halves
- EI: 1.64% to the maximum insurable earnings, employer at 1.4x
- Payroll withholding by the CRA annualized method
- GST/HST net tax and the quick method; GST, HST, PST and QST place-of-supply rates for all 13 jurisdictions
- T2 small business deduction with the associated-corporation grind, combined federal and provincial
- CCA declining balance across 8 classes with the half-year rule
- ITA 67.1 50% meals limit; capital purchases routed to CCA instead of being expensed

Estimates for client conversations, not filed returns. Verify against CRA before filing.
