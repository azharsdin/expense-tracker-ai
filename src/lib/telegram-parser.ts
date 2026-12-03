import { ExpenseInsert } from "@/types/expense";

export type ParsedTelegramExpense = ExpenseInsert;

type ParseResult =
  | {
      ok: true;
      expense: ParsedTelegramExpense;
    }
  | {
      ok: false;
      error: string;
    };

const commandPattern = /^\/expense(?:@\w+)?\s*/i;

function parseAmount(value: string) {
  const normalized = value.replace(/^rm/i, "").replace(",", "");
  const amount = Number(normalized);

  return Number.isFinite(amount) ? amount : null;
}

/**
 * @param expenseDate Date key (YYYY-MM-DD) to record the expense against.
 */
export function parseTelegramExpenseMessage(
  text: string,
  expenseDate: string,
): ParseResult {
  const cleanedText = text.replace(commandPattern, "").trim();

  if (!cleanedText) {
    return {
      ok: false,
      error: "Send an expense like: /expense 12.50 food lunch",
    };
  }

  const parts = cleanedText.split(/\s+/);
  const amountIndex = parts.findIndex((part) => parseAmount(part) !== null);

  if (amountIndex === -1) {
    return {
      ok: false,
      error: "I could not find an amount. Try: /expense 12.50 food lunch",
    };
  }

  const amount = parseAmount(parts[amountIndex]);

  if (!amount || amount <= 0) {
    return {
      ok: false,
      error: "Amount must be greater than zero.",
    };
  }

  const remainingParts = parts.filter((_, index) => index !== amountIndex);
  const category = remainingParts[0];
  const description = remainingParts.slice(1).join(" ");

  if (!category) {
    return {
      ok: false,
      error: "I could not find a category. Try: /expense 12.50 food lunch",
    };
  }

  return {
    ok: true,
    expense: {
      amount,
      category,
      description: description || null,
      expense_date: expenseDate,
    },
  };
}
