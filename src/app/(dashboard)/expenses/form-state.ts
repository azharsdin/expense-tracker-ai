export type ExpenseFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

export const initialExpenseFormState: ExpenseFormState = {
  status: "idle",
  message: "",
};
