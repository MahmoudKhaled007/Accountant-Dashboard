# Boreal demo — sections to add

## Context

The demo exists to show a prospect what the practice can provide. Today it covers
bookkeeping, GST/HST, payroll, tax estimates, CCA, invoicing and audit trail — but
the tax engine in `index.html` is already more capable than the UI exposes, and the
most common client-facing deliverables are missing entirely. There is no financial
statement, no advisory conversation, and no view of who owes money.

Three gaps to close, chosen for both audiences (owner-facing deliverables + practice-side
tooling). Depth target: **the headline computation is real, secondary detail is seeded.**

Everything lives in `index.html` (single file). New views follow the existing pattern:
add to `VIEWS`, `TITLES`, `PERMS[role].views`, the `.rail` nav markup, and the `FR` map.

---

## A. Financial statements

The biggest credibility gap. Every accountant delivers these; the demo has none.

| Section | Source | New work |
|---|---|---|
| Income statement (P&L) | `summarize()` already produces revenue/expenses/payroll/byCat | Map `CATS` to statement lines; add prior-year column (ledger spans 2025 → Aug 2026, so comparatives work) |
| Balance sheet | Partly derivable | **Needs new seed data** — see below |
| Trial balance | Same account map | Debit/credit columns that foot to zero |

**Balance sheet inputs** — `DB` has no assets or liabilities. Derivable: cash (opening
balance + net ledger movement), AR (unpaid invoices via `invTotals`), capital assets
(UCC from `computeCCA`), GST payable (`s.gstNet`), payroll remittance payable
(`computePay().remittance`), retained earnings (accumulated `bookProfit`). Seed the rest
(opening cash, loans, owner contributions) in `seed()`.

Reuse: `summarize()`, `tapeHTML()`, `fig()`, `kpi()`. The tape is the right vehicle —
a statement that opens into its own arithmetic is the product's whole thesis.

---

## B. Advisory & planning

The section that turns a bookkeeping demo into an advisory pitch.

**1. Salary vs dividend** — highest value-to-effort in this plan. The classic Canadian
owner-manager conversation, and mostly reuse: `computeT2()` for corporate tax on retained
income, `computeT1()` for personal tax on salary, `computePay()` for the CPP/EI cost of
paying salary. Output: total tax paid under each mix, integration cost/benefit, cash in the
owner's pocket.

> **New engine code required:** dividend gross-up and dividend tax credit are not
> implemented. Add to `RATES`: eligible/non-eligible gross-up (38% / 15%), federal DTC
> (15.0198% / 9.0301%) and per-province DTC rates. Small and well-defined, but it is
> genuinely new math — not a reuse.

**2. Cash flow forecast (13-week)** — projects forward from monthly averages in
`s.months`, open invoices with their due dates, and known remittance dates (payroll by the
15th, GST/HST quarterly). Answers "when do I run out of money," which is the question
owners actually ask.

**3. Break-even** — contribution margin and break-even revenue. Needs a `fixed`/`variable`
flag added to the `CATS` map.

---

## C. Receivables & reconciliation

**1. AR aging** — pure reuse of `DB.invoices`. Parse `terms` ("Net 30", "Net 15", "Due on
receipt") into days, add to `date`, bucket into 0-30 / 31-60 / 61-90 / 90+. Surface
outstanding total per bucket, worst-offender list, days-sales-outstanding. Low effort,
immediately legible to an owner.

**2. Bank reconciliation** — every transaction already carries `status: matched | review`,
which the ledger only uses as a tag. Build the actual reconciliation: bank balance vs book
balance, list of unreconciled items, the difference, and a "reconciled through" date.
Demonstrates bookkeeping rigor to the accountant audience.

---

## Cross-cutting work

- **Nav + routing** — new `Reporting` nav group for A and C, `Advisory` for B. Add to
  `TITLES` and to `PERMS.accountant.views` / `PERMS.client.views` (clients should see
  statements, AR and advisory; reconciliation is practice-side only).
- **Translations** — every new visible string needs an `FR` entry. The `tr()` fallback
  renders untranslated English, so missing entries degrade quietly rather than breaking.
- **Engine self-checks** — extend `runChecks()`: dividend gross-up and DTC against a known
  figure, trial balance foots to zero, aging buckets sum to total outstanding, forecast
  opening balance ties to the ledger. The sign-in screen reads `runChecks()` live, so the
  headline count on the pitch panel rises automatically.
- **Permissions** — new views must be gated in `PERMS`, not just hidden in the menu;
  `runChecks()` already asserts this pattern holds.

---

## Suggested order

1. **AR aging** — smallest, no new data, immediate payoff.
2. **Salary vs dividend** — highest pitch value; do the DTC rates first.
3. **Income statement + trial balance** — no new seed data needed.
4. **Balance sheet** — after the seed data exists.
5. **Cash flow forecast**, **bank reconciliation**, **break-even** — as time allows.

---

## Verification

- `#checks` (Engine checks) must stay green — currently **28/28**; every new computation
  adds cases there rather than being trusted by eye.
- Sign in as **both** roles and confirm each new view respects `PERMS`: a client account
  reaching a practice-only view by URL hash must land on the locked screen.
- Toggle **EN/FR** on every new section — untranslated strings show as English, so scan
  for them deliberately.
- Toggle **light/dark** and print-preview each new section; statements and aging are the
  most likely to be printed.
- Cross-foot the numbers: trial balance nets to zero, aging buckets sum to outstanding,
  statement net income ties to `summarize().bookProfit`.
- Serve with `python3 -m http.server 8787` and check the browser console is clean.
