import { timingSafeEqual } from "node:crypto";
import { handleTelegramMessage } from "@/lib/telegram";
import { TelegramUpdate } from "@/types/telegram";

type AuthResult = "authorized" | "unauthorized" | "misconfigured";

function secretsMatch(provided: string, expected: string) {
  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(expected);

  return (
    providedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(providedBuffer, expectedBuffer)
  );
}

function authorizeTelegramRequest(request: Request): AuthResult {
  const configuredSecret = process.env.TELEGRAM_WEBHOOK_SECRET;

  // Fail closed: without a secret anyone could post fake updates and write
  // expenses into linked accounts through the service-role client.
  if (!configuredSecret) {
    return "misconfigured";
  }

  const providedSecret = request.headers.get("x-telegram-bot-api-secret-token");

  return providedSecret && secretsMatch(providedSecret, configuredSecret)
    ? "authorized"
    : "unauthorized";
}

export async function GET() {
  return Response.json({
    ok: true,
    service: "telegram-webhook",
  });
}

export async function POST(request: Request) {
  const auth = authorizeTelegramRequest(request);

  if (auth === "misconfigured") {
    console.error("TELEGRAM_WEBHOOK_SECRET is not set; rejecting webhook.");

    return Response.json({ ok: false }, { status: 503 });
  }

  if (auth === "unauthorized") {
    return Response.json({ ok: false }, { status: 401 });
  }

  let update: TelegramUpdate;

  try {
    update = await request.json() as TelegramUpdate;
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  const message = update.message;

  if (!message) {
    return Response.json({ ok: true });
  }

  try {
    const reply = await handleTelegramMessage(message);

    return Response.json(reply);
  } catch (error) {
    console.error("Telegram webhook failed", error);

    return Response.json(
      {
        method: "sendMessage",
        chat_id: message.chat.id,
        text: "Something went wrong. Please try again later.",
      },
      { status: 200 },
    );
  }
}
