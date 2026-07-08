import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getBudgets } from "@/lib/budgets";
import { formatMonthKey, getCurrentMonthKey } from "@/lib/date";
import { getExpenses } from "@/lib/expenses";
import { getMonthlySummary } from "@/lib/monthly-summary";

const currencyFormatter = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
});

const expenseDateFormatter = new Intl.DateTimeFormat("en-MY", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const expenses = await getExpenses();
  const currentMonth = getCurrentMonthKey();
  const budgetResult = await getBudgets(currentMonth)
    .then((budgets) => ({
      budgets,
      hasBudgetSetupError: false,
    }))
    .catch(() => ({
      budgets: [],
      hasBudgetSetupError: true,
    }));
  const monthlySummary = getMonthlySummary(
    currentMonth,
    expenses,
    budgetResult.budgets,
  );
  const totalSpend = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0,
  );
  const latestExpense = expenses[0];
  const latestExpenseValue = latestExpense
    ? currencyFormatter.format(Number(latestExpense.amount))
    : "No expenses";
  const latestExpenseMeta = latestExpense
    ? `${latestExpense.category} on ${expenseDateFormatter.format(new Date(latestExpense.expense_date))}`
    : "Add an expense to see recent activity.";
  const cards = [
    {
      label: "Total Spend",
      value: currencyFormatter.format(totalSpend),
      helper: `${expenses.length} expense(s) tracked`,
    },
    {
      label: "This Month",
      value: currencyFormatter.format(monthlySummary.totalSpent),
      helper: formatMonthKey(currentMonth),
    },
    {
      label: "Monthly Budget",
      value: budgetResult.hasBudgetSetupError
        ? "Not set up"
        : currencyFormatter.format(monthlySummary.totalBudgeted),
      helper: budgetResult.hasBudgetSetupError
        ? "Create the budgets table"
        : `${budgetResult.budgets.length} budget(s) active`,
    },
    {
      label: "Budget Remaining",
      value: budgetResult.hasBudgetSetupError
        ? "Not set up"
        : currencyFormatter.format(monthlySummary.totalRemaining),
      helper: budgetResult.hasBudgetSetupError
        ? "Budgets unavailable"
        : "Current month balance",
    },
    {
      label: "Latest Expense",
      value: latestExpenseValue,
      helper: latestExpenseMeta,
    },
  ];

  return (
    <>
      <h2 className="text-3xl font-bold">
        Welcome back
      </h2>

      <p className="mt-2 text-gray-600">
        Signed in as <strong>{user.email}</strong>
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <section
            key={card.label}
            className="rounded-lg border bg-white p-6 shadow-sm"
          >
            <h3 className="text-sm font-medium uppercase text-gray-500">
              {card.label}
            </h3>

            <p className="mt-4 text-2xl font-bold text-gray-950">
              {card.value}
            </p>

            <p className="mt-2 text-sm text-gray-600">
              {card.helper}
            </p>
          </section>
        ))}
      </div>
    </>
  );
}
