import React from "react";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";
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
  blue: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
  green: "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400",
  red: "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400",
  purple:
    "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400",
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
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-1">
            {title}
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(Math.abs(amount))}
          </p>
        </div>
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          {icon || <DollarSign size={24} />}
        </div>
      </div>
      {trend && (
        <div
          className={`flex items-center text-sm font-medium ${
            trendUp
              ? "text-green-600 dark:text-green-400"
              : "text-red-600 dark:text-red-400"
          }`}
        >
          {trendUp ? <ArrowUpRight size={16} /> : <ArrowDownLeft size={16} />}
          <span className="ml-1">{trend}</span>
        </div>
      )}
    </div>
  );
};

export default SummaryCard;
