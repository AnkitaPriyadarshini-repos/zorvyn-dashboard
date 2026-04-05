export type Role = "viewer" | "admin";

export type TransactionType = "income" | "expense";

export enum Category {
  SALARY = "Salary",
  FREELANCE = "Freelance",
  FOOD = "Food",
  TRANSPORT = "Transport",
  UTILITIES = "Utilities",
  ENTERTAINMENT = "Entertainment",
  SHOPPING = "Shopping",
  HEALTHCARE = "Healthcare",
  INVESTMENTS = "Investments",
  SAVINGS = "Savings",
  DIVIDEND = "Dividend",
  BONUS = "Bonus",
  OTHER = "Other",
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: Category;
  type: TransactionType;
  description: string;
  tags?: string[];
}

export interface DashboardState {
  transactions: Transaction[];
  userRole: Role;
  darkMode: boolean;
  filterType: TransactionType | "all";
  filterCategory: Category | "all";
  searchQuery: string;
  sortBy: "date" | "amount";
  sortOrder: "asc" | "desc";
}

export interface SummaryData {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
  monthlyIncome: number;
  monthlyExpense: number;
}
