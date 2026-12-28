-- Schéma initial minimal. À exécuter seulement après validation du projet Supabase.
create extension if not exists pgcrypto;

create table if not exists public.data_sources (
  id uuid primary key default gen_random_uuid(),
  source_key text not null unique,
  display_name text not null,
  provider_type text not null check (provider_type in ('game_engine','bookmaker')),
  connection_status text not null default 'pending'
    check (connection_status in ('pending','connected','disabled','error')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

insert into public.data_sources (source_key, display_name, provider_type)
values
 ('spribe','SPRIBE','game_engine'),
 ('studio','STUDIO','game_engine'),
 ('bet261','BET261','bookmaker'),
 ('1xbet','1XBET','bookmaker'),
 ('flashbet','FLASHBET','bookmaker')
on conflict (source_key) do nothing;

-- Les tables de rounds, utilisateurs, rôles et signaux seront ajoutées
-- dans les étapes dédiées, après validation du schéma et des sources réelles.
