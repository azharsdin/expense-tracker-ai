import { formatMonthKey, getMonthKey, getRecentMonthKeys } from "@/lib/date";
import { Budget } from "@/types/budget";
import { Expense } from "@/types/expense";

export type ReportMetric = {
  label: string;
  value: string;
  helper: string;
};

export type CategoryReportRow = {
  category: string;
  amount: number;
  percentOfTotal: number;
};

export type MonthlyTrendRow = {
  month: string;
  label: string;
  amount: number;
  percentOfPeak: number;
};

export type BudgetVarianceRow = {
  category: string;
  budgeted: number;
  spent: number;
  variance: number;
  percentUsed: number;
};

export type ReportsData = {
  metrics: ReportMetric[];
  categoryRows: CategoryReportRow[];
  monthlyTrendRows: MonthlyTrendRow[];
  budgetVarianceRows: BudgetVarianceRow[];
};

const currencyFormatter = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
});

function normalizeCategory(category: string) {
  return category.trim().toLowerCase();
}

function getCurrentMonthExpenses(expenses: Expense[], currentMonth: string) {
  return expenses.filter((expense) => (
    expense.expense_date.startsWith(currentMonth)
  ));
}

function getCategoryRows(expenses: Expense[]): CategoryReportRow[] {
  const totals = new Map<string, {
    label: string;
    amount: number;
  }>();
  const totalSpent = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0,
  );

  for (const expense of expenses) {
    const key = normalizeCategory(expense.category);
    const current = totals.get(key);

    totals.set(key, {
      label: current?.label ?? expense.category,
      amount: (current?.amount ?? 0) + Number(expense.amount),
    });
  }

  return Array.from(totals.values())
    .map((row) => ({
      category: row.label,
      amount: row.amount,
      percentOfTotal: totalSpent > 0
        ? Math.round((row.amount / totalSpent) * 100)
        : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
}

function getMonthlyTrendRows(expenses: Expense[]): MonthlyTrendRow[] {
  const months = getRecentMonthKeys(6);
  const totals = new Map(months.map((month) => [month, 0]));

  for (const expense of expenses) {
    const month = getMonthKey(new Date(expense.expense_date));

    if (totals.has(month)) {
      totals.set(month, (totals.get(month) ?? 0) + Number(expense.amount));
    }
  }

  const peak = Math.max(...Array.from(totals.values()), 0);

  return months.map((month) => {
    const amount = totals.get(month) ?? 0;

    return {
      month,
      label: formatMonthKey(month),
      amount,
      percentOfPeak: peak > 0 ? Math.round((amount / peak) * 100) : 0,
    };
  });
}

function getBudgetVarianceRows(
  expenses: Expense[],
  budgets: Budget[],
): BudgetVarianceRow[] {
  const spentByCategory = new Map<string, number>();

  for (const expense of expenses) {
    const key = normalizeCategory(expense.category);

    spentByCategory.set(
      key,
      (spentByCategory.get(key) ?? 0) + Number(expense.amount),
    );
  }

  return budgets
    .map((budget) => {
      const budgeted = Number(budget.amount);
      const spent = spentByCategory.get(normalizeCategory(budget.category)) ?? 0;

      return {
        category: budget.category,
        budgeted,
        spent,
        variance: budgeted - spent,
        percentUsed: budgeted > 0 ? Math.round((spent / budgeted) * 100) : 0,
      };
    })
    .sort((a, b) => a.category.localeCompare(b.category));
}

export function getReportsData(
  expenses: Expense[],
  budgets: Budget[],
  currentMonth: string,
): ReportsData {
  const currentMonthExpenses = getCurrentMonthExpenses(expenses, currentMonth);
  const totalSpent = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0,
  );
  const currentMonthSpent = currentMonthExpenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0,
  );
  const averageExpense = expenses.length > 0
    ? totalSpent / expenses.length
    : 0;
  const topCategory = getCategoryRows(currentMonthExpenses)[0];

  return {
    metrics: [
      {
        label: "Total Spend",
        value: currencyFormatter.format(totalSpent),
        helper: `${expenses.length} expense(s) recorded`,
      },
      {
        label: "Current Month",
        value: currencyFormatter.format(currentMonthSpent),
        helper: formatMonthKey(currentMonth),
      },
      {
        label: "Average Expense",
        value: currencyFormatter.format(averageExpense),
        helper: "Across all recorded expenses",
      },
      {
        label: "Top Category",
        value: topCategory?.category ?? "No spending",
        helper: topCategory
          ? currencyFormatter.format(topCategory.amount)
          : "Add expenses to see rankings",
      },
    ],
    categoryRows: getCategoryRows(currentMonthExpenses),
    monthlyTrendRows: getMonthlyTrendRows(expenses),
    budgetVarianceRows: getBudgetVarianceRows(currentMonthExpenses, budgets),
  };
}
