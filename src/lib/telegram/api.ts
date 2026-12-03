import "server-only";

const TELEGRAM_API_BASE = "https://api.telegram.org";

function getBotToken() {
  const token = process.env.TELEGRAM_BOT_TOKEN;

  if (!token) {
    throw new Error("TELEGRAM_BOT_TOKEN must be set.");
  }

  return token;
}

export async function sendTelegramMessage(chatId: number, text: string) {
  const response = await fetch(
    `${TELEGRAM_API_BASE}/bot${getBotToken()}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    },
  );

  if (!response.ok) {
    throw new Error(
      `Telegram sendMessage failed with status ${response.status}.`,
    );
  }
}

export function isValidWebhookSecret(secret: string | null) {
  const expected = process.env.TELEGRAM_WEBHOOK_SECRET;

  if (!expected || !secret || secret.length !== expected.length) {
    return false;
  }

  let mismatch = 0;

  for (let index = 0; index < expected.length; index += 1) {
    mismatch |= expected.charCodeAt(index) ^ secret.charCodeAt(index);
  }

  return mismatch === 0;
}

export function getBotLink(linkCode: string) {
  const username = process.env.TELEGRAM_BOT_USERNAME;

  return username ? `https://t.me/${username}?start=${linkCode}` : null;
}
