import { createClient } from "@/lib/supabase/server";
import { Budget, BudgetInsert, BudgetUpdate } from "@/types/budget";

export async function getBudgets(month?: string): Promise<Budget[]> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("User not authenticated");
  }

  let query = supabase
    .from("budgets")
    .select("*")
    .eq("user_id", user.id)
    .order("category", { ascending: true });

  if (month) {
    query = query.eq("budget_month", month);
  }

  const { data, error } = await query;

  if (error) {
    throw error;
  }

  return (data ?? []) as Budget[];
}

export async function createBudget(budget: BudgetInsert) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("User not authenticated");
  }

  const { error } = await supabase
    .from("budgets")
    .insert({
      ...budget,
      user_id: user.id,
    });

  if (error) {
    throw error;
  }
}

export async function updateBudget(id: string, budget: BudgetUpdate) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("User not authenticated");
  }

  const { error } = await supabase
    .from("budgets")
    .update(budget)
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    throw error;
  }
}

export async function deleteBudget(id: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("User not authenticated");
  }

  const { error } = await supabase
    .from("budgets")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    throw error;
  }
}
