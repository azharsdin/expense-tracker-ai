export type BudgetFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

export const initialBudgetFormState: BudgetFormState = {
  status: "idle",
  message: "",
};
