-- Step 3: normalized Aviator round history.
-- Run in Supabase SQL Editor. The server writes with a server-side service role key.
create table if not exists public.aviator_rounds (
  id bigint generated always as identity primary key,
  provider text not null check (provider in ('SPRIBE', 'STUDIO')),
  external_id text not null,
  multiplier numeric(12, 2) not null check (multiplier >= 1),
  played_at timestamptz not null,
  source_status text not null default 'verified'
    check (source_status in ('verified', 'quarantined')),
  created_at timestamptz not null default now(),
  unique (provider, external_id)
);

create index if not exists aviator_rounds_provider_played_at_idx
  on public.aviator_rounds (provider, played_at desc);

alter table public.aviator_rounds enable row level security;

-- Public read is intentionally disabled by default.
-- Add a SELECT policy only if you want authenticated/public clients to read
-- the history directly. The backend endpoint can read using server credentials.
