"use server";

import { revalidatePath } from "next/cache";
import {
  createBudget,
  deleteBudget,
  updateBudget,
} from "@/lib/budgets";
import { BudgetFormState } from "@/app/(dashboard)/budgets/form-state";

function readFormString(formData: FormData, key: string) {
  const value = formData.get(key);

  return typeof value === "string" ? value.trim() : "";
}

function validateBudgetForm(formData: FormData) {
  const category = readFormString(formData, "category");
  const budgetMonth = readFormString(formData, "budget_month");
  const amountValue = readFormString(formData, "amount");
  const amount = Number(amountValue);

  if (!category) {
    return {
      error: "Category is required.",
      budget: null,
    };
  }

  if (!budgetMonth) {
    return {
      error: "Budget month is required.",
      budget: null,
    };
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    return {
      error: "Amount must be greater than zero.",
      budget: null,
    };
  }

  return {
    error: "",
    budget: {
      category,
      budget_month: budgetMonth,
      amount,
    },
  };
}

export async function createBudgetAction(
  _previousState: BudgetFormState,
  formData: FormData,
): Promise<BudgetFormState> {
  const { error, budget } = validateBudgetForm(formData);

  if (!budget) {
    return {
      status: "error",
      message: error,
    };
  }

  try {
    await createBudget(budget);

    revalidatePath("/budgets");
    revalidatePath("/dashboard");

    return {
      status: "success",
      message: "Budget added.",
    };
  } catch {
    return {
      status: "error",
      message: "Unable to add budget. Check the budgets table setup.",
    };
  }
}

export async function updateBudgetAction(
  _previousState: BudgetFormState,
  formData: FormData,
): Promise<BudgetFormState> {
  const id = readFormString(formData, "id");
  const { error, budget } = validateBudgetForm(formData);

  if (!id) {
    return {
      status: "error",
      message: "Budget id is required.",
    };
  }

  if (!budget) {
    return {
      status: "error",
      message: error,
    };
  }

  try {
    await updateBudget(id, budget);

    revalidatePath("/budgets");
    revalidatePath("/dashboard");

    return {
      status: "success",
      message: "Budget updated.",
    };
  } catch {
    return {
      status: "error",
      message: "Unable to update budget. Check the budgets table setup.",
    };
  }
}

export async function deleteBudgetAction(formData: FormData) {
  const id = readFormString(formData, "id");

  if (!id) {
    return;
  }

  await deleteBudget(id);

  revalidatePath("/budgets");
  revalidatePath("/dashboard");
}
