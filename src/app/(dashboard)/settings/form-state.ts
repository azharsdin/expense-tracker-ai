export type TelegramLinkCodeState = {
  status: "idle" | "success" | "error";
  message: string;
  code: string | null;
  deepLink: string | null;
  expiresAt: string | null;
};

export const initialTelegramLinkCodeState: TelegramLinkCodeState = {
  status: "idle",
  message: "",
  code: null,
  deepLink: null,
  expiresAt: null,
};
