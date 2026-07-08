import { BudgetVarianceRow } from "@/lib/reports";

type BudgetVarianceReportProps = {
  rows: BudgetVarianceRow[];
  hasBudgetSetupError: boolean;
};

const currencyFormatter = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
});

export default function BudgetVarianceReport({
  rows,
  hasBudgetSetupError,
}: BudgetVarianceReportProps) {
  return (
    <section className="rounded-lg border bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-gray-950">
        Budget Variance
      </h3>

      <p className="mt-1 text-sm text-gray-600">
        Current-month spend compared with category budgets.
      </p>

      {hasBudgetSetupError ? (
        <p className="mt-6 text-amber-700">
          Budgets are unavailable. Check the budgets table setup.
        </p>
      ) : rows.length === 0 ? (
        <p className="mt-6 text-gray-600">
          Add current-month budgets to compare planned and actual spending.
        </p>
      ) : (
        <div className="mt-6 overflow-hidden rounded border">
          <div className="grid grid-cols-4 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-600">
            <p>Category</p>
            <p>Budgeted</p>
            <p>Spent</p>
            <p>Variance</p>
          </div>

          <div className="divide-y">
            {rows.map((row) => (
              <div
                key={row.category}
                className="grid grid-cols-4 px-4 py-3 text-sm"
              >
                <p className="font-medium text-gray-950">
                  {row.category}
                </p>
                <p>{currencyFormatter.format(row.budgeted)}</p>
                <p>{currencyFormatter.format(row.spent)}</p>
                <p
                  className={
                    row.variance < 0
                      ? "font-semibold text-red-600"
                      : "font-semibold text-green-700"
                  }
                >
                  {currencyFormatter.format(row.variance)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
