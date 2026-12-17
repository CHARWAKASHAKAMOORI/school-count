-- Run this once in Supabase: SQL Editor -> New query -> paste -> Run
create table if not exists responses (
  id bigint generated always as identity primary key,
  name text not null,
  batch text not null,
  phone text,
  created_at timestamptz default now()
);

-- one chance per person: same name in the same batch cannot repeat
create unique index if not exists one_name_per_batch
  on responses (batch, lower(name));

-- same phone number cannot repeat
create unique index if not exists one_phone
  on responses (phone) where phone is not null;

alter table responses enable row level security;
