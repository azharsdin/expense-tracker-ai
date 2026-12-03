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

chat_id

telegram_username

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

chat_id

---

Recommended SQL

```sql
create table telegram_links (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  chat_id text not null unique,
  telegram_username text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table telegram_links enable row level security;

create policy "Users can read own telegram links"
on telegram_links for select
using (auth.uid() = user_id);

create policy "Users can insert own telegram links"
on telegram_links for insert
with check (auth.uid() = user_id);

create policy "Users can update own telegram links"
on telegram_links for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete own telegram links"
on telegram_links for delete
using (auth.uid() = user_id);

create index telegram_links_user_id_idx on telegram_links(user_id);
create index telegram_links_chat_id_idx on telegram_links(chat_id);
```
