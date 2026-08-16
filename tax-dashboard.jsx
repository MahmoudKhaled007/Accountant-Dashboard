import React, { useState, useMemo } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import {
  Receipt, TrendingUp, TrendingDown, DollarSign, Percent,
  FileText, Users, ScanLine, ArrowRight, CheckCircle2,
  AlertCircle, Landmark, Wallet,
} from "lucide-react";

const TOKENS = {
  paper: "#FAFAF7",
  ink: "#1C2B2E",
  inkSoft: "#4B5D61",
  green: "#2F6F4E",
  greenLight: "#E7F0EA",
  rust: "#B54A3D",
  rustLight: "#F7E9E6",
  gold: "#C99A3E",
  goldLight: "#F5EBD6",
  line: "#DDD8CC",
  card: "#FFFFFF",
};

const months = ["Feb", "Mar", "Apr", "May", "Jun", "Jul"];

const monthly = [
  { month: "Feb", income: 24800, expenses: 15200, payroll: 8200 },
  { month: "Mar", income: 27100, expenses: 16800, payroll: 8200 },
  { month: "Apr", income: 22300, expenses: 14100, payroll: 8600 },
  { month: "May", income: 31200, expenses: 18900, payroll: 8600 },
  { month: "Jun", income: 29600, expenses: 17300, payroll: 9100 },
  { month: "Jul", income: 33400, expenses: 19500, payroll: 9100 },
];

const deductionBreakdown = [
  { name: "Home office", value: 4200, color: TOKENS.green },
  { name: "Equipment", value: 6100, color: TOKENS.gold },
  { name: "Software & subs", value: 2850, color: "#8AA79A" },
  { name: "Travel & meals", value: 3100, color: "#D8B36A" },
  { name: "Contractors", value: 5400, color: TOKENS.rust },
];

const receipts = [
  { id: 1, vendor: "Staples", amount: 142.5, status: "matched" },
  { id: 2, vendor: "Delta Airlines", amount: 612.0, status: "matched" },
  { id: 3, vendor: "AWS", amount: 289.4, status: "matched" },
  { id: 4, vendor: "Unknown POS #4471", amount: 58.2, status: "review" },
];

const ledger = [
  { date: "Jul 28", vendor: "Northwind Supplies", category: "Materials", amount: -840.0, writeoff: true, status: "matched" },
  { date: "Jul 26", vendor: "Client - Halberd Co.", category: "Income", amount: 4200.0, writeoff: false, status: "matched" },
  { date: "Jul 24", vendor: "AWS", category: "Software", amount: -289.4, writeoff: true, status: "matched" },
  { date: "Jul 22", vendor: "WeWork", category: "Office", amount: -650.0, writeoff: true, status: "matched" },
  { date: "Jul 19", vendor: "Client - Ferro Retail", category: "Income", amount: 6100.0, writeoff: false, status: "matched" },
  { date: "Jul 15", vendor: "Payroll run", category: "Payroll", amount: -9100.0, writeoff: false, status: "matched" },
  { date: "Jul 12", vendor: "Unknown POS #4471", category: "Uncategorized", amount: -58.2, writeoff: false, status: "review" },
];

const fmt = (n) =>
  n < 0
    ? `-$${Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2 })}`
    : `$${n.toLocaleString("en-US", { minimumFractionDigits: 2 })}`;

function KpiCard({ icon: Icon, label, value, sub, accent }) {
  return (
    <div
      className="p-5 rounded-lg"
      style={{ background: TOKENS.card, border: `1px solid ${TOKENS.line}` }}
    >
      <div className="flex items-center justify-between mb-3">
        <span
          className="text-xs uppercase tracking-wider"
          style={{ color: TOKENS.inkSoft, fontFamily: "Inter, sans-serif", letterSpacing: "0.08em" }}
        >
          {label}
        </span>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: accent + "1A" }}
        >
          <Icon size={16} style={{ color: accent }} />
        </div>
      </div>
      <div
        style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: "1.65rem",
          color: TOKENS.ink,
          fontWeight: 600,
        }}
      >
        {value}
      </div>
      <div className="text-xs mt-1" style={{ color: TOKENS.inkSoft, fontFamily: "Inter, sans-serif" }}>
        {sub}
      </div>
    </div>
  );
}

