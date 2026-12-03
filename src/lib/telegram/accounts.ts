import { createClient } from "@/lib/supabase/server";
import {
  generateLinkCode,
  LINK_CODE_TTL_MINUTES,
} from "@/lib/telegram/link-code";
import { TelegramAccount } from "@/types/telegram";

async function getAuthenticatedClient() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("User not authenticated");
  }

  return { supabase, user };
}

export async function getTelegramAccount(): Promise<TelegramAccount | null> {
  const { supabase, user } = await getAuthenticatedClient();

  const { data, error } = await supabase
    .from("telegram_accounts")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return (data as TelegramAccount | null) ?? null;
}

export async function createTelegramLinkCode(): Promise<string> {
  const { supabase, user } = await getAuthenticatedClient();
  const linkCode = generateLinkCode();
  const expiresAt = new Date(
    Date.now() + LINK_CODE_TTL_MINUTES * 60 * 1000,
  ).toISOString();

  const { error } = await supabase.from("telegram_accounts").upsert(
    {
      user_id: user.id,
      link_code: linkCode,
      link_code_expires_at: expiresAt,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" },
  );

  if (error) {
    throw error;
  }

  return linkCode;
}

export async function unlinkTelegramAccount() {
  const { supabase, user } = await getAuthenticatedClient();

  const { error } = await supabase
    .from("telegram_accounts")
    .update({
      telegram_chat_id: null,
      telegram_username: null,
      linked_at: null,
      link_code: null,
      link_code_expires_at: null,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", user.id);

  if (error) {
    throw error;
  }
}
