import BudgetCard from "@/components/BudgetCard";
import { Budget } from "@/types/budget";

type BudgetListProps = {
  budgets: Budget[];
};

export default function BudgetList({ budgets }: BudgetListProps) {
  if (budgets.length === 0) {
    return (
      <div className="mt-6 rounded-lg border border-dashed bg-white p-8 text-center">
        <h3 className="text-lg font-semibold text-gray-900">
          No budgets yet
        </h3>

        <p className="mt-2 text-gray-600">
          Add a monthly category budget to compare spending against a plan.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      {budgets.map((budget) => (
        <BudgetCard key={budget.id} budget={budget} />
      ))}
    </div>
  );
}
