import { handleTelegramMessage } from "@/lib/telegram";
import { TelegramUpdate } from "@/types/telegram";

function isAuthorizedTelegramRequest(request: Request) {
  const configuredSecret = process.env.TELEGRAM_WEBHOOK_SECRET;

  if (!configuredSecret) {
    return true;
  }

  return request.headers.get("x-telegram-bot-api-secret-token") === configuredSecret;
}

export async function GET() {
  return Response.json({
    ok: true,
    service: "telegram-webhook",
  });
}

export async function POST(request: Request) {
  if (!isAuthorizedTelegramRequest(request)) {
    return Response.json({ ok: false }, { status: 401 });
  }

  const update = await request.json() as TelegramUpdate;
  const message = update.message;

  if (!message) {
    return Response.json({ ok: true });
  }

  try {
    const reply = await handleTelegramMessage(message);

    return Response.json(reply);
  } catch {
    return Response.json(
      {
        method: "sendMessage",
        chat_id: message.chat.id,
        text: "Unable to save that expense. Please try again later.",
      },
      { status: 200 },
    );
  }
}
