import { revalidatePath } from "next/cache";
import { isValidWebhookSecret, sendTelegramMessage } from "@/lib/telegram/api";
import { buildReply } from "@/lib/telegram/bot";
import { TelegramUpdate } from "@/types/telegram";

export async function POST(request: Request) {
  const secret = request.headers.get("x-telegram-bot-api-secret-token");

  if (!isValidWebhookSecret(secret)) {
    return new Response("Unauthorized", { status: 401 });
  }

  let update: TelegramUpdate;

  try {
    update = (await request.json()) as TelegramUpdate;
  } catch {
    return new Response("Bad Request", { status: 400 });
  }

  const message = update.message;

  if (!message) {
    return Response.json({ ok: true });
  }

  try {
    const reply = await buildReply(message);

    if (reply) {
      await sendTelegramMessage(message.chat.id, reply);
    }

    revalidatePath("/expenses");
    revalidatePath("/dashboard");
  } catch (error) {
    console.error("Telegram webhook failed", error);

    try {
      await sendTelegramMessage(
        message.chat.id,
        "Something went wrong. Please try again later.",
      );
    } catch {
      // Telegram is unreachable; nothing more to do.
    }
  }

  // Always acknowledge so Telegram does not retry and duplicate expenses.
  return Response.json({ ok: true });
}
