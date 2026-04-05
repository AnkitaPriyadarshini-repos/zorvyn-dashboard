import React, { useDeferredValue, useMemo, useState } from "react";
import {
  ArrowUpRight,
  ArrowDownLeft,
  Edit2,
  Trash2,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { Transaction, Category } from "../../types";
import useDashboardStore from "../../store/dashboardStore";
import {
  filterAndSortTransactions,
  formatCurrency,
  formatDate,
} from "../../utils/mockData";

interface TransactionsListProps {
  onEdit?: (transaction: Transaction) => void;
}

const TransactionsList: React.FC<TransactionsListProps> = ({ onEdit }) => {
  const transactions = useDashboardStore((state) => state.transactions);
  const userRole = useDashboardStore((state) => state.userRole);
  const filterType = useDashboardStore((state) => state.filterType);
  const filterCategory = useDashboardStore((state) => state.filterCategory);
  const searchQuery = useDashboardStore((state) => state.searchQuery);
  const sortBy = useDashboardStore((state) => state.sortBy);
  const sortOrder = useDashboardStore((state) => state.sortOrder);
  const setFilterType = useDashboardStore((state) => state.setFilterType);
  const setFilterCategory = useDashboardStore((state) => state.setFilterCategory);
  const setSearchQuery = useDashboardStore((state) => state.setSearchQuery);
  const setSortBy = useDashboardStore((state) => state.setSortBy);
  const setSortOrder = useDashboardStore((state) => state.setSortOrder);
  const deleteTransaction = useDashboardStore((state) => state.deleteTransaction);

  const [showFilters, setShowFilters] = useState(false);
  const deferredSearchQuery = useDeferredValue(searchQuery);

  const filteredTransactions = useMemo(
    () =>
      filterAndSortTransactions(transactions, {
        type: filterType,
        category: filterCategory,
        search: deferredSearchQuery,
        sortBy,
        sortOrder,
      }),
    [
      transactions,
      filterType,
      filterCategory,
      deferredSearchQuery,
      sortBy,
      sortOrder,
    ]
  );

  const categories = Object.values(Category);

  return (
    <section className="card-panel rounded-[30px] p-6 sm:p-7">
      <div className="flex flex-col gap-4 border-b border-[color:var(--surface-border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--text-muted)]">
            Ledger
          </p>
          <h2 className="section-title mt-2 text-2xl font-semibold text-[color:var(--text)]">
            Recent transactions
          </h2>
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="inline-flex items-center gap-2 self-start rounded-2xl border border-[color:var(--surface-border)] bg-white/35 px-4 py-3 text-sm font-medium text-[color:var(--text)] transition hover:-translate-y-0.5 hover:bg-white/55 dark:bg-white/5 dark:hover:bg-white/10"
        >
          <SlidersHorizontal size={16} />
          {showFilters ? "Hide controls" : "Show controls"}
        </button>
      </div>

      <div className={`overflow-hidden transition-all duration-300 ${showFilters ? "mt-5 max-h-[400px] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="grid grid-cols-1 gap-4 rounded-[26px] border border-[color:var(--surface-border)] bg-white/30 p-4 dark:bg-white/5 md:grid-cols-3">
          <div className="md:col-span-3">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
              Search
            </label>
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[color:var(--text-muted)]" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl border border-[color:var(--surface-border)] bg-[color:var(--surface-strong)] py-3 pl-11 pr-4 text-[color:var(--text)] outline-none transition focus:border-[color:var(--accent)]"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
              Type
            </label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="w-full rounded-2xl border border-[color:var(--surface-border)] bg-[color:var(--surface-strong)] px-4 py-3 text-[color:var(--text)] outline-none transition focus:border-[color:var(--accent)]"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
              Category
            </label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value as any)}
              className="w-full rounded-2xl border border-[color:var(--surface-border)] bg-[color:var(--surface-strong)] px-4 py-3 text-[color:var(--text)] outline-none transition focus:border-[color:var(--accent)]"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
              Sort
            </label>
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="flex-1 rounded-2xl border border-[color:var(--surface-border)] bg-[color:var(--surface-strong)] px-4 py-3 text-[color:var(--text)] outline-none transition focus:border-[color:var(--accent)]"
              >
                <option value="date">Date</option>
                <option value="amount">Amount</option>
              </select>
              <button
                onClick={() =>
                  setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                }
                aria-label={`Sort ${
                  sortOrder === "asc" ? "descending" : "ascending"
                }`}
                className="rounded-2xl border border-[color:var(--surface-border)] bg-[color:var(--surface-strong)] px-4 py-3 text-sm font-semibold text-[color:var(--text)] transition hover:border-[color:var(--accent)]"
              >
                {sortOrder === "asc" ? "Asc" : "Desc"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-[26px] border border-[color:var(--surface-border)]">
        {filteredTransactions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px]">
              <thead className="bg-white/40 dark:bg-white/5">
                <tr>
                  <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                    Date
                  </th>
                  <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                    Description
                  </th>
                  <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                    Category
                  </th>
                  <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                    Flow
                  </th>
                  <th className="px-5 py-4 text-right text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                    Amount
                  </th>
                  {userRole === "admin" && (
                    <th className="px-5 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-[color:var(--text-muted)]">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="bg-transparent">
                {filteredTransactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="border-t border-[color:var(--surface-border)] transition hover:bg-white/35 dark:hover:bg-white/5"
                  >
                    <td className="px-5 py-4 text-sm text-[color:var(--text-muted)] whitespace-nowrap">
                      {formatDate(transaction.date)}
                    </td>
                    <td className="px-5 py-4 text-sm font-medium text-[color:var(--text)]">
                      {transaction.description}
                    </td>
                    <td className="px-5 py-4 text-sm">
                      <span className="inline-flex rounded-full border border-[color:var(--surface-border)] bg-white/45 px-3 py-1 text-xs font-semibold text-[color:var(--text)] dark:bg-white/10">
                        {transaction.category}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm">
                      <div
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                          transaction.type === "income"
                            ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                            : "bg-rose-500/10 text-rose-700 dark:text-rose-300"
                        }`}
                      >
                        {transaction.type === "income" ? (
                          <ArrowUpRight size={14} />
                        ) : (
                          <ArrowDownLeft size={14} />
                        )}
                        {transaction.type === "income" ? "Income" : "Expense"}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right text-sm font-semibold text-[color:var(--text)]">
                      {transaction.type === "income" ? "+" : "-"}
                      {formatCurrency(transaction.amount)}
                    </td>
                    {userRole === "admin" && (
                      <td className="px-5 py-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => onEdit?.(transaction)}
                            className="rounded-xl border border-[color:var(--surface-border)] bg-white/40 p-2 text-sky-700 transition hover:-translate-y-0.5 hover:bg-sky-500/10 dark:bg-white/5 dark:text-sky-300"
                            title="Edit"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => deleteTransaction(transaction.id)}
                            className="rounded-xl border border-[color:var(--surface-border)] bg-white/40 p-2 text-rose-700 transition hover:-translate-y-0.5 hover:bg-rose-500/10 dark:bg-white/5 dark:text-rose-300"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-14 text-center text-sm text-[color:var(--text-muted)]">
            No transactions match the current filters.
          </div>
        )}
      </div>

      <div className="mt-4 text-sm text-[color:var(--text-muted)]">
        Showing {filteredTransactions.length} of {transactions.length} transactions
      </div>
    </section>
  );
};

export default TransactionsList;
