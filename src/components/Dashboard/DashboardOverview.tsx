import React, { useMemo } from "react";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Plus,
  Sparkles,
} from "lucide-react";
import useDashboardStore from "../../store/dashboardStore";
import { calculateSummary, formatCurrency } from "../../utils/mockData";
import SummaryCard from "../Cards/SummaryCard";
import { BalanceTrendChart, SpendingBreakdownChart } from "./Charts";

interface DashboardOverviewProps {
  onAddTransaction: () => void;
}

const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  onAddTransaction,
}) => {
  const transactions = useDashboardStore((state) => state.transactions);
  const userRole = useDashboardStore((state) => state.userRole);
  const summary = useMemo(() => calculateSummary(transactions), [transactions]);
  const monthlyNet = summary.monthlyIncome - summary.monthlyExpense;

  return (
    <section className="space-y-8">
      <div className="glass-panel overflow-hidden rounded-[32px]">
        <div className="grid gap-8 px-6 py-8 lg:grid-cols-[1.3fr_0.9fr] lg:px-8">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--surface-border)] bg-white/35 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--text-muted)] dark:bg-white/5">
              <Sparkles size={14} className="text-[color:var(--accent)]" />
              Curated financial overview
            </div>

            <div className="max-w-2xl">
              <h2 className="section-title text-4xl font-semibold text-[color:var(--text)] sm:text-5xl">
                Spend with clarity. Save with intent.
              </h2>
              <p className="mt-4 text-base leading-7 text-[color:var(--text-muted)] sm:text-lg">
                A calmer, sharper view of your money flow across balance,
                income, expenses, and monthly pace.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {userRole === "admin" && (
                <button
                  onClick={onAddTransaction}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[color:var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[color:var(--accent-strong)]"
                >
                  <Plus size={18} />
                  Add transaction
                </button>
              )}
              <div className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--surface-border)] bg-white/35 px-4 py-3 text-sm text-[color:var(--text-muted)] dark:bg-white/5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Net this month:{" "}
                <strong className="text-[color:var(--text)]">
                  {formatCurrency(monthlyNet)}
                </strong>
              </div>
            </div>
          </div>

          <div className="card-panel rounded-[28px] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--text-muted)]">
              Snapshot
            </p>
            <div className="mt-5 space-y-4">
              <div className="rounded-[24px] bg-[linear-gradient(135deg,rgba(31,111,235,0.18),rgba(184,92,56,0.14))] p-5">
                <p className="text-sm text-[color:var(--text-muted)]">Available balance</p>
                <p className="section-title mt-2 text-3xl font-semibold text-[color:var(--text)]">
                  {formatCurrency(summary.totalBalance)}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[color:var(--surface-border)] bg-white/35 p-4 dark:bg-white/5">
                  <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
                    Income
                  </p>
                  <p className="mt-2 text-xl font-semibold text-emerald-600 dark:text-emerald-300">
                    {formatCurrency(summary.totalIncome)}
                  </p>
                </div>
                <div className="rounded-2xl border border-[color:var(--surface-border)] bg-white/35 p-4 dark:bg-white/5">
                  <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
                    Expense
                  </p>
                  <p className="mt-2 text-xl font-semibold text-rose-600 dark:text-rose-300">
                    {formatCurrency(summary.totalExpense)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Balance"
          amount={summary.totalBalance}
          icon={<DollarSign size={24} />}
          color="blue"
          trend={
            summary.totalBalance >= 0
              ? `Up ${((summary.totalBalance / 10000) * 100).toFixed(1)}% vs benchmark`
              : `Down ${Math.abs((summary.totalBalance / 10000) * 100).toFixed(1)}% vs benchmark`
          }
          trendUp={summary.totalBalance >= 0}
        />
        <SummaryCard
          title="Total Income"
          amount={summary.totalIncome}
          icon={<TrendingUp size={24} />}
          color="green"
          trend="Healthy inflow"
          trendUp
        />
        <SummaryCard
          title="Total Expense"
          amount={summary.totalExpense}
          icon={<TrendingDown size={24} />}
          color="red"
          trend="Watch recurring costs"
          trendUp={false}
        />
        <SummaryCard
          title="This Month"
          amount={monthlyNet}
          icon={<DollarSign size={24} />}
          color="purple"
          trend={`Income ${formatCurrency(summary.monthlyIncome)}`}
          trendUp={monthlyNet >= 0}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <BalanceTrendChart transactions={transactions} />
        <SpendingBreakdownChart transactions={transactions} />
      </div>
    </section>
  );
};

export default DashboardOverview;
