# Gestion 360

Application de gestion 360 — **Next.js 16** (App Router, TypeScript, Tailwind CSS 4) et **Supabase** (Auth + Postgres).

## Prérequis

- Node.js 20 ou plus
- Un projet [Supabase](https://supabase.com/dashboard)

## Installation

```bash
npm install
cp .env.example .env.local
```

Renseigner dans `.env.local` l'URL du projet et la clé **publishable**
(Supabase → Project Settings → API Keys). Ne jamais y mettre la clé secrète.

```bash
npm run dev
```

Ouvrir http://localhost:3000 : sans session, on est redirigé vers `/login`.

## Structure

```
src/
  app/
    page.tsx              Tableau de bord (protégé)
    login/                Connexion / inscription (Server Actions)
    auth/confirm/         Lien de confirmation d'e-mail
    auth/signout/         Déconnexion
  lib/supabase/
    client.ts             Client navigateur
    server.ts             Client serveur (Server Components, actions, routes)
    proxy.ts              Rafraîchissement de session + protection des routes
  proxy.ts                Proxy Next.js (ex-middleware)
supabase/                 Configuration et migrations Supabase (CLI)
```

## Supabase en local (optionnel)

Nécessite Docker.

```bash
npx supabase start
npx supabase migration new <nom>
```

Toujours activer la RLS sur les tables du schéma `public`.

## Scripts

| Commande        | Rôle                       |
| --------------- | -------------------------- |
| `npm run dev`   | Serveur de développement   |
| `npm run build` | Build de production        |
| `npm run start` | Lance le build             |
| `npm run lint`  | ESLint                     |

## Contribution

1. Créer une branche à partir de `main`.
2. Faire des commits clairs et atomiques.
3. Ouvrir une pull request vers `main`.
