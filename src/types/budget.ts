export interface Budget {
  id: string;
  user_id: string;
  budget_month: string;
  category: string;
  amount: number;
  created_at: string;
  updated_at: string;
}

export type BudgetInsert = Omit<
  Budget,
  "id" | "user_id" | "created_at" | "updated_at"
>;

export type BudgetUpdate = Partial<BudgetInsert>;
