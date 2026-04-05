import { create } from "zustand";
import { DashboardState, Transaction, Role } from "../types";
import { MOCK_TRANSACTIONS } from "../utils/mockData";

interface DashboardStore extends DashboardState {
  setUserRole: (role: Role) => void;
  setDarkMode: (enabled: boolean) => void;
  setFilterType: (type: DashboardState["filterType"]) => void;
  setFilterCategory: (category: DashboardState["filterCategory"]) => void;
  setSearchQuery: (query: string) => void;
  setSortBy: (by: "date" | "amount") => void;
  setSortOrder: (order: "asc" | "desc") => void;
  addTransaction: (transaction: Omit<Transaction, "id">) => void;
  editTransaction: (id: string, transaction: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  resetFilters: () => void;
}

const useDashboardStore = create<DashboardStore>((set) => ({
  transactions: MOCK_TRANSACTIONS,
  userRole: "viewer",
  darkMode: false,
  filterType: "all",
  filterCategory: "all",
  searchQuery: "",
  sortBy: "date",
  sortOrder: "desc",

  setUserRole: (role) =>
    set((state) => {
      if (state.userRole !== role) {
        localStorage.setItem("userRole", role);
      }
      return { userRole: role };
    }),

  setDarkMode: (enabled) => {
    localStorage.setItem("darkMode", String(enabled));
    set({ darkMode: enabled });
  },

  setFilterType: (type) => set({ filterType: type }),

  setFilterCategory: (category) => set({ filterCategory: category }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  setSortBy: (by) => set({ sortBy: by }),

  setSortOrder: (order) => set({ sortOrder: order }),

  addTransaction: (transaction) =>
    set((state) => {
      const newTransaction: Transaction = {
        ...transaction,
        id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };
      const updated = [newTransaction, ...state.transactions];
      localStorage.setItem("transactions", JSON.stringify(updated));
      return { transactions: updated };
    }),

  editTransaction: (id, transaction) =>
    set((state) => {
      const updated = state.transactions.map((txn) =>
        txn.id === id ? { ...transaction, id } : txn
      );
      localStorage.setItem("transactions", JSON.stringify(updated));
      return { transactions: updated };
    }),

  deleteTransaction: (id) =>
    set((state) => {
      const updated = state.transactions.filter((txn) => txn.id !== id);
      localStorage.setItem("transactions", JSON.stringify(updated));
      return { transactions: updated };
    }),

  resetFilters: () =>
    set({
      filterType: "all",
      filterCategory: "all",
      searchQuery: "",
    }),
}));

// Initialize from localStorage on mount
let hasInitializedStore = false;

export const initializeStore = () => {
  if (hasInitializedStore) {
    return;
  }

  hasInitializedStore = true;

  const stored = localStorage.getItem("transactions");
  const storedRole = localStorage.getItem("userRole") as Role | null;
  const storedDarkMode = localStorage.getItem("darkMode");

  if (stored) {
    try {
      const parsedTransactions = JSON.parse(stored) as Transaction[];
      if (Array.isArray(parsedTransactions)) {
        useDashboardStore.setState({ transactions: parsedTransactions });
      }
    } catch {
      localStorage.removeItem("transactions");
    }
  }
  if (storedRole === "viewer" || storedRole === "admin") {
    useDashboardStore.setState({ userRole: storedRole });
  }
  if (storedDarkMode) {
    useDashboardStore.setState({ darkMode: storedDarkMode === "true" });
  }
};

export default useDashboardStore;
