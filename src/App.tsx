import React, { useState, useEffect } from "react";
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
  const { darkMode } = useDashboardStore();

  useEffect(() => {
    initializeStore();
    if (darkMode) {
      document.documentElement.classList.add("dark");
    }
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
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 transition-colors duration-300">
        {/* Header */}
        <Header
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Dashboard Overview */}
          <DashboardOverview
            onAddTransaction={() => {
              setEditingTransaction(undefined);
              setIsFormOpen(true);
            }}
          />

          {/* Insights Section */}
          <div className="mt-8">
            <Insights transactions={useDashboardStore.getState().transactions} />
          </div>

          {/* Transactions Section */}
          <div className="mt-8">
            <TransactionsList onEdit={handleEditTransaction} />
          </div>
        </main>

        {/* Transaction Form Modal */}
        <TransactionForm
          isOpen={isFormOpen}
          onClose={handleCloseForm}
          transaction={editingTransaction}
        />

        {/* Footer */}
        <footer className="mt-16 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-slate-800 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600 dark:text-gray-400">
            <p>
              Finance Dashboard © 2026. Built with React, TypeScript, and
              Tailwind CSS.
            </p>
            <p className="mt-2">
              This is a demonstration dashboard for personal finance tracking.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
