import React from "react";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Plus,
} from "lucide-react";
import useDashboardStore from "../../store/dashboardStore";
import { calculateSummary } from "../../utils/mockData";
import SummaryCard from "../Cards/SummaryCard";
import {
  BalanceTrendChart,
  SpendingBreakdownChart,
} from "./Charts";

interface DashboardOverviewProps {
  onAddTransaction: () => void;
}

const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  onAddTransaction,
}) => {
  const { transactions, userRole } = useDashboardStore();
  const summary = calculateSummary(transactions);

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Welcome to your financial overview
          </p>
        </div>
        {userRole === "admin" && (
          <button
            onClick={onAddTransaction}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition shadow-md hover:shadow-lg"
          >
            <Plus size={20} />
            Add Transaction
          </button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <SummaryCard
          title="Total Balance"
          amount={summary.totalBalance}
          icon={<DollarSign size={24} />}
          color="blue"
          trend={
            summary.totalBalance >= 0
              ? `+${((summary.totalBalance / 10000) * 100).toFixed(1)}%`
              : `${((summary.totalBalance / 10000) * 100).toFixed(1)}%`
          }
          trendUp={summary.totalBalance >= 0}
        />
        <SummaryCard
          title="Total Income"
          amount={summary.totalIncome}
          icon={<TrendingUp size={24} />}
          color="green"
          trend="This Period"
          trendUp={true}
        />
        <SummaryCard
          title="Total Expense"
          amount={summary.totalExpense}
          icon={<TrendingDown size={24} />}
          color="red"
          trend="This Period"
          trendUp={false}
        />
        <SummaryCard
          title="This Month"
          amount={summary.monthlyIncome - summary.monthlyExpense}
          icon={<DollarSign size={24} />}
          color="purple"
          trend={`Income: $${summary.monthlyIncome.toFixed(0)}`}
          trendUp={
            summary.monthlyIncome - summary.monthlyExpense >= 0
          }
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BalanceTrendChart transactions={transactions} />
        <SpendingBreakdownChart transactions={transactions} />
      </div>
    </div>
  );
};

export default DashboardOverview;
