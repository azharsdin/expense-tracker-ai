"use server";

import { revalidatePath } from "next/cache";
import {
  createExpense,
  deleteExpense,
  updateExpense,
} from "@/lib/expenses";
import { ExpenseFormState } from "@/app/(dashboard)/expenses/form-state";

function readFormString(formData: FormData, key: string) {
  const value = formData.get(key);

  return typeof value === "string" ? value.trim() : "";
}

export async function createExpenseAction(
  _previousState: ExpenseFormState,
  formData: FormData,
): Promise<ExpenseFormState> {
  const category = readFormString(formData, "category");
  const amountValue = readFormString(formData, "amount");
  const expenseDate = readFormString(formData, "expense_date");
  const description = readFormString(formData, "description");
  const amount = Number(amountValue);

  if (!category) {
    return {
      status: "error",
      message: "Category is required.",
    };
  }

  if (!expenseDate) {
    return {
      status: "error",
      message: "Expense date is required.",
    };
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    return {
      status: "error",
      message: "Amount must be greater than zero.",
    };
  }

  try {
    await createExpense({
      category,
      amount,
      expense_date: expenseDate,
      description: description || null,
    });

    revalidatePath("/expenses");
    revalidatePath("/dashboard");

    return {
      status: "success",
      message: "Expense added.",
    };
  } catch {
    return {
      status: "error",
      message: "Unable to add expense. Please try again.",
    };
  }
}

export async function updateExpenseAction(
  _previousState: ExpenseFormState,
  formData: FormData,
): Promise<ExpenseFormState> {
  const id = readFormString(formData, "id");
  const category = readFormString(formData, "category");
  const amountValue = readFormString(formData, "amount");
  const expenseDate = readFormString(formData, "expense_date");
  const description = readFormString(formData, "description");
  const amount = Number(amountValue);

  if (!id) {
    return {
      status: "error",
      message: "Expense id is required.",
    };
  }

  if (!category) {
    return {
      status: "error",
      message: "Category is required.",
    };
  }

  if (!expenseDate) {
    return {
      status: "error",
      message: "Expense date is required.",
    };
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    return {
      status: "error",
      message: "Amount must be greater than zero.",
    };
  }

  try {
    await updateExpense(id, {
      category,
      amount,
      expense_date: expenseDate,
      description: description || null,
    });

    revalidatePath("/expenses");
    revalidatePath("/dashboard");

    return {
      status: "success",
      message: "Expense updated.",
    };
  } catch {
    return {
      status: "error",
      message: "Unable to update expense. Please try again.",
    };
  }
}

export async function deleteExpenseAction(formData: FormData) {
  const id = readFormString(formData, "id");

  if (!id) {
    return;
  }

  await deleteExpense(id);

  revalidatePath("/expenses");
  revalidatePath("/dashboard");
}
