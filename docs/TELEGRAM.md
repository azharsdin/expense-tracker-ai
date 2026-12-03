# Telegram Bot

Sprint 6 adds a Telegram webhook for expense capture.

Webhook route

`/api/telegram/webhook`

Required environment variables

```bash
SUPABASE_SERVICE_ROLE_KEY=
TELEGRAM_WEBHOOK_SECRET=
```

`SUPABASE_SERVICE_ROLE_KEY` must stay server-only. Never expose it with a `NEXT_PUBLIC_` prefix.

Telegram webhook setup

```bash
curl "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/setWebhook" \
  -d "url=https://your-domain.com/api/telegram/webhook" \
  -d "secret_token=<TELEGRAM_WEBHOOK_SECRET>"
```

Linking a chat to a user

Create a row in `telegram_links`:

```sql
insert into telegram_links (user_id, chat_id, telegram_username)
values ('<supabase-user-id>', '<telegram-chat-id>', '<telegram-username>');
```

Supported message formats

```text
/expense 12.50 food lunch
food 12.50 lunch
RM12.50 food lunch
```

The webhook saves expenses for the current date.
