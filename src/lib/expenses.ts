import { createClient } from "@/lib/supabase/server";
import { Expense, ExpenseInsert } from "@/types/expense";

export async function getExpenses(): Promise<Expense[]> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("User not authenticated");
  }

  const { data, error } = await supabase
    .from("expenses")
    .select("*")
    .eq("user_id", user.id)
    .order("expense_date", { ascending: false });

  if (error) {
    throw error;
  }

  return (data ?? []) as Expense[];
}

export async function createExpense(expense: ExpenseInsert) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("expenses")
    .insert(expense);

  if (error) {
    throw error;
  }
}

export async function deleteExpense(id: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("expenses")
    .delete()
    .eq("id", id);

  if (error) {
    throw error;
  }
}