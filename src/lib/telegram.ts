import { getDateKeyInTimeZone } from "@/lib/date";
import { createAdminClient } from "@/lib/supabase/admin";
import { normalizeLinkCode } from "@/lib/telegram-links";
import { parseTelegramExpenseMessage } from "@/lib/telegram-parser";
import { ExpenseInsert } from "@/types/expense";
import { TelegramMessage, TelegramWebhookResponse } from "@/types/telegram";

const USAGE_TEXT = "Send expenses like: /expense 12.50 food lunch";

// Matches "/start CODE" (deep link) and "/link CODE", with an optional
// @botname suffix that Telegram adds in some clients.
const linkCommandPattern = /^\/(start|link)(?:@\w+)?(?:\s+(\S+))?\s*$/i;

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
    .eq("chat_id", chatId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return typeof data?.user_id === "string" ? data.user_id : null;
}

/**
 * Deletes the code and returns its owner in one statement, so a code can only
 * ever be claimed once. Returns null for unknown or expired codes.
 */
async function claimLinkCode(code: string) {
  const supabase = createAdminClient();

  const { data, error } = await supabase
    .from("telegram_link_codes")
    .delete()
    .eq("code", normalizeLinkCode(code))
    .gt("expires_at", new Date().toISOString())
    .select("user_id")
    .maybeSingle();

  if (error) {
    throw error;
  }

  return typeof data?.user_id === "string" ? data.user_id : null;
}

async function linkChatToUser(userId: string, message: TelegramMessage) {
  const supabase = createAdminClient();

  const { error } = await supabase
    .from("telegram_links")
    .upsert(
      {
        user_id: userId,
        chat_id: message.chat.id,
        telegram_user_id: message.from?.id ?? null,
        telegram_username: message.from?.username ?? null,
        first_name: message.from?.first_name ?? null,
        last_name: message.from?.last_name ?? null,
        linked_at: new Date().toISOString(),
      },
      { onConflict: "chat_id" },
    );

  if (error) {
    throw error;
  }
}

async function handleLinkCommand(
  message: TelegramMessage,
  code: string | undefined,
): Promise<TelegramWebhookResponse> {
  const chatId = message.chat.id;

  if (!code) {
    const linked = await findLinkedUserId(chatId);

    return createTelegramReply(
      chatId,
      linked
        ? `This chat is linked. ${USAGE_TEXT}`
        : "To link this chat, open Settings in Expense Tracker AI, generate a code, then send: /link YOURCODE",
    );
  }

  // In a group, anyone in the chat could log expenses to the linked account.
  if (message.chat.type && message.chat.type !== "private") {
    return createTelegramReply(
      chatId,
      "For your privacy, link your account from a private chat with this bot.",
    );
  }

  const userId = await claimLinkCode(code);

  if (!userId) {
    return createTelegramReply(
      chatId,
      "That code is invalid or has expired. Generate a new one in Settings.",
    );
  }

  await linkChatToUser(userId, message);

  return createTelegramReply(
    chatId,
    `Linked! ${USAGE_TEXT}`,
  );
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

  if (!text) {
    return createTelegramReply(chatId, USAGE_TEXT);
  }

  const linkCommand = text.match(linkCommandPattern);

  if (linkCommand) {
    return handleLinkCommand(message, linkCommand[2]);
  }

  const userId = await findLinkedUserId(chatId);

  if (!userId) {
    return createTelegramReply(
      chatId,
      "This chat is not linked yet. Open Settings in Expense Tracker AI to get a link code, then send: /link YOURCODE",
    );
  }

  // Use when the message was sent, in the app's time zone, so an expense
  // logged at 7am in Malaysia is not filed under the previous (UTC) day.
  const expenseDate = getDateKeyInTimeZone(new Date(message.date * 1000));
  const parsed = parseTelegramExpenseMessage(text, expenseDate);

  if (!parsed.ok) {
    return createTelegramReply(chatId, parsed.error);
  }

  await createTelegramExpense(userId, parsed.expense);

  return createTelegramReply(
    chatId,
    `Saved ${parsed.expense.category} expense for RM ${parsed.expense.amount.toFixed(2)}.`,
  );
}
