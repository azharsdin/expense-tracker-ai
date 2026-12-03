import { createAdminClient } from "@/lib/supabase/admin";
import { parseTelegramExpenseMessage } from "@/lib/telegram-parser";
import { ExpenseInsert } from "@/types/expense";
import { TelegramMessage, TelegramWebhookResponse } from "@/types/telegram";

function createTelegramReply(
  chatId: number,
  text: string,
): TelegramWebhookResponse {
  return {
    method: "sendMessage",
    chat_id: chatId,
    text,
  };
}

async function findLinkedUserId(chatId: number) {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("telegram_links")
    .select("user_id")
    .eq("chat_id", String(chatId))
    .maybeSingle();

  if (error) {
    throw error;
  }

  return typeof data?.user_id === "string" ? data.user_id : null;
}

async function createTelegramExpense(
  userId: string,
  expense: ExpenseInsert,
) {
  const supabase = createAdminClient();

  const { error } = await supabase
    .from("expenses")
    .insert({
      ...expense,
      user_id: userId,
    });

  if (error) {
    throw error;
  }
}

export async function handleTelegramMessage(
  message: TelegramMessage,
): Promise<TelegramWebhookResponse> {
  const chatId = message.chat.id;
  const text = message.text?.trim() ?? "";

  if (!text || text === "/start") {
    return createTelegramReply(
      chatId,
      "Send expenses like: /expense 12.50 food lunch",
    );
  }

  const userId = await findLinkedUserId(chatId);

  if (!userId) {
    return createTelegramReply(
      chatId,
      "This Telegram chat is not linked to an Expense Tracker AI account.",
    );
  }

  const parsed = parseTelegramExpenseMessage(text);

  if (!parsed.ok) {
    return createTelegramReply(chatId, parsed.error);
  }

  await createTelegramExpense(userId, parsed.expense);

  return createTelegramReply(
    chatId,
    `Saved ${parsed.expense.category} expense for RM ${parsed.expense.amount.toFixed(2)}.`,
  );
}
