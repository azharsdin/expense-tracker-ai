export interface TelegramAccount {
  user_id: string;
  telegram_chat_id: number | null;
  telegram_username: string | null;
  link_code: string | null;
  link_code_expires_at: string | null;
  linked_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface TelegramUser {
  id: number;
  username?: string;
  first_name?: string;
}

export interface TelegramChat {
  id: number;
  type: string;
}

export interface TelegramMessage {
  message_id: number;
  from?: TelegramUser;
  chat: TelegramChat;
  date: number;
  text?: string;
}

export interface TelegramUpdate {
  update_id: number;
  message?: TelegramMessage;
}
