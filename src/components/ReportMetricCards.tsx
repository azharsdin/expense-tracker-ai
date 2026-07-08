import { ReportMetric } from "@/lib/reports";

type ReportMetricCardsProps = {
  metrics: ReportMetric[];
};

export default function ReportMetricCards({ metrics }: ReportMetricCardsProps) {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <section
          key={metric.label}
          className="rounded-lg border bg-white p-6 shadow-sm"
        >
          <h3 className="text-sm font-medium uppercase text-gray-500">
            {metric.label}
          </h3>

          <p className="mt-4 text-2xl font-bold text-gray-950">
            {metric.value}
          </p>

          <p className="mt-2 text-sm text-gray-600">
            {metric.helper}
          </p>
        </section>
      ))}
    </div>
  );
}
