-- Sprint 6: link a Telegram chat to an Expense Tracker AI account.

create table telegram_accounts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  telegram_chat_id bigint unique,
  telegram_username text,
  link_code text unique,
  link_code_expires_at timestamptz,
  linked_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table telegram_accounts enable row level security;

create policy "Users can read own telegram account"
on telegram_accounts for select
using (auth.uid() = user_id);

create policy "Users can insert own telegram account"
on telegram_accounts for insert
with check (auth.uid() = user_id);

create policy "Users can update own telegram account"
on telegram_accounts for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete own telegram account"
on telegram_accounts for delete
using (auth.uid() = user_id);
