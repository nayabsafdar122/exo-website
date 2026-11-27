-- EXO website: run this in Supabase → SQL Editor
create table if not exists public.submissions (
  id uuid primary key,
  created_at timestamptz not null default now(),
  type text not null check (type in ('contact','quote','meeting','application','newsletter','chat')),
  status text not null default 'new' check (status in ('new','in_progress','closed')),
  name text,
  email text,
  data jsonb not null default '{}'::jsonb,
  files jsonb not null default '[]'::jsonb
);
create index if not exists submissions_created_idx on public.submissions (created_at desc);
create index if not exists submissions_type_idx on public.submissions (type);

-- Only the server (service role key) may read/write. No public access.
alter table public.submissions enable row level security;

-- Private bucket for CVs and attachments
insert into storage.buckets (id, name, public) values ('uploads', 'uploads', false)
on conflict (id) do nothing;
