import { randomInt } from "node:crypto";

// Excludes look-alike characters (0/O, 1/I/L) so codes are easy to type.
const LINK_CODE_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const LINK_CODE_LENGTH = 8;

export const LINK_CODE_TTL_MINUTES = 15;

export function generateLinkCode() {
  return Array.from(
    { length: LINK_CODE_LENGTH },
    () => LINK_CODE_ALPHABET[randomInt(LINK_CODE_ALPHABET.length)],
  ).join("");
}

export function normalizeLinkCode(code: string) {
  return code.trim().toUpperCase();
}
