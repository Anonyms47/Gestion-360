-- Gestion 360 — registre documentaire des formations (« grand livre »).
-- NON APPLIQUÉE : la source actuelle est src/content/catalogue.ts. À exécuter
-- quand le contenu public passera sur Supabase (voir docs/NEXT_PHASES.md).

create table if not exists public.program_catalogue_entries (
  id                text primary key check (id ~ '^rec-[0-9]{2,}$'),
  number            integer not null unique check (number > 0),
  title             text not null,
  kind              text not null check (kind in ('diplome', 'certificat')),
  domain            text not null,
  standing          text not null check (standing in ('classes-actives', 'fiche-officielle', 'historique', 'doublon')),
  program_slug      text,
  duplicate_of      text references public.program_catalogue_entries (id),
  note              text not null,
  -- Ce que dit la source d'origine, sans le tenir pour vérifié.
  recorded          jsonb not null,
  source_label      text not null,
  checked_at        date not null,
  updated_at        timestamptz not null default now(),
  constraint historique_sans_fiche check (standing <> 'historique' or program_slug is null),
  constraint doublon_avec_reference check ((standing = 'doublon') = (duplicate_of is not null))
);

comment on table public.program_catalogue_entries is
  'Intitulés de formations recensés par des sources extérieures, rapprochés des sources vérifiées. Lecture publique, écriture réservée au futur espace BPG.';

alter table public.program_catalogue_entries enable row level security;

-- Lecture publique : ce registre est publié tel quel sur /formations/registre.
create policy "registre lisible par tous"
  on public.program_catalogue_entries for select
  to anon, authenticated
  using (true);

-- Aucune politique d'écriture : seules les migrations et, plus tard, l'espace BPG
-- (avec des rôles dédiés) pourront modifier le registre.
revoke insert, update, delete on public.program_catalogue_entries from anon, authenticated;
