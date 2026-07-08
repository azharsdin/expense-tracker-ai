export interface Expense {
  id: string;
  user_id: string;
  expense_date: string;
  category: string;
  description: string | null;
  amount: number;
  created_at: string;
  updated_at: string;
}

export type ExpenseInsert = Omit<
  Expense,
  "id" | "user_id" | "created_at" | "updated_at"
>;

export type ExpenseUpdate = Partial<ExpenseInsert>;
