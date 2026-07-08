import { redirect } from "next/navigation";
import BudgetVarianceReport from "@/components/BudgetVarianceReport";
import CategorySpendingChart from "@/components/CategorySpendingChart";
import MonthlyTrendChart from "@/components/MonthlyTrendChart";
import ReportMetricCards from "@/components/ReportMetricCards";
import { getBudgets } from "@/lib/budgets";
import { getCurrentMonthKey } from "@/lib/date";
import { getExpenses } from "@/lib/expenses";
import { getReportsData } from "@/lib/reports";
import { createClient } from "@/lib/supabase/server";

export default async function ReportsPage() {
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
  const reportsData = getReportsData(
    expenses,
    budgetResult.budgets,
    currentMonth,
  );

  return (
    <>
      <h2 className="text-3xl font-bold">Reports</h2>

      <p className="mt-2 text-gray-600">
        Review spending patterns, category mix, and budget variance.
      </p>

      <ReportMetricCards metrics={reportsData.metrics} />

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <CategorySpendingChart rows={reportsData.categoryRows} />

        <MonthlyTrendChart rows={reportsData.monthlyTrendRows} />
      </div>

      <div className="mt-6">
        <BudgetVarianceReport
          rows={reportsData.budgetVarianceRows}
          hasBudgetSetupError={budgetResult.hasBudgetSetupError}
        />
      </div>
    </>
  );
}
