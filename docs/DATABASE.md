# Database

Table

expenses

Columns

id

user_id

expense_date

category

description

amount

created_at

updated_at

---

Row Level Security

Enabled

Policies

SELECT

INSERT

UPDATE

DELETE

---

Indexes

user_id

expense_date

---

Table

budgets

Columns

id

user_id

budget_month

category

amount

created_at

updated_at

---

Row Level Security

Enabled

Policies

SELECT

INSERT

UPDATE

DELETE

---

Indexes

user_id

budget_month

---

Recommended SQL

```sql
create table budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  budget_month text not null,
  category text not null,
  amount numeric(12, 2) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table budgets enable row level security;

create policy "Users can read own budgets"
on budgets for select
using (auth.uid() = user_id);

create policy "Users can insert own budgets"
on budgets for insert
with check (auth.uid() = user_id);

create policy "Users can update own budgets"
on budgets for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete own budgets"
on budgets for delete
using (auth.uid() = user_id);

create index budgets_user_id_idx on budgets(user_id);
create index budgets_budget_month_idx on budgets(budget_month);
```

---

Table

telegram_accounts

Columns

user_id (primary key)

telegram_chat_id (unique)

telegram_username

link_code (unique)

link_code_expires_at

linked_at

created_at

updated_at

---

Row Level Security

Enabled

Policies

SELECT

INSERT

UPDATE

DELETE

The Telegram webhook has no user session, so it uses the service-role key
(`SUPABASE_SERVICE_ROLE_KEY`) and always scopes queries to the `user_id`
linked to the verified chat.

---

Migration

`supabase/migrations/20261203000000_telegram_accounts.sql`
