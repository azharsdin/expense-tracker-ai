import "server-only";
import { getAppTimeZone, getDateKeyInTimeZone } from "@/lib/date";
import {
  createExpenseForUser,
  getSpendingSummary,
  getUserIdForChat,
  linkTelegramChat,
  SpendingSummary,
} from "@/lib/telegram/bot-data";
import { parseCommand, parseExpenseMessage } from "@/lib/telegram/parse";
import { TelegramMessage } from "@/types/telegram";

const currencyFormatter = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
});

const HELP_TEXT = [
  "Log an expense by sending: <amount> <category> [description]",
  "",
  "Examples:",
  "  12.50 food lunch with team",
  "  transport 8 grab to office",
  "",
  "Commands:",
  "  /today - today's spending",
  "  /month - this month's spending by category",
  "  /help - show this message",
].join("\n");

const NOT_LINKED_TEXT = [
  "This chat is not linked to an Expense Tracker AI account yet.",
  "",
  "Open Settings in the web app, generate a link code, then send:",
  "/start <code>",
].join("\n");

function formatSummary(title: string, summary: SpendingSummary) {
  if (summary.count === 0) {
    return `${title}\nNo expenses recorded.`;
  }

  const lines = summary.categories.map(
    (item) => `  ${item.category}: ${currencyFormatter.format(item.total)}`,
  );

  return [
    title,
    `Total: ${currencyFormatter.format(summary.total)} (${summary.count} expense${summary.count === 1 ? "" : "s"})`,
    "",
    ...lines,
  ].join("\n");
}

async function handleStart(message: TelegramMessage, linkCode: string | null) {
  if (!linkCode) {
    const userId = await getUserIdForChat(message.chat.id);

    return userId
      ? `Welcome back! Your account is linked.\n\n${HELP_TEXT}`
      : NOT_LINKED_TEXT;
  }

  const linked = await linkTelegramChat(
    linkCode,
    message.chat.id,
    message.from?.username ?? null,
  );

  return linked
    ? `Your Telegram is now linked to Expense Tracker AI.\n\n${HELP_TEXT}`
    : "That link code is invalid or has expired. Generate a new one in Settings.";
}

/** Returns the reply text for an incoming message, or null to stay silent. */
export async function buildReply(
  message: TelegramMessage,
  now: Date = new Date(),
): Promise<string | null> {
  // Only private chats: a group chat would let other members log expenses.
  if (message.chat.type !== "private" || !message.text) {
    return null;
  }

  const command = parseCommand(message.text);

  if (command?.type === "start") {
    return handleStart(message, command.linkCode);
  }

  if (command?.type === "help") {
    return HELP_TEXT;
  }

  const userId = await getUserIdForChat(message.chat.id);

  if (!userId) {
    return NOT_LINKED_TEXT;
  }

  const today = getDateKeyInTimeZone(now, getAppTimeZone());

  if (command?.type === "today") {
    const summary = await getSpendingSummary(userId, today, today);

    return formatSummary(`Today (${today})`, summary);
  }

  if (command?.type === "month") {
    const monthStart = `${today.slice(0, 7)}-01`;
    const summary = await getSpendingSummary(userId, monthStart, today);

    return formatSummary(`This month (${today.slice(0, 7)})`, summary);
  }

  if (command?.type === "unknown") {
    return `Unknown command /${command.command}.\n\n${HELP_TEXT}`;
  }

  const parsed = parseExpenseMessage(message.text);

  if (!parsed) {
    return `I couldn't read that as an expense.\n\n${HELP_TEXT}`;
  }

  const saved = await createExpenseForUser(userId, parsed, today);

  return [
    `Saved ${currencyFormatter.format(saved.amount)} in ${saved.category}.`,
    saved.description ? `Note: ${saved.description}` : null,
    `Date: ${today}`,
  ]
    .filter(Boolean)
    .join("\n");
}
