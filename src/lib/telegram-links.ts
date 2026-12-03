import { createClient } from "@/lib/supabase/server";
import { TelegramLink, TelegramLinkCode } from "@/types/telegram";

export const LINK_CODE_TTL_MINUTES = 15;

// No 0/O or 1/I, so codes are easy to read and type. 32 characters means a
// random byte modulo the length is unbiased.
const LINK_CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const LINK_CODE_LENGTH = 8;

export function generateLinkCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(LINK_CODE_LENGTH));

  return Array.from(
    bytes,
    (byte) => LINK_CODE_ALPHABET[byte % LINK_CODE_ALPHABET.length],
  ).join("");
}

export function normalizeLinkCode(value: string) {
  return value.trim().toUpperCase();
}

export function getTelegramDeepLink(code: string) {
  const botUsername = process.env.TELEGRAM_BOT_USERNAME?.replace(/^@/, "");

  return botUsername ? `https://t.me/${botUsername}?start=${code}` : null;
}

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

export async function getTelegramLinks(): Promise<TelegramLink[]> {
  const { supabase, user } = await getAuthenticatedClient();

  const { data, error } = await supabase
    .from("telegram_links")
    .select("*")
    .eq("user_id", user.id)
    .order("linked_at", { ascending: true });

  if (error) {
    throw error;
  }

  return (data ?? []) as TelegramLink[];
}

/**
 * Replaces any outstanding code for the current user with a fresh one.
 */
export async function createTelegramLinkCode(): Promise<TelegramLinkCode> {
  const { supabase, user } = await getAuthenticatedClient();

  const { error: deleteError } = await supabase
    .from("telegram_link_codes")
    .delete()
    .eq("user_id", user.id);

  if (deleteError) {
    throw deleteError;
  }

  const linkCode: TelegramLinkCode = {
    code: generateLinkCode(),
    expires_at: new Date(
      Date.now() + LINK_CODE_TTL_MINUTES * 60 * 1000,
    ).toISOString(),
  };

  const { error } = await supabase
    .from("telegram_link_codes")
    .insert({ ...linkCode, user_id: user.id });

  if (error) {
    throw error;
  }

  return linkCode;
}

export async function deleteTelegramLink(id: string) {
  const { supabase, user } = await getAuthenticatedClient();

  const { error } = await supabase
    .from("telegram_links")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    throw error;
  }
}
