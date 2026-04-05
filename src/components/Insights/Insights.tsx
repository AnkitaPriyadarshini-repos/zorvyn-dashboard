import React, { useMemo } from "react";
import { CheckCircle2, Lightbulb, Scale, Layers3 } from "lucide-react";
import { Transaction } from "../../types";
import {
  getInsights,
  getCategoryBreakdown,
  calculateSummary,
} from "../../utils/mockData";

interface InsightsProps {
  transactions: Transaction[];
}

const Insights: React.FC<InsightsProps> = ({ transactions }) => {
  const insights = useMemo(() => getInsights(transactions), [transactions]);
  const summary = useMemo(() => calculateSummary(transactions), [transactions]);
  const categoryBreakdown = useMemo(
    () => getCategoryBreakdown(transactions),
    [transactions]
  );

  return (
    <section className="card-panel rounded-[30px] p-6 sm:p-7">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--text-muted)]">
            Finance notes
          </p>
          <h2 className="section-title mt-2 text-2xl font-semibold text-[color:var(--text)]">
            Insights and signals
          </h2>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
          <Lightbulb size={22} />
        </div>
      </div>

      <div className="space-y-3">
        {insights.length > 0 ? (
          insights.map((insight, index) => (
            <div
              key={index}
              className="rounded-[22px] border border-[color:var(--surface-border)] bg-white/40 p-4 dark:bg-white/5"
            >
              <div className="flex gap-3">
                <CheckCircle2
                  className="mt-0.5 flex-shrink-0 text-[color:var(--accent)]"
                  size={20}
                />
                <p className="text-sm leading-6 text-[color:var(--text)]">
                  {insight}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-[22px] border border-dashed border-[color:var(--surface-border)] px-4 py-5 text-sm text-[color:var(--text-muted)]">
            No meaningful insight yet. Add a few more transactions and the
            dashboard will surface patterns here.
          </div>
        )}
      </div>

      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-[24px] bg-[linear-gradient(135deg,rgba(16,185,129,0.16),rgba(16,185,129,0.05))] p-5">
          <div className="mb-4 flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
            <Layers3 size={18} />
            <span className="text-sm font-semibold">Activity density</span>
          </div>
          <p className="text-sm text-[color:var(--text-muted)]">Total transactions</p>
          <p className="mt-2 text-3xl font-semibold text-[color:var(--text)]">
            {transactions.length}
          </p>
          <p className="mt-3 text-sm text-[color:var(--text-muted)]">
            Average {Math.max(transactions.length / 6, 0).toFixed(1)} entries per
            month.
          </p>
        </div>

        <div className="rounded-[24px] bg-[linear-gradient(135deg,rgba(31,111,235,0.16),rgba(31,111,235,0.05))] p-5">
          <div className="mb-4 flex items-center gap-2 text-sky-700 dark:text-sky-300">
            <Scale size={18} />
            <span className="text-sm font-semibold">Spending balance</span>
          </div>
          <p className="text-sm text-[color:var(--text-muted)]">Expense ratio</p>
          <p className="mt-2 text-3xl font-semibold text-[color:var(--text)]">
            {summary.totalIncome > 0
              ? `${((summary.totalExpense / summary.totalIncome) * 100).toFixed(1)}%`
              : "0%"}
          </p>
          <p className="mt-3 text-sm text-[color:var(--text-muted)]">
            Top category: {categoryBreakdown[0]?.name || "Not enough data"}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Insights;
