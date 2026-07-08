"use client";

import { useActionState, useEffect, useState } from "react";
import {
  deleteBudgetAction,
  updateBudgetAction,
} from "@/app/(dashboard)/budgets/actions";
import { initialBudgetFormState } from "@/app/(dashboard)/budgets/form-state";
import { formatMonthKey } from "@/lib/date";
import { Budget } from "@/types/budget";

type BudgetCardProps = {
  budget: Budget;
};

const currencyFormatter = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
});

export default function BudgetCard({ budget }: BudgetCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [state, formAction, pending] = useActionState(
    updateBudgetAction,
    initialBudgetFormState,
  );
  const amount = Number(budget.amount);

  useEffect(() => {
    if (state.status === "success") {
      setIsEditing(false);
    }
  }, [state.status]);

  if (isEditing) {
    return (
      <article className="rounded-lg border bg-white p-5 shadow-sm">
        <form action={formAction} className="space-y-4">
          <input name="id" type="hidden" value={budget.id} />

          <div className="grid gap-4 md:grid-cols-3">
            <label className="block">
              <span className="text-sm font-medium text-gray-700">
                Category
              </span>
              <input
                name="category"
                type="text"
                required
                defaultValue={budget.category}
                className="mt-2 w-full rounded border border-gray-300 p-3 text-gray-900 outline-none focus:border-blue-600"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700">
                Month
              </span>
              <input
                name="budget_month"
                type="month"
                required
                defaultValue={budget.budget_month}
                className="mt-2 w-full rounded border border-gray-300 p-3 text-gray-900 outline-none focus:border-blue-600"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700">
                Amount
              </span>
              <input
                name="amount"
                type="number"
                min="0.01"
                step="0.01"
                required
                defaultValue={amount.toFixed(2)}
                className="mt-2 w-full rounded border border-gray-300 p-3 text-gray-900 outline-none focus:border-blue-600"
              />
            </label>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={pending}
              className="rounded bg-blue-600 px-4 py-2 font-medium text-white disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              {pending ? "Saving..." : "Save"}
            </button>

            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="rounded border border-gray-300 px-4 py-2 font-medium text-gray-700"
            >
              Cancel
            </button>

            {state.message && (
              <p
                className={
                  state.status === "error"
                    ? "text-sm font-medium text-red-600"
                    : "text-sm font-medium text-green-700"
                }
              >
                {state.message}
              </p>
            )}
          </div>
        </form>
      </article>
    );
  }

  return (
    <article className="rounded-lg border bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            {budget.category}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            {formatMonthKey(budget.budget_month)}
          </p>
        </div>

        <p className="text-xl font-bold text-gray-950">
          {currencyFormatter.format(amount)}
        </p>
      </div>

      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="rounded border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:border-blue-600 hover:text-blue-600"
        >
          Edit
        </button>

        <form action={deleteBudgetAction}>
          <input name="id" type="hidden" value={budget.id} />
          <button
            type="submit"
            className="rounded border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:border-red-600"
          >
            Delete
          </button>
        </form>
      </div>
    </article>
  );
}
