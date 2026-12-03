export type TelegramChat = {
  id: number;
  type?: "private" | "group" | "supergroup" | "channel";
};

export type TelegramUser = {
  id: number;
  username?: string;
  first_name?: string;
  last_name?: string;
};

export type TelegramMessage = {
  message_id: number;
  date: number;
  text?: string;
  chat: TelegramChat;
  from?: TelegramUser;
};

export type TelegramUpdate = {
  update_id: number;
  message?: TelegramMessage;
};

export type TelegramWebhookResponse = {
  method: "sendMessage";
  chat_id: number;
  text: string;
};

export type TelegramLink = {
  id: string;
  user_id: string;
  chat_id: number;
  telegram_user_id: number | null;
  telegram_username: string | null;
  first_name: string | null;
  last_name: string | null;
  created_at: string;
  linked_at: string;
  last_seen_at: string | null;
};

export type TelegramLinkCode = {
  code: string;
  expires_at: string;
};
