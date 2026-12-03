export type TelegramChat = {
  id: number;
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
  chat_id: string;
  telegram_username: string | null;
  created_at: string;
  updated_at: string;
};
