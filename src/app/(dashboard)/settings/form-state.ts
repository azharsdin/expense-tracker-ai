export type TelegramLinkState = {
  status: "idle" | "success" | "error";
  message: string;
  linkCode: string | null;
  botLink: string | null;
};

export const initialTelegramLinkState: TelegramLinkState = {
  status: "idle",
  message: "",
  linkCode: null,
  botLink: null,
};
