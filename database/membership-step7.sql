-- STEP 7: membership entitlement foundation (no payment processing)
create table if not exists public.user_memberships (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','premium')),
  status text not null default 'active' check (status in ('active','pending','expired','cancelled')),
  starts_at timestamptz not null default now(),
  expires_at timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.user_memberships enable row level security;
drop policy if exists "Users read own membership" on public.user_memberships;
create policy "Users read own membership" on public.user_memberships
  for select to authenticated using (auth.uid() = user_id);

-- No client INSERT/UPDATE/DELETE policies are intentionally created.
-- Membership activation and expiry must be performed by a trusted server/admin process.
insert into public.user_memberships(user_id, plan, status)
select id, 'free', 'active' from auth.users
on conflict (user_id) do nothing;

-- Optional trigger for future signups: create a Free membership automatically.
create or replace function public.create_default_membership()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.user_memberships(user_id, plan, status)
  values (new.id, 'free', 'active') on conflict (user_id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created_membership on auth.users;
create trigger on_auth_user_created_membership after insert on auth.users
for each row execute procedure public.create_default_membership();
