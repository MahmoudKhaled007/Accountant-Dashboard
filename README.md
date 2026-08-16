# Accountant System Demo

Single-file browser demo of a Canadian accounting and tax workspace. No build step, no dependencies, no backend. Open `index.html` and it runs.

## Live demo

[Open the Accountant System Demo](https://accountant-system-demo.netlify.app)

## Run it

```
python -m http.server 8777
```

Then open http://localhost:8777/index.html - or just double-click the file.

Demo data seeds into `localStorage` on first load and is editable in the UI. Clear site data to reset.

## Bilingual

EN/FR toggle in the header and on the sign-in screen, persisted between visits. French covers the navigation, headings, tables, categories, buttons and the tax vocabulary (TPS/TVH, RPC, AE, DPA, revenu imposable). Amounts follow the locale: `$1,369,533.00` in English, `1 369 533,00 $` in French, and month names switch with it.

## Clicking the charts

Click any bar, any point on the trend line, or any expense category, and the whole page focuses on that slice: tiles, the tax tape and the transaction list all recompute, the other months dim, and a chip bar shows what is filtered. Month and category stack, so "June + Materials" is one click each. "Show the full period" clears it.

## Two roles

Sign-in offers two accounts. Permissions are enforced in the data layer, so a restricted screen reached by URL still returns nothing.

| | Accountant (Priya Raman, CPA) | Client (Devon Vale) |
| --- | --- | --- |
| Clients visible | all | own business only |
| Screens | 10 | 6 - no payroll, roster, CCA or engine checks |
| Post, reclassify, approve, delete | yes | no |
| Issue invoices and record payments | yes | no |
| Export CSV | yes | yes |

Every write is stamped into the activity log with who did it.

## What it does

| Screen | Purpose |
| --- | --- |
| Overview | KPIs with sparklines, monthly income/expense/payroll chart, net profit trend, expense mix, deadlines |
| Clients | Roster with per-client net income and its own tax estimate |
| Ledger | Search and filters, inline reclassify, approve, delete, CSV export, posting form |
| GST/HST return | Form GST34 lines 101/103/106/115 plus a quick method election comparison |
| Payroll | Register, paycheque detail, employer cost, CRA remittance, salary calculator |
| Tax estimate | T1 for sole proprietors, T2 for corporations, with the ledger-to-taxable-income reconciliation |
| CCA schedule | Schedule 8 declining balance with the half-year rule |
| Invoices | Draft, send, mark paid - payment posts the sale and tax to the ledger; place-of-supply tax, printable |
| Activity log | Audit trail plus the live permission matrix for both roles |
| Engine checks | 28 assertions covering the tax engine and the permission gates |

Every calculation renders as a computation tape showing each line and the formula behind it.

## Tax engine

2025 tax year. All rates live in the `RATES` object at the top of `index.html` - update it once a year.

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
