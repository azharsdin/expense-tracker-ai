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

telegram_links

Columns

id

user_id

chat_id (bigint, unique)

telegram_user_id (bigint, unique)

telegram_username

first_name

last_name

created_at

linked_at

last_seen_at

---

Row Level Security

Enabled

Policies

SELECT

INSERT

UPDATE

DELETE

Rows are written by the Telegram webhook with the service-role client.

---

Recommended SQL

```sql
create table telegram_links (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  chat_id bigint not null unique,
  telegram_user_id bigint unique,
  telegram_username text,
  first_name text,
  last_name text,
  created_at timestamptz not null default now(),
  linked_at timestamptz not null default now(),
  last_seen_at timestamptz
);

alter table telegram_links enable row level security;

create policy "Users can view own telegram link"
on telegram_links for select
using (auth.uid() = user_id);

create policy "Users can insert own telegram link"
on telegram_links for insert
with check (auth.uid() = user_id);

create policy "Users can update own telegram link"
on telegram_links for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete own telegram link"
on telegram_links for delete
using (auth.uid() = user_id);
```

---

Table

telegram_link_codes

One-time codes for linking a Telegram chat from Settings. Codes expire after
15 minutes and are deleted when claimed by the webhook.

Columns

code (primary key)

user_id

expires_at

created_at

---

Row Level Security

Enabled

Policies

SELECT

INSERT

DELETE

---

Recommended SQL

```sql
create table telegram_link_codes (
  code text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

alter table telegram_link_codes enable row level security;

create policy "Users can read own telegram link codes"
on telegram_link_codes for select
using ((select auth.uid()) = user_id);

create policy "Users can insert own telegram link codes"
on telegram_link_codes for insert
with check ((select auth.uid()) = user_id);

create policy "Users can delete own telegram link codes"
on telegram_link_codes for delete
using ((select auth.uid()) = user_id);

create index telegram_link_codes_user_id_idx on telegram_link_codes(user_id);
```
