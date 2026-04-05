import React, { useEffect, useState } from "react";
import Header from "./components/Navigation/Header";
import DashboardOverview from "./components/Dashboard/DashboardOverview";
import TransactionsList from "./components/Transactions/TransactionsList";
import TransactionForm from "./components/Transactions/TransactionForm";
import Insights from "./components/Insights/Insights";
import { Transaction } from "./types";
import useDashboardStore, { initializeStore } from "./store/dashboardStore";

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | undefined>(undefined);
  const darkMode = useDashboardStore((state) => state.darkMode);
  const transactions = useDashboardStore((state) => state.transactions);

  useEffect(() => {
    initializeStore();
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      return;
    }

    document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingTransaction(undefined);
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="app-shell min-h-screen overflow-hidden transition-colors duration-500">
        <Header
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />

        <main className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          <div className="animate-rise-in space-y-8">
            <DashboardOverview
              onAddTransaction={() => {
                setEditingTransaction(undefined);
                setIsFormOpen(true);
              }}
            />

            <div className="grid grid-cols-1 gap-8 xl:grid-cols-[1.05fr_1.35fr]">
              <Insights transactions={transactions} />
              <TransactionsList onEdit={handleEditTransaction} />
            </div>
          </div>
        </main>

        <TransactionForm
          isOpen={isFormOpen}
          onClose={handleCloseForm}
          transaction={editingTransaction}
        />

        <footer className="relative z-10 mt-14 border-t border-[color:var(--surface-border)]/80 px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 text-sm text-[color:var(--text-muted)] md:flex-row md:items-center md:justify-between">
            <p>Ledger view for personal finance, built with a crafted React UI.</p>
            <p>2026 Zorvyn Finance Workspace</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
