import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Transaction, Category, TransactionType } from "../../types";
import useDashboardStore from "../../store/dashboardStore";

interface TransactionFormProps {
  isOpen: boolean;
  onClose: () => void;
  transaction?: Transaction;
}

interface FormData {
  date: string;
  amount: string;
  category: Category;
  type: TransactionType;
  description: string;
}

const fieldClassName =
  "w-full rounded-2xl border border-[color:var(--surface-border)] bg-[color:var(--surface-strong)] px-4 py-3 text-[color:var(--text)] outline-none transition focus:border-[color:var(--accent)]";

const TransactionForm: React.FC<TransactionFormProps> = ({
  isOpen,
  onClose,
  transaction,
}) => {
  const { addTransaction, editTransaction } = useDashboardStore();

  const [formData, setFormData] = useState<FormData>({
    date: new Date().toISOString().split("T")[0],
    amount: "",
    category: Category.OTHER,
    type: "expense" as TransactionType,
    description: "",
  });

  useEffect(() => {
    if (transaction) {
      setFormData({
        date: transaction.date,
        amount: transaction.amount.toString(),
        category: transaction.category,
        type: transaction.type,
        description: transaction.description,
      });
    } else {
      setFormData({
        date: new Date().toISOString().split("T")[0],
        amount: "",
        category: Category.OTHER,
        type: "expense" as TransactionType,
        description: "",
      });
    }
  }, [transaction, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const parsedAmount = parseFloat(formData.amount);
    const trimmedDescription = formData.description.trim();

    if (!formData.amount || !trimmedDescription || Number.isNaN(parsedAmount)) {
      alert("Please fill all required fields");
      return;
    }

    if (parsedAmount <= 0) {
      alert("Amount must be greater than 0");
      return;
    }

    const transactionData = {
      date: formData.date,
      amount: parsedAmount,
      category: formData.category,
      type: formData.type,
      description: trimmedDescription,
    };

    if (transaction) {
      editTransaction(transaction.id, transactionData);
    } else {
      addTransaction(transactionData);
    }

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-md">
      <div className="glass-panel w-full max-w-lg rounded-[32px]">
        <div className="flex items-start justify-between gap-4 border-b border-[color:var(--surface-border)] px-6 py-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--text-muted)]">
              {transaction ? "Update entry" : "New entry"}
            </p>
            <h2 className="section-title mt-2 text-2xl font-semibold text-[color:var(--text)]">
              {transaction ? "Edit transaction" : "Add transaction"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-2xl border border-[color:var(--surface-border)] bg-white/35 p-2 text-[color:var(--text)] transition hover:bg-white/55 dark:bg-white/5 dark:hover:bg-white/10"
            aria-label="Close transaction form"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
                Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) =>
                  setFormData({ ...formData, date: e.target.value })
                }
                className={fieldClassName}
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
                Amount
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({ ...formData, amount: e.target.value })
                }
                placeholder="0.00"
                className={fieldClassName}
                required
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
                Type
              </label>
              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    type: e.target.value as "income" | "expense",
                  })
                }
                className={fieldClassName}
                required
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value as Category,
                  })
                }
                className={fieldClassName}
                required
              >
                {Object.values(Category).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--text-muted)]">
              Description
            </label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Write a clear note for this transaction"
              className={fieldClassName}
              required
            />
          </div>

          <div className="flex flex-col gap-3 border-t border-[color:var(--surface-border)] pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl border border-[color:var(--surface-border)] bg-white/35 px-5 py-3 font-medium text-[color:var(--text)] transition hover:bg-white/55 dark:bg-white/5 dark:hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-2xl bg-[color:var(--accent)] px-5 py-3 font-semibold text-white transition hover:bg-[color:var(--accent-strong)]"
            >
              {transaction ? "Save changes" : "Create transaction"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;
