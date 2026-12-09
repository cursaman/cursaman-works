create table if not exists public.cursaman_users (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  phone text not null,
  password_hash text not null,
  created_at timestamptz not null default now(),
  constraint cursaman_users_username_format check (username ~ '^[a-z0-9_]{4,24}$'),
  constraint cursaman_users_phone_format check (phone ~ '^01[0-9]{8,9}$')
);

create table if not exists public.cursaman_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.cursaman_users(id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists cursaman_sessions_user_id_idx on public.cursaman_sessions(user_id);
create index if not exists cursaman_sessions_expires_at_idx on public.cursaman_sessions(expires_at);

create table if not exists public.cursaman_auth_attempts (
  id bigint generated always as identity primary key,
  bucket text not null,
  attempted_at timestamptz not null default now()
);
create index if not exists cursaman_auth_attempts_bucket_time_idx on public.cursaman_auth_attempts(bucket, attempted_at desc);

alter table public.cursaman_users enable row level security;
alter table public.cursaman_sessions enable row level security;
alter table public.cursaman_auth_attempts enable row level security;

revoke all on public.cursaman_users, public.cursaman_sessions, public.cursaman_auth_attempts from anon, authenticated;
grant all on public.cursaman_users, public.cursaman_sessions, public.cursaman_auth_attempts to service_role;
grant usage, select on sequence public.cursaman_auth_attempts_id_seq to service_role;

create or replace function public.cursaman_check_auth_rate(bucket_key text, max_attempts integer, window_seconds integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  recent_count integer;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext(bucket_key));
  select count(*) into recent_count
  from public.cursaman_auth_attempts
  where bucket = bucket_key
    and attempted_at > now() - (window_seconds * interval '1 second');
  if recent_count >= max_attempts then
    return false;
  end if;
  insert into public.cursaman_auth_attempts(bucket) values (bucket_key);
  return true;
end;
$$;
revoke all on function public.cursaman_check_auth_rate(text, integer, integer) from public, anon, authenticated;
grant execute on function public.cursaman_check_auth_rate(text, integer, integer) to service_role;

