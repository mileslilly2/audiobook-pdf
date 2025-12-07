-- Example Supabase schema for Audiobook SaaS

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  created_at timestamptz default now(),
  plan text default 'free' -- 'free' | 'pro'
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  title text,
  text text,
  audio_url text,
  created_at timestamptz default now()
);
