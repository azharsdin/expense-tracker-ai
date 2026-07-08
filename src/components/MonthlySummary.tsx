import { formatMonthKey } from "@/lib/date";
import { MonthlySummary as MonthlySummaryData } from "@/lib/monthly-summary";

type MonthlySummaryProps = {
  summary: MonthlySummaryData;
};

const currencyFormatter = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
});

export default function MonthlySummary({ summary }: MonthlySummaryProps) {
  const cards = [
    {
      label: "Budgeted",
      value: currencyFormatter.format(summary.totalBudgeted),
    },
    {
      label: "Spent",
      value: currencyFormatter.format(summary.totalSpent),
    },
    {
      label: "Remaining",
      value: currencyFormatter.format(summary.totalRemaining),
    },
  ];

  return (
    <section className="mt-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-2xl font-bold text-gray-950">
            Monthly Summary
          </h3>

          <p className="mt-1 text-gray-600">
            {formatMonthKey(summary.month)}
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-lg border bg-white p-5 shadow-sm"
          >
            <p className="text-sm font-medium uppercase text-gray-500">
              {card.label}
            </p>

            <p className="mt-3 text-2xl font-bold text-gray-950">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border bg-white shadow-sm">
        {summary.categories.length === 0 ? (
          <p className="p-6 text-gray-600">
            Add budgets or expenses to see category progress.
          </p>
        ) : (
          <div className="divide-y">
            {summary.categories.map((category) => (
              <div key={category.category} className="p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-gray-950">
                      {category.category}
                    </p>

                    <p className="mt-1 text-sm text-gray-600">
                      {currencyFormatter.format(category.spent)} spent of{" "}
                      {currencyFormatter.format(category.budgeted)}
                    </p>
                  </div>

                  <p
                    className={
                      category.remaining < 0
                        ? "text-sm font-semibold text-red-600"
                        : "text-sm font-semibold text-green-700"
                    }
                  >
                    {currencyFormatter.format(category.remaining)} remaining
                  </p>
                </div>

                <progress
                  className="mt-4 h-2 w-full overflow-hidden rounded"
                  max={100}
                  value={Math.min(category.percentUsed, 100)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
