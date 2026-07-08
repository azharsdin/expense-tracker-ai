import ExpenseCard from "@/components/ExpenseCard";
import { Expense } from "@/types/expense";

type ExpenseListProps = {
  expenses: Expense[];
};

export default function ExpenseList({ expenses }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="mt-6 rounded-lg border border-dashed bg-white p-8 text-center">
        <h3 className="text-lg font-semibold text-gray-900">
          No expenses yet
        </h3>

        <p className="mt-2 text-gray-600">
          Add your first expense to start tracking spending.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      {expenses.map((expense) => (
        <ExpenseCard key={expense.id} expense={expense} />
      ))}
    </div>
  );
}
