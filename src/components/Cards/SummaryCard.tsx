import React from "react";
import { DollarSign, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { formatCurrency } from "../../utils/mockData";

interface SummaryCardProps {
  title: string;
  amount: number;
  trend?: string;
  trendUp?: boolean;
  icon?: React.ReactNode;
  color?: "blue" | "green" | "red" | "purple";
}

const colorClasses = {
  blue: "from-sky-500/20 via-sky-500/10 to-transparent text-sky-700 dark:text-sky-300",
  green:
    "from-emerald-500/20 via-emerald-500/10 to-transparent text-emerald-700 dark:text-emerald-300",
  red: "from-rose-500/20 via-rose-500/10 to-transparent text-rose-700 dark:text-rose-300",
  purple:
    "from-amber-500/20 via-orange-500/10 to-transparent text-amber-800 dark:text-amber-300",
};

const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  amount,
  trend,
  trendUp = true,
  icon,
  color = "blue",
}) => {
  return (
    <article className="card-panel group relative overflow-hidden rounded-[28px] p-6 transition duration-300 hover:-translate-y-1">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${colorClasses[color]} opacity-80`}
      />
      <div className="absolute -right-8 top-5 h-24 w-24 rounded-full bg-white/30 blur-2xl dark:bg-white/5" />

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
            {title}
          </p>
          <p className="section-title mt-4 text-3xl font-semibold text-[color:var(--text)] md:text-[2rem]">
            {formatCurrency(Math.abs(amount))}
          </p>
        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/40 bg-white/55 text-[color:var(--text)] shadow-lg dark:border-white/10 dark:bg-white/10">
          {icon || <DollarSign size={24} />}
        </div>
      </div>

      {trend && (
        <div
          className={`relative mt-7 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium ${
            trendUp
              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-300"
          }`}
        >
          {trendUp ? <ArrowUpRight size={16} /> : <ArrowDownLeft size={16} />}
          <span>{trend}</span>
        </div>
      )}
    </article>
  );
};

export default SummaryCard;
