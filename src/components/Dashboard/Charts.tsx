import React, { useMemo } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, WalletCards } from "lucide-react";
import { Transaction } from "../../types";
import {
  getLastMonthsData,
  getCategoryBreakdown,
  formatCurrency,
} from "../../utils/mockData";

const COLORS = [
  "#1f6feb",
  "#b85c38",
  "#f59e0b",
  "#10b981",
  "#e11d48",
  "#6366f1",
  "#14b8a6",
  "#0ea5e9",
];

interface ChartsProps {
  transactions: Transaction[];
}

const tooltipStyle = {
  backgroundColor: "#1f232b",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "18px",
  color: "#fff",
  boxShadow: "0 16px 40px rgba(0,0,0,0.24)",
};

export const BalanceTrendChart: React.FC<ChartsProps> = ({ transactions }) => {
  const data = useMemo(() => getLastMonthsData(transactions, 6), [transactions]);

  return (
    <section className="card-panel rounded-[30px] p-6 sm:p-7">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--text-muted)]">
            Cash movement
          </p>
          <h3 className="section-title mt-2 text-2xl font-semibold text-[color:var(--text)]">
            Six-month rhythm
          </h3>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-300">
          <TrendingUp size={22} />
        </div>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} barGap={10}>
          <CartesianGrid strokeDasharray="4 8" stroke="rgba(120,130,150,0.18)" />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            stroke="#6b7280"
          />
          <YAxis tickLine={false} axisLine={false} stroke="#6b7280" />
          <Tooltip
            cursor={{ fill: "rgba(120,130,150,0.08)" }}
            contentStyle={tooltipStyle}
            formatter={(value) => formatCurrency(value as number)}
          />
          <Bar
            dataKey="income"
            fill="#10b981"
            name="Income"
            radius={[14, 14, 4, 4]}
          />
          <Bar
            dataKey="expense"
            fill="#b85c38"
            name="Expense"
            radius={[14, 14, 4, 4]}
          />
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
};

export const SpendingBreakdownChart: React.FC<ChartsProps> = ({
  transactions,
}) => {
  const data = useMemo(() => getCategoryBreakdown(transactions), [transactions]);

  if (data.length === 0) {
    return (
      <section className="card-panel rounded-[30px] p-6 sm:p-7">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--text-muted)]">
              Expense map
            </p>
            <h3 className="section-title mt-2 text-2xl font-semibold text-[color:var(--text)]">
              Spending by category
            </h3>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-300">
            <WalletCards size={22} />
          </div>
        </div>
        <div className="flex h-[320px] items-center justify-center rounded-[24px] border border-dashed border-[color:var(--surface-border)] text-[color:var(--text-muted)]">
          Add expense entries to unlock category insights.
        </div>
      </section>
    );
  }

  return (
    <section className="card-panel rounded-[30px] p-6 sm:p-7">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--text-muted)]">
            Expense map
          </p>
          <h3 className="section-title mt-2 text-2xl font-semibold text-[color:var(--text)]">
            Spending by category
          </h3>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-600 dark:text-orange-300">
          <WalletCards size={22} />
        </div>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={68}
            outerRadius={112}
            paddingAngle={3}
            stroke="transparent"
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(value) => formatCurrency(value as number)}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {data.map((item, index) => (
          <div
            key={item.name}
            className="flex items-center justify-between rounded-2xl border border-[color:var(--surface-border)] bg-white/35 px-4 py-3 dark:bg-white/5"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <span className="text-sm font-medium text-[color:var(--text)]">
                {item.name}
              </span>
            </div>
            <span className="text-sm text-[color:var(--text-muted)]">
              {formatCurrency(item.value)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
