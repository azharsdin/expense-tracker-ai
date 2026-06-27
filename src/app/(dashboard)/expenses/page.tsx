import { getExpenses } from "@/lib/expenses";

export default async function ExpensesPage() {
  const expenses = await getExpenses();

  return (
    <>
      <h2 className="text-3xl font-bold">Expenses</h2>

      <p className="mt-2 text-gray-600">
        {expenses.length} expense(s) found.
      </p>

      <pre className="mt-6 overflow-auto rounded-lg bg-gray-100 p-4 text-sm">
        {JSON.stringify(expenses, null, 2)}
      </pre>
    </>
  );
}