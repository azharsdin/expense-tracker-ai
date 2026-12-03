# Expense Tracker AI

A modern personal finance platform built with Next.js 16 and Supabase.

## Vision

Expense Tracker AI is more than an expense recorder.

It is an AI-powered personal finance assistant capable of:

- Expense tracking
- Telegram expense capture
- Receipt OCR
- AI categorisation
- Budget management
- Financial insights
- Excel export
- Reporting dashboard

---

## Technology

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Supabase
- GitHub

---

## Current Status

Sprint 6 complete

Current milestone:

- Authentication complete
- Database complete
- Dashboard complete
- Expense service complete
- Expense form complete
- Expense list complete
- Dashboard summary cards complete
- Budgets complete
- Monthly summary complete
- Reports complete
- Charts complete
- Telegram bot complete

Next milestone:

OCR Receipt Upload

---

## Development Philosophy

Small commits.

Test every feature.

Build production-quality software.

---

## Telegram Bot Setup

1. Create a bot with @BotFather and copy its token.
2. Run `supabase/migrations/20261203000000_telegram_accounts.sql` in Supabase.
3. Add these environment variables:

```
SUPABASE_SERVICE_ROLE_KEY=...      # server only, never expose to the browser
TELEGRAM_BOT_TOKEN=...
TELEGRAM_BOT_USERNAME=...          # optional, enables the "open bot" link
TELEGRAM_WEBHOOK_SECRET=...        # random string, A-Z a-z 0-9 _ -
APP_TIMEZONE=Asia/Kuala_Lumpur     # optional, used for expense dates
```

4. Register the webhook (the app must be reachable over HTTPS):

```bash
curl "https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/setWebhook" \
  -d "url=https://<your-domain>/api/telegram/webhook" \
  -d "secret_token=$TELEGRAM_WEBHOOK_SECRET" \
  -d 'allowed_updates=["message"]'
```

5. In the app, open Settings → Generate link code, then send `/start <code>` to the bot.

Message format: `<amount> <category> [description]`, e.g. `12.50 food lunch`.
