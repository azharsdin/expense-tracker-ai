# Telegram Bot

Sprint 6 adds a Telegram bot for expense capture.

Webhook route

`/api/telegram/webhook`

Required environment variables

```bash
SUPABASE_SERVICE_ROLE_KEY=
TELEGRAM_WEBHOOK_SECRET=
# Optional: bot username without @, enables a one-tap link in Settings
TELEGRAM_BOT_USERNAME=
```

`SUPABASE_SERVICE_ROLE_KEY` must stay server-only. Never expose it with a `NEXT_PUBLIC_` prefix.

`TELEGRAM_WEBHOOK_SECRET` is required. If it is not set, the webhook rejects every request with `503`, because otherwise anyone could post fake updates and write expenses into linked accounts.

Telegram webhook setup

```bash
curl "https://api.telegram.org/bot<TELEGRAM_BOT_TOKEN>/setWebhook" \
  -d "url=https://your-domain.com/api/telegram/webhook" \
  -d "secret_token=<TELEGRAM_WEBHOOK_SECRET>"
```

Linking a chat to a user

1. Open Settings in the app and click "Connect Telegram".
2. Either tap "Open the bot in Telegram" (needs `TELEGRAM_BOT_USERNAME`), which sends `/start <code>`, or send `/link <code>` to the bot.
3. The code works once, expires after 15 minutes, and only works in a private chat with the bot.

Linked chats are listed in Settings and can be disconnected there. Generating a new code replaces any unused one.

Supported message formats

```text
/expense 12.50 food lunch
food 12.50 lunch
RM12.50 food lunch
```

Expenses are dated by when the message was sent, in Malaysia time (Asia/Kuala_Lumpur).
