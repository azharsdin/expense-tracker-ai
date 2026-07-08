import { MonthlyTrendRow } from "@/lib/reports";

type MonthlyTrendChartProps = {
  rows: MonthlyTrendRow[];
};

const currencyFormatter = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
});

export default function MonthlyTrendChart({ rows }: MonthlyTrendChartProps) {
  return (
    <section className="rounded-lg border bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-gray-950">
        Six-Month Trend
      </h3>

      <p className="mt-1 text-sm text-gray-600">
        Monthly spending across the most recent six months.
      </p>

      <div className="mt-6 space-y-5">
        {rows.map((row) => (
          <div key={row.month}>
            <div className="flex items-center justify-between gap-4">
              <p className="font-medium text-gray-950">
                {row.label}
              </p>

              <p className="text-sm font-semibold text-gray-700">
                {currencyFormatter.format(row.amount)}
              </p>
            </div>

            <progress
              className="mt-2 h-2 w-full overflow-hidden rounded"
              max={100}
              value={row.percentOfPeak}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
