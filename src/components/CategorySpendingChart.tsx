import { CategoryReportRow } from "@/lib/reports";

type CategorySpendingChartProps = {
  rows: CategoryReportRow[];
};

const currencyFormatter = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
});

export default function CategorySpendingChart({
  rows,
}: CategorySpendingChartProps) {
  return (
    <section className="rounded-lg border bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-gray-950">
        Category Spending
      </h3>

      <p className="mt-1 text-sm text-gray-600">
        Current month spend grouped by category.
      </p>

      {rows.length === 0 ? (
        <p className="mt-6 text-gray-600">
          No current-month expenses to chart.
        </p>
      ) : (
        <div className="mt-6 space-y-5">
          {rows.map((row) => (
            <div key={row.category}>
              <div className="flex items-center justify-between gap-4">
                <p className="font-medium text-gray-950">
                  {row.category}
                </p>

                <p className="text-sm font-semibold text-gray-700">
                  {currencyFormatter.format(row.amount)}
                </p>
              </div>

              <progress
                className="mt-2 h-2 w-full overflow-hidden rounded"
                max={100}
                value={row.percentOfTotal}
              />

              <p className="mt-1 text-xs text-gray-500">
                {row.percentOfTotal}% of current-month spend
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
