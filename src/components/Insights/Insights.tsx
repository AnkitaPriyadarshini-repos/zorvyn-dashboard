import React from "react";
import {
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Lightbulb,
} from "lucide-react";
import { Transaction } from "../../types";
import { getInsights, getCategoryBreakdown, calculateSummary } from "../../utils/mockData";

interface InsightsProps {
  transactions: Transaction[];
}

const Insights: React.FC<InsightsProps> = ({ transactions }) => {
  const insights = getInsights(transactions);
  const summary = calculateSummary(transactions);
  const categoryBreakdown = getCategoryBreakdown(transactions);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="text-yellow-500" size={24} />
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Financial Insights
        </h2>
      </div>

      <div className="space-y-3">
        {insights.length > 0 ? (
          insights.map((insight, index) => (
            <div
              key={index}
              className="flex gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800"
            >
              <CheckCircle className="text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" size={20} />
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {insight}
              </p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            No insights available yet
          </p>
        )}

        {/* Summary Stats */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
            Summary Statistics
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                Total Transactions
              </p>
              <p className="text-lg font-bold text-green-600 dark:text-green-400">
                {transactions.length}
              </p>
            </div>
            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
              <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                Top Category
              </p>
              <p className="text-lg font-bold text-purple-600 dark:text-purple-400">
                {categoryBreakdown[0]?.name || "N/A"}
              </p>
            </div>
            <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
              <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                Expense Ratio
              </p>
              <p className="text-lg font-bold text-orange-600 dark:text-orange-400">
                {summary.totalIncome > 0
                  ? (
                      ((summary.totalExpense / summary.totalIncome) * 100).toFixed(
                        1
                      ) + "%"
                    )
                  : "0%"}
              </p>
            </div>
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                Transactions/Month
              </p>
              <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                {(transactions.length / 6).toFixed(1)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
