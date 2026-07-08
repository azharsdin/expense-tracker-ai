import { redirect } from "next/navigation";
import BudgetForm from "@/components/BudgetForm";
import BudgetList from "@/components/BudgetList";
import MonthlySummary from "@/components/MonthlySummary";
import { getBudgets } from "@/lib/budgets";
import { getCurrentMonthKey } from "@/lib/date";
import { getExpenses } from "@/lib/expenses";
import { getMonthlySummary } from "@/lib/monthly-summary";
import { createClient } from "@/lib/supabase/server";

export default async function BudgetsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const currentMonth = getCurrentMonthKey();
  const expenses = await getExpenses();
  const budgetResult = await getBudgets(currentMonth)
    .then((budgets) => ({
      budgets,
      hasBudgetSetupError: false,
    }))
    .catch(() => ({
      budgets: [],
      hasBudgetSetupError: true,
    }));
  const summary = getMonthlySummary(
    currentMonth,
    expenses,
    budgetResult.budgets,
  );

  return (
    <>
      <h2 className="text-3xl font-bold">Budgets</h2>

      <p className="mt-2 text-gray-600">
        Plan monthly category limits and compare them against spending.
      </p>

      {budgetResult.hasBudgetSetupError ? (
        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-6 text-amber-900">
          <h3 className="text-lg font-semibold">
            Budgets table setup required
          </h3>

          <p className="mt-2">
            Create the Supabase budgets table from docs before adding budgets.
          </p>
        </div>
      ) : (
        <>
          <BudgetForm defaultMonth={currentMonth} />

          <MonthlySummary summary={summary} />

          <BudgetList budgets={budgetResult.budgets} />
        </>
      )}
    </>
  );
}
