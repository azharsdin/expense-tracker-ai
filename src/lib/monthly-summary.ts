import { Budget } from "@/types/budget";
import { Expense } from "@/types/expense";

export type MonthlyCategorySummary = {
  category: string;
  budgeted: number;
  spent: number;
  remaining: number;
  percentUsed: number;
};

export type MonthlySummary = {
  month: string;
  totalBudgeted: number;
  totalSpent: number;
  totalRemaining: number;
  categories: MonthlyCategorySummary[];
};

function normalizeCategory(category: string) {
  return category.trim().toLowerCase();
}

export function getMonthlySummary(
  month: string,
  expenses: Expense[],
  budgets: Budget[],
): MonthlySummary {
  const spentByCategory = new Map<string, number>();
  const categoryLabels = new Map<string, string>();

  for (const expense of expenses) {
    if (!expense.expense_date.startsWith(month)) {
      continue;
    }

    const key = normalizeCategory(expense.category);
    categoryLabels.set(key, expense.category);
    spentByCategory.set(
      key,
      (spentByCategory.get(key) ?? 0) + Number(expense.amount),
    );
  }

  const categories = budgets.map((budget) => {
    const key = normalizeCategory(budget.category);
    const spent = spentByCategory.get(key) ?? 0;
    const budgeted = Number(budget.amount);

    categoryLabels.set(key, budget.category);
    spentByCategory.delete(key);

    return {
      category: budget.category,
      budgeted,
      spent,
      remaining: budgeted - spent,
      percentUsed: budgeted > 0 ? Math.round((spent / budgeted) * 100) : 0,
    };
  });

  for (const [key, spent] of spentByCategory.entries()) {
    categories.push({
      category: categoryLabels.get(key) ?? key,
      budgeted: 0,
      spent,
      remaining: -spent,
      percentUsed: 100,
    });
  }

  const totalBudgeted = categories.reduce(
    (total, category) => total + category.budgeted,
    0,
  );
  const totalSpent = categories.reduce(
    (total, category) => total + category.spent,
    0,
  );

  return {
    month,
    totalBudgeted,
    totalSpent,
    totalRemaining: totalBudgeted - totalSpent,
    categories: categories.sort((a, b) => a.category.localeCompare(b.category)),
  };
}
