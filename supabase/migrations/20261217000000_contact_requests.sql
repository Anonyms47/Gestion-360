-- Gestion 360 — réception des messages du formulaire de contact.
-- NON APPLIQUÉE : à exécuter seulement après validation par le BPG
-- (canal choisi, durée de conservation fixée, mentions de confidentialité relues).

create table if not exists public.contact_requests (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 80),
  email       text not null check (char_length(email) <= 160),
  profile     text not null check (profile in ('etudiant', 'alumni', 'futur-etudiant', 'partenaire', 'visiteur')),
  subject     text not null check (subject in ('gestion-360', 'activites-bpg', 'partenariat', 'contribution-alumni', 'suggestion', 'assistance')),
  message     text not null check (char_length(message) between 20 and 3000),
  handled_at  timestamptz
);

comment on table public.contact_requests is
  'Messages du formulaire public. Écriture uniquement par le serveur (clé secrète). Lecture réservée au futur espace BPG.';

-- RLS activée sans aucune politique : ni anon ni authenticated ne peuvent lire
-- ou écrire. Seul le serveur Next.js, avec la clé secrète, insère des lignes.
-- Les politiques de lecture pour l'espace BPG seront ajoutées avec l'authentification.
alter table public.contact_requests enable row level security;

revoke all on public.contact_requests from anon, authenticated;

create index if not exists contact_requests_created_at_idx on public.contact_requests (created_at desc);
