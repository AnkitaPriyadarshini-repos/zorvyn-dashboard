import { Transaction, Category, SummaryData } from "../types";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const getMonthKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;

const isSameMonth = (date: string, now: Date) => {
  const currentMonthKey = getMonthKey(now);
  const txnDate = new Date(date);
  return getMonthKey(txnDate) === currentMonthKey;
};

// Mock transaction data
export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "txn_1",
    date: "2026-04-05",
    amount: 5000,
    category: Category.SALARY,
    type: "income",
    description: "Monthly Salary",
  },
  {
    id: "txn_2",
    date: "2026-04-04",
    amount: 150,
    category: Category.FOOD,
    type: "expense",
    description: "Groceries",
  },
  {
    id: "txn_3",
    date: "2026-04-03",
    amount: 60,
    category: Category.TRANSPORT,
    type: "expense",
    description: "Gas",
  },
  {
    id: "txn_4",
    date: "2026-04-02",
    amount: 100,
    category: Category.ENTERTAINMENT,
    type: "expense",
    description: "Movie & Dinner",
  },
  {
    id: "txn_5",
    date: "2026-04-01",
    amount: 1200,
    category: Category.FREELANCE,
    type: "income",
    description: "Project Rate",
  },
  {
    id: "txn_6",
    date: "2026-03-31",
    amount: 80,
    category: Category.UTILITIES,
    type: "expense",
    description: "Electricity Bill",
  },
  {
    id: "txn_7",
    date: "2026-03-30",
    amount: 250,
    category: Category.SHOPPING,
    type: "expense",
    description: "New Clothes",
  },
  {
    id: "txn_8",
    date: "2026-03-29",
    amount: 500,
    category: Category.INVESTMENTS,
    type: "expense",
    description: "Stock Purchase",
  },
  {
    id: "txn_9",
    date: "2026-03-28",
    amount: 45,
    category: Category.HEALTHCARE,
    type: "expense",
    description: "Pharmacy",
  },
  {
    id: "txn_10",
    date: "2026-03-27",
    amount: 200,
    category: Category.SAVINGS,
    type: "expense",
    description: "Monthly Savings",
  },
  {
    id: "txn_11",
    date: "2026-03-26",
    amount: 800,
    category: Category.BONUS,
    type: "income",
    description: "Performance Bonus",
  },
  {
    id: "txn_12",
    date: "2026-03-25",
    amount: 120,
    category: Category.FOOD,
    type: "expense",
    description: "Restaurant",
  },
];

export const calculateSummary = (transactions: Transaction[]): SummaryData => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const summary: SummaryData = {
    totalBalance: 0,
    totalIncome: 0,
    totalExpense: 0,
    monthlyIncome: 0,
    monthlyExpense: 0,
  };

  transactions.forEach((txn) => {
    if (txn.type === "income") {
      summary.totalIncome += txn.amount;
    } else {
      summary.totalExpense += txn.amount;
    }

    const txnDate = new Date(txn.date);
    const txnMonth = txnDate.getMonth();
    const txnYear = txnDate.getFullYear();

    if (txnMonth === currentMonth && txnYear === currentYear) {
      if (txn.type === "income") {
        summary.monthlyIncome += txn.amount;
      } else {
        summary.monthlyExpense += txn.amount;
      }
    }
  });

  summary.totalBalance = summary.totalIncome - summary.totalExpense;

  return summary;
};

export const getLastMonthsData = (
  transactions: Transaction[],
  months: number = 6
) => {
  const now = new Date();
  const monthlyData: Record<
    string,
    { label: string; income: number; expense: number }
  > = {};

  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthKey = getMonthKey(date);
    monthlyData[monthKey] = {
      label: date.toLocaleString("en-US", { month: "short" }),
      income: 0,
      expense: 0,
    };
  }

  transactions.forEach((txn) => {
    const txnDate = new Date(txn.date);
    const txnMonth = getMonthKey(txnDate);

    if (monthlyData[txnMonth]) {
      if (txn.type === "income") {
        monthlyData[txnMonth].income += txn.amount;
      } else {
        monthlyData[txnMonth].expense += txn.amount;
      }
    }
  });

  return Object.values(monthlyData).map(({ label, income, expense }) => ({
    month: label,
    income,
    expense,
  }));
};

export const getCategoryBreakdown = (transactions: Transaction[]) => {
  const breakdown: Record<string, number> = {};

  transactions
    .filter((txn) => txn.type === "expense")
    .forEach((txn) => {
      breakdown[txn.category] = (breakdown[txn.category] || 0) + txn.amount;
    });

  return Object.entries(breakdown)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

export const filterAndSortTransactions = (
  transactions: Transaction[],
  filters: {
    type: string;
    category: string;
    search: string;
    sortBy: "date" | "amount";
    sortOrder: "asc" | "desc";
  }
) => {
  let filtered = [...transactions];

  // Filter by type
  if (filters.type !== "all") {
    filtered = filtered.filter((txn) => txn.type === filters.type);
  }

  // Filter by category
  if (filters.category !== "all") {
    filtered = filtered.filter((txn) => txn.category === filters.category);
  }

  // Search by description
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter((txn) =>
      txn.description.toLowerCase().includes(searchLower)
    );
  }

  // Sort
  filtered.sort((a, b) => {
    let comparison = 0;

    if (filters.sortBy === "date") {
      comparison = new Date(b.date).getTime() - new Date(a.date).getTime();
    } else {
      comparison = b.amount - a.amount;
    }

    return filters.sortOrder === "asc" ? -comparison : comparison;
  });

  return filtered;
};

export const formatCurrency = (amount: number): string => {
  return currencyFormatter.format(amount);
};

export const formatDate = (date: string): string => {
  return dateFormatter.format(new Date(date));
};

export const getInsights = (transactions: Transaction[]) => {
  const categoryBreakdown = getCategoryBreakdown(transactions);
  const summary = calculateSummary(transactions);

  const insights: string[] = [];

  if (categoryBreakdown.length > 0) {
    const topCategory = categoryBreakdown[0];
    insights.push(
      `Your highest spending category is ${topCategory.name} with ${formatCurrency(topCategory.value)}`
    );
  }

  if (summary.monthlyExpense > 0) {
    const monthlyExpenses = transactions.filter(
      (t) => t.type === "expense" && isSameMonth(t.date, new Date())
    );
    const averageExpense =
      monthlyExpenses.length > 0
        ? summary.monthlyExpense / monthlyExpenses.length
        : 0;
    insights.push(
      `Your average expense transaction this month is ${formatCurrency(
        averageExpense
      )}`
    );
  }

  if (summary.monthlyIncome > summary.monthlyExpense) {
    const savingsRate = (
      ((summary.monthlyIncome - summary.monthlyExpense) / summary.monthlyIncome) *
      100
    ).toFixed(1);
    insights.push(
      `Great! You have a savings rate of ${savingsRate}% this month`
    );
  }

  return insights;
};
