import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { normalizeLinkCode } from "@/lib/telegram/link-code";
import { ParsedExpenseMessage } from "@/lib/telegram/parse";

/*
 * Data access for the Telegram webhook. There is no user session here, so
 * these functions use the service-role client. Every query is scoped to a
 * user_id that was resolved from a verified, linked Telegram chat.
 */

export interface CategoryTotal {
  category: string;
  total: number;
}

export interface SpendingSummary {
  total: number;
  count: number;
  categories: CategoryTotal[];
}

export async function linkTelegramChat(
  linkCode: string,
  chatId: number,
  username: string | null,
): Promise<boolean> {
  const supabase = createAdminClient();

  const { data: account, error } = await supabase
    .from("telegram_accounts")
    .select("user_id")
    .eq("link_code", normalizeLinkCode(linkCode))
    .gt("link_code_expires_at", new Date().toISOString())
    .maybeSingle();

  if (error) {
    throw error;
  }

  if (!account) {
    return false;
  }

  // A chat can belong to only one account. Release it from any other account
  // first; whoever holds a fresh link code is the account being linked now.
  const { error: releaseError } = await supabase
    .from("telegram_accounts")
    .update({
      telegram_chat_id: null,
      telegram_username: null,
      linked_at: null,
      updated_at: new Date().toISOString(),
    })
    .eq("telegram_chat_id", chatId)
    .neq("user_id", account.user_id);

  if (releaseError) {
    throw releaseError;
  }

  const { error: linkError } = await supabase
    .from("telegram_accounts")
    .update({
      telegram_chat_id: chatId,
      telegram_username: username,
      linked_at: new Date().toISOString(),
      link_code: null,
      link_code_expires_at: null,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", account.user_id);

  if (linkError) {
    throw linkError;
  }

  return true;
}

export async function getUserIdForChat(
  chatId: number,
): Promise<string | null> {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("telegram_accounts")
    .select("user_id")
    .eq("telegram_chat_id", chatId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data?.user_id ?? null;
}

/**
 * Reuses the spelling of an existing category (e.g. "Food") so that
 * Telegram entries group with web entries in reports.
 */
async function resolveCategory(userId: string, category: string) {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("expenses")
    .select("category")
    .eq("user_id", userId)
    .ilike("category", category.replace(/[\\%_]/g, "\\$&"))
    .limit(1);

  if (error) {
    throw error;
  }

  return data?.[0]?.category ?? category;
}

export async function createExpenseForUser(
  userId: string,
  expense: ParsedExpenseMessage,
  expenseDate: string,
) {
  const supabase = createAdminClient();
  const category = await resolveCategory(userId, expense.category);

  const { error } = await supabase.from("expenses").insert({
    user_id: userId,
    amount: expense.amount,
    category,
    description: expense.description,
    expense_date: expenseDate,
  });

  if (error) {
    throw error;
  }

  return { ...expense, category };
}

export async function getSpendingSummary(
  userId: string,
  fromDate: string,
  toDate: string,
): Promise<SpendingSummary> {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("expenses")
    .select("category, amount")
    .eq("user_id", userId)
    .gte("expense_date", fromDate)
    .lte("expense_date", toDate);

  if (error) {
    throw error;
  }

  const totals = new Map<string, number>();

  for (const row of data ?? []) {
    const amount = Number(row.amount);
    totals.set(row.category, (totals.get(row.category) ?? 0) + amount);
  }

  const categories = Array.from(totals, ([category, total]) => ({
    category,
    total,
  })).sort((a, b) => b.total - a.total);

  return {
    total: categories.reduce((sum, item) => sum + item.total, 0),
    count: data?.length ?? 0,
    categories,
  };
}
