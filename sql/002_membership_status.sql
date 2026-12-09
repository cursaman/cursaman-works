alter table public.cursaman_users
  add column if not exists membership_status text not null default 'associate';

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'cursaman_users_membership_status_check') then
    alter table public.cursaman_users
      add constraint cursaman_users_membership_status_check
      check (membership_status in ('associate', 'full'));
  end if;
end $$;

create index if not exists cursaman_users_membership_status_created_at_idx
  on public.cursaman_users (membership_status, created_at desc);

