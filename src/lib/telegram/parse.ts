export type TelegramCommand =
  | { type: "start"; linkCode: string | null }
  | { type: "help" }
  | { type: "today" }
  | { type: "month" }
  | { type: "unknown"; command: string };

export interface ParsedExpenseMessage {
  amount: number;
  category: string;
  description: string | null;
}

const AMOUNT_PATTERN = /^(?:rm)?(\d+(?:[.,]\d{1,2})?)$/i;
const MAX_CATEGORY_LENGTH = 50;
const MAX_DESCRIPTION_LENGTH = 200;

export function parseCommand(text: string): TelegramCommand | null {
  const trimmed = text.trim();

  if (!trimmed.startsWith("/")) {
    return null;
  }

  const [rawCommand, ...args] = trimmed.split(/\s+/);
  // Commands in groups arrive as /command@BotName.
  const command = rawCommand.slice(1).split("@")[0].toLowerCase();

  switch (command) {
    case "start":
      return { type: "start", linkCode: args[0] ?? null };
    case "help":
      return { type: "help" };
    case "today":
      return { type: "today" };
    case "month":
      return { type: "month" };
    default:
      return { type: "unknown", command };
  }
}

function parseAmount(token: string) {
  const match = AMOUNT_PATTERN.exec(token);

  if (!match) {
    return null;
  }

  const amount = Number(match[1].replace(",", "."));

  return Number.isFinite(amount) && amount > 0 ? amount : null;
}

function formatCategory(category: string) {
  return category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();
}

/**
 * Parses free-text expense messages such as:
 *   "12.50 food lunch with team"
 *   "food 12.50 lunch with team"
 *   "RM8 transport"
 */
export function parseExpenseMessage(
  text: string,
): ParsedExpenseMessage | null {
  const tokens = text.trim().split(/\s+/).filter(Boolean);

  if (tokens.length < 2) {
    return null;
  }

  let amount = parseAmount(tokens[0]);
  let categoryToken = tokens[1];

  if (amount === null) {
    amount = parseAmount(tokens[1]);
    categoryToken = tokens[0];
  }

  if (amount === null || parseAmount(categoryToken) !== null) {
    return null;
  }

  const description = tokens.slice(2).join(" ").slice(0, MAX_DESCRIPTION_LENGTH);

  return {
    amount: Math.round(amount * 100) / 100,
    category: formatCategory(categoryToken.slice(0, MAX_CATEGORY_LENGTH)),
    description: description || null,
  };
}
