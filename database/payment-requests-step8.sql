-- Step 8: demandes de paiement Premium (aucun encaissement automatique)
create table if not exists public.premium_payment_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  method text not null check (method in ('MVola','Orange Money','Yas','Autre')),
  amount numeric(14,2) not null check (amount > 0),
  currency text not null default 'MGA' check (currency = 'MGA'),
  transaction_reference text not null check (length(trim(transaction_reference)) between 3 and 160),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  admin_note text,
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.premium_payment_requests enable row level security;

-- Un utilisateur ne peut créer une demande que pour son propre compte.
drop policy if exists "payment_requests_insert_own" on public.premium_payment_requests;
create policy "payment_requests_insert_own" on public.premium_payment_requests
  for insert to authenticated with check (auth.uid() = user_id and status = 'pending');

-- Un utilisateur ne voit que ses propres demandes.
drop policy if exists "payment_requests_select_own" on public.premium_payment_requests;
create policy "payment_requests_select_own" on public.premium_payment_requests
  for select to authenticated using (auth.uid() = user_id);

-- Les comptes portant le rôle admin dans app_metadata peuvent examiner et traiter.
drop policy if exists "payment_requests_admin_all" on public.premium_payment_requests;
create policy "payment_requests_admin_all" on public.premium_payment_requests
  for all to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create index if not exists premium_payment_requests_user_created_idx
  on public.premium_payment_requests(user_id, created_at desc);
create index if not exists premium_payment_requests_status_created_idx
  on public.premium_payment_requests(status, created_at desc);

-- IMPORTANT: l'approbation dans cette table ne modifie PAS automatiquement
-- user_memberships. Après vérification réelle du paiement, l'administrateur
-- doit mettre à jour user_memberships via un canal sécurisé.
