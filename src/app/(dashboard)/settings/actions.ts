"use server";

import { revalidatePath } from "next/cache";
import { TelegramLinkState } from "@/app/(dashboard)/settings/form-state";
import { getBotLink } from "@/lib/telegram/api";
import {
  createTelegramLinkCode,
  unlinkTelegramAccount,
} from "@/lib/telegram/accounts";
import { LINK_CODE_TTL_MINUTES } from "@/lib/telegram/link-code";

export async function createTelegramLinkCodeAction(): Promise<TelegramLinkState> {
  try {
    const linkCode = await createTelegramLinkCode();

    return {
      status: "success",
      message: `Code expires in ${LINK_CODE_TTL_MINUTES} minutes.`,
      linkCode,
      botLink: getBotLink(linkCode),
    };
  } catch {
    return {
      status: "error",
      message: "Unable to create a link code. Please try again.",
      linkCode: null,
      botLink: null,
    };
  }
}

export async function unlinkTelegramAction() {
  await unlinkTelegramAccount();

  revalidatePath("/settings");
}
