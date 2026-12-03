"use server";

import { revalidatePath } from "next/cache";
import {
  createTelegramLinkCode,
  deleteTelegramLink,
  getTelegramDeepLink,
} from "@/lib/telegram-links";
import { TelegramLinkCodeState } from "@/app/(dashboard)/settings/form-state";

export async function createTelegramLinkCodeAction(): Promise<TelegramLinkCodeState> {
  try {
    const { code, expires_at } = await createTelegramLinkCode();

    return {
      status: "success",
      message: "",
      code,
      deepLink: getTelegramDeepLink(code),
      expiresAt: expires_at,
    };
  } catch {
    return {
      status: "error",
      message: "Unable to create a link code. Check the telegram_link_codes table setup.",
      code: null,
      deepLink: null,
      expiresAt: null,
    };
  }
}

export async function disconnectTelegramAction(formData: FormData) {
  const id = formData.get("id");

  if (typeof id !== "string" || !id) {
    return;
  }

  await deleteTelegramLink(id);

  revalidatePath("/settings");
}
