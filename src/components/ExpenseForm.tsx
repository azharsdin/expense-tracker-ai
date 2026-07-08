"use client";

import { useActionState, useEffect, useRef } from "react";
import { createExpenseAction } from "@/app/(dashboard)/expenses/actions";
import { initialExpenseFormState } from "@/app/(dashboard)/expenses/form-state";

type ExpenseFormProps = {
  defaultDate: string;
};

export default function ExpenseForm({ defaultDate }: ExpenseFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(
    createExpenseAction,
    initialExpenseFormState,
  );

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="mt-6 rounded-lg border bg-white p-6 shadow-sm"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-gray-700">
            Category
          </span>
          <input
            name="category"
            type="text"
            required
            placeholder="Food, transport, bills"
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
            placeholder="0.00"
            className="mt-2 w-full rounded border border-gray-300 p-3 text-gray-900 outline-none focus:border-blue-600"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">
            Date
          </span>
          <input
            name="expense_date"
            type="date"
            required
            defaultValue={defaultDate}
            className="mt-2 w-full rounded border border-gray-300 p-3 text-gray-900 outline-none focus:border-blue-600"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">
            Description
          </span>
          <input
            name="description"
            type="text"
            placeholder="Optional note"
            className="mt-2 w-full rounded border border-gray-300 p-3 text-gray-900 outline-none focus:border-blue-600"
          />
        </label>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-blue-600 px-5 py-3 font-medium text-white disabled:cursor-not-allowed disabled:bg-blue-300"
        >
          {pending ? "Adding..." : "Add Expense"}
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
  );
}
