# Architecture

**Monolithe modulaire Next.js** : un seul déploiement pour le site public aujourd'hui et les espaces membres
demain. Pas de microservice, pas de service externe payant.

## Choix

| Choix | Pourquoi |
|---|---|
| Next.js 16, App Router, Turbopack | Rendu serveur et pré-rendu statique : rapide sur connexion lente, bon SEO |
| `cacheComponents` désactivé | Permet `dynamicParams = false` : un slug inconnu renvoie une **vraie 404** (vérifié) |
| Groupe de routes `(public)` | Le futur `(espace)` aura son propre layout et sa propre protection |
| Contenu local typé + Zod | Pas de CMS à maintenir en phase 1 ; un contenu invalide fait échouer le build |
| Dépôt unique `lib/content/repository.ts` | Seul endroit qui lit les contenus et applique les règles de publication ; fonctions async, remplaçables par Supabase sans toucher aux pages |
| Recherche maison (`features/search`) | ~50 lignes, insensible aux accents et à la casse, sigles normalisés, rendu serveur, 0 JS client |
| Formulaire en Server Action | Validation serveur, pas d'API publique à protéger en plus |
| Tailwind 4 + tokens CSS | Charte centralisée dans `globals.css` |
| `next/font` | Polices auto-hébergées, aucune requête vers Google |
| Zod tenu hors du navigateur | Les listes de valeurs vivent dans `lib/content/ids.ts` et `features/contact/options.ts` ; JS client ≈ 170 Ko transférés |

## Rendu

- Statiques : accueil, département, formations et fiches, BPG, Alumni, légales, connexion, sitemap, robots.
- Dynamiques : `/contact` (dépend de la configuration du canal), `/recherche` et `/actualites` (paramètres d'URL).
- Images Open Graph générées au build (`next/og`), une par fiche formation.

## Données

`src/content/*` → `lib/content/schema.ts` (Zod) → `lib/content/repository.ts` (publication, accord, tri) → pages.
Mode `CONTENT_SOURCE=fixtures` : remplace les collections vides par `tests/fixtures/content.ts` ; bandeau visible ;
`robots.txt` bloque tout ; refusé si `VERCEL_ENV=production`.

Tables prévues pour la migration vers Supabase : `programs`, `program_sources`, `articles`, `events`,
`student_projects`, `albums`, `album_items`, `portraits`, `mandates`, `mandate_members`, `commissions`,
`annual_activities`, `site_settings`, `contact_requests` et `program_catalogue_entries` (ces deux dernières
déjà écrites en migration, non appliquées).

## Proxy

`src/proxy.ts` ne s'applique qu'à `/espace/*` et redirige vers la page de connexion correspondante.
Il deviendra le point de contrôle de session (voir NEXT_PHASES).
