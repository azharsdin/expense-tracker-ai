import { getExpenses } from "@/lib/expenses";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";

export default async function ExpensesPage() {
  const expenses = await getExpenses();
  const defaultDate = new Date().toISOString().slice(0, 10);

  return (
    <>
      <h2 className="text-3xl font-bold">Expenses</h2>

      <p className="mt-2 text-gray-600">
        {expenses.length} expense(s) found.
      </p>

      <ExpenseForm defaultDate={defaultDate} />

      <ExpenseList expenses={expenses} />
    </>
  );
}