export default function TaxDashboard() {
  const [period, setPeriod] = useState("Q2 2026");

  const totals = useMemo(() => {
    const income = monthly.reduce((a, m) => a + m.income, 0);
    const expenses = monthly.reduce((a, m) => a + m.expenses, 0);
    const payroll = monthly.reduce((a, m) => a + m.payroll, 0);
    const net = income - expenses - payroll;
    const deductions = deductionBreakdown.reduce((a, d) => a + d.value, 0);
    const taxable = Math.max(net - deductions, 0);
    const estTax = taxable * 0.24;
    return { income, expenses, payroll, net, deductions, taxable, estTax };
  }, []);

  return (
    <div
      className="min-h-screen w-full"
      style={{ background: TOKENS.paper, fontFamily: "Inter, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
        .ledger-row { border-bottom: 1px dashed ${TOKENS.line}; }
        .ledger-row:last-child { border-bottom: none; }
        .num { font-family: 'IBM Plex Mono', monospace; }
      `}</style>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-8 pb-5" style={{ borderBottom: `2px solid ${TOKENS.ink}` }}>
          <div>
            <div className="text-xs uppercase tracking-widest mb-1" style={{ color: TOKENS.green, letterSpacing: "0.12em" }}>
              Client ledger
            </div>
            <h1
              style={{ fontFamily: "'Source Serif 4', serif", color: TOKENS.ink, fontSize: "2rem", fontWeight: 700 }}
            >
              Halberd &amp; Vine Studio
            </h1>
            <div className="text-sm mt-1" style={{ color: TOKENS.inkSoft }}>
              Small business tax &amp; bookkeeping overview
            </div>
          </div>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="text-sm px-3 py-2 rounded"
            style={{ border: `1px solid ${TOKENS.line}`, color: TOKENS.ink, background: TOKENS.card, fontFamily: "Inter, sans-serif" }}
          >
            <option>Q2 2026</option>
            <option>Q1 2026</option>
            <option>FY 2025</option>
          </select>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <KpiCard icon={DollarSign} label="Gross income" value={fmt(totals.income)} sub="6-month total" accent={TOKENS.green} />
          <KpiCard icon={TrendingDown} label="Expenses" value={fmt(totals.expenses)} sub="Excl. payroll" accent={TOKENS.rust} />
          <KpiCard icon={Users} label="Payroll" value={fmt(totals.payroll)} sub="2 employees" accent={TOKENS.gold} />
          <KpiCard icon={Landmark} label="Est. tax owed" value={fmt(totals.estTax)} sub="After deductions, 24% bracket" accent={TOKENS.ink} />
        </div>

        {/* Ingestion strip */}
        <div className="p-5 rounded-lg mb-6" style={{ background: TOKENS.greenLight, border: `1px solid ${TOKENS.line}` }}>
          <div className="flex items-center gap-2 mb-4">
            <ScanLine size={16} style={{ color: TOKENS.green }} />
            <span className="text-sm font-medium" style={{ color: TOKENS.ink }}>
              Auto-ingested this week - from QuickBooks sync &amp; scanned receipts
            </span>
          </div>
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            {receipts.map((r) => (
              <div key={r.id} className="flex items-center gap-3 flex-shrink-0">
                <div
                  className="px-3 py-2 rounded flex items-center gap-2"
                  style={{ background: TOKENS.card, border: `1px solid ${TOKENS.line}`, minWidth: "150px" }}
                >
                  <Receipt size={14} style={{ color: TOKENS.inkSoft }} />
                  <div>
                    <div className="text-xs font-medium" style={{ color: TOKENS.ink }}>{r.vendor}</div>
                    <div className="text-xs num" style={{ color: TOKENS.inkSoft }}>{fmt(r.amount)}</div>
                  </div>
                  {r.status === "matched" ? (
                    <CheckCircle2 size={14} style={{ color: TOKENS.green }} />
                  ) : (
                    <AlertCircle size={14} style={{ color: TOKENS.rust }} />
                  )}
                </div>
                <ArrowRight size={14} style={{ color: TOKENS.inkSoft, opacity: 0.5 }} />
              </div>
            ))}
            <div
              className="px-3 py-2 rounded flex-shrink-0"
              style={{ background: TOKENS.ink, color: TOKENS.paper, minWidth: "140px" }}
            >
              <div className="text-xs opacity-70">Auto-posted to ledger</div>
              <div className="text-sm num font-medium">3 of 4 matched</div>
            </div>
          </div>
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="col-span-2 p-5 rounded-lg" style={{ background: TOKENS.card, border: `1px solid ${TOKENS.line}` }}>
            <div className="text-sm font-medium mb-4" style={{ color: TOKENS.ink }}>Income vs. expenses by month</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthly} barGap={4}>
                <CartesianGrid stroke={TOKENS.line} vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: TOKENS.inkSoft }} axisLine={{ stroke: TOKENS.line }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: TOKENS.inkSoft }} axisLine={false} tickLine={false} width={45} />
                <Tooltip formatter={(v) => fmt(v)} contentStyle={{ fontFamily: "Inter, sans-serif", fontSize: "12px", border: `1px solid ${TOKENS.line}` }} />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar dataKey="income" name="Income" fill={TOKENS.green} radius={[3, 3, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses" fill={TOKENS.rust} radius={[3, 3, 0, 0]} />
                <Bar dataKey="payroll" name="Payroll" fill={TOKENS.gold} radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="p-5 rounded-lg" style={{ background: TOKENS.card, border: `1px solid ${TOKENS.line}` }}>
            <div className="text-sm font-medium mb-4" style={{ color: TOKENS.ink }}>Deductions breakdown</div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={deductionBreakdown} dataKey="value" innerRadius={45} outerRadius={70} paddingAngle={2}>
                  {deductionBreakdown.map((d, i) => (
                    <Cell key={i} fill={d.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => fmt(v)} contentStyle={{ fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-2 space-y-1">
              {deductionBreakdown.map((d) => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5" style={{ color: TOKENS.inkSoft }}>
                    <span className="w-2 h-2 rounded-full inline-block" style={{ background: d.color }} />
                    {d.name}
                  </span>
                  <span className="num" style={{ color: TOKENS.ink }}>{fmt(d.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Net profit trend */}
        <div className="p-5 rounded-lg mb-6" style={{ background: TOKENS.card, border: `1px solid ${TOKENS.line}` }}>
          <div className="text-sm font-medium mb-4" style={{ color: TOKENS.ink }}>Net profit trend</div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={monthly.map((m) => ({ month: m.month, net: m.income - m.expenses - m.payroll }))}>
              <CartesianGrid stroke={TOKENS.line} vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: TOKENS.inkSoft }} axisLine={{ stroke: TOKENS.line }} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: TOKENS.inkSoft }} axisLine={false} tickLine={false} width={45} />
              <Tooltip formatter={(v) => fmt(v)} contentStyle={{ fontSize: "12px" }} />
              <Line type="monotone" dataKey="net" stroke={TOKENS.green} strokeWidth={2.5} dot={{ r: 3, fill: TOKENS.green }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Ledger table */}
        <div className="p-5 rounded-lg mb-6" style={{ background: TOKENS.card, border: `1px solid ${TOKENS.line}` }}>
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-medium" style={{ color: TOKENS.ink }}>Recent transactions</div>
            <div className="text-xs flex items-center gap-1" style={{ color: TOKENS.inkSoft }}>
              <FileText size={13} /> synced from QuickBooks
            </div>
          </div>
          <div>
            <div
              className="grid text-xs uppercase tracking-wider pb-2 mb-1"
              style={{ gridTemplateColumns: "80px 1fr 120px 100px 80px 90px", color: TOKENS.inkSoft, borderBottom: `1px solid ${TOKENS.ink}` }}
            >
              <span>Date</span><span>Vendor</span><span>Category</span><span className="text-right">Amount</span><span className="text-center">Write-off</span><span className="text-center">Status</span>
            </div>
            {ledger.map((row, i) => (
              <div
                key={i}
                className="ledger-row grid items-center py-2.5 text-sm"
                style={{ gridTemplateColumns: "80px 1fr 120px 100px 80px 90px", color: TOKENS.ink }}
              >
                <span className="num text-xs" style={{ color: TOKENS.inkSoft }}>{row.date}</span>
                <span>{row.vendor}</span>
                <span className="text-xs" style={{ color: TOKENS.inkSoft }}>{row.category}</span>
                <span className="text-right num" style={{ color: row.amount < 0 ? TOKENS.rust : TOKENS.green }}>{fmt(row.amount)}</span>
                <span className="text-center">
                  {row.writeoff && (
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: TOKENS.goldLight, color: TOKENS.gold }}>yes</span>
                  )}
                </span>
                <span className="text-center">
                  {row.status === "matched" ? (
                    <CheckCircle2 size={14} style={{ color: TOKENS.green, display: "inline" }} />
                  ) : (
                    <AlertCircle size={14} style={{ color: TOKENS.rust, display: "inline" }} />
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer summary */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 rounded-lg" style={{ background: TOKENS.greenLight, border: `1px solid ${TOKENS.line}` }}>
            <div className="flex items-center gap-2 mb-1">
              <Wallet size={14} style={{ color: TOKENS.green }} />
              <span className="text-xs uppercase tracking-wider" style={{ color: TOKENS.green }}>Net profit</span>
            </div>
            <div className="num text-lg font-semibold" style={{ color: TOKENS.ink }}>{fmt(totals.net)}</div>
          </div>
          <div className="p-4 rounded-lg" style={{ background: TOKENS.goldLight, border: `1px solid ${TOKENS.line}` }}>
            <div className="flex items-center gap-2 mb-1">
              <Percent size={14} style={{ color: TOKENS.gold }} />
              <span className="text-xs uppercase tracking-wider" style={{ color: TOKENS.gold }}>Total write-offs</span>
            </div>
            <div className="num text-lg font-semibold" style={{ color: TOKENS.ink }}>{fmt(totals.deductions)}</div>
          </div>
          <div className="p-4 rounded-lg" style={{ background: TOKENS.rustLight, border: `1px solid ${TOKENS.line}` }}>
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp size={14} style={{ color: TOKENS.rust }} />
              <span className="text-xs uppercase tracking-wider" style={{ color: TOKENS.rust }}>Taxable income</span>
            </div>
            <div className="num text-lg font-semibold" style={{ color: TOKENS.ink }}>{fmt(totals.taxable)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
