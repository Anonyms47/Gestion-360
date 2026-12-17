# Déploiement

**État : non déployé.** Le site est prêt pour une validation interne, pas pour une mise en ligne publique.

## État actuel (17 décembre 2026)

- Projet Vercel `gestion-360`, relié au dépôt GitHub : chaque push sur `main` redéploie la production, chaque autre branche crée une préversion.
- Adresse de production : https://gestion-360-olive.vercel.app (déploiement du commit `9863608`).
- Variables définies : `NEXT_PUBLIC_SITE_URL` (production), `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (production et préversions). Aucune clé secrète, `CONTACT_DELIVERY` absent : le formulaire de contact reste en état « non disponible ».
- Vérifié après déploiement : 17 routes en 200, `/espace/*` redirigé vers `/connexion/*`, vraie 404, en-têtes de sécurité et CSP présents, polices chargées, aucune erreur console ni débordement (1440 px et 375 px).
- **Attention** : l'adresse de production est publique et `robots.txt` autorise l'indexation. Le site sert à la validation interne ; ne pas diffuser le lien largement avant de lever les points bloquants ci-dessous.

## Avant la mise en ligne publique (bloquant)

1. Mentions légales et confidentialité complétées et validées (éléments entre crochets).
2. E-mail officiel du BPG renseigné (`src/content/site.ts`) ou formulaire activé.
3. Relecture humaine des 15 fiches formations (voir CONTENT_INVENTORY).

## Hébergement recommandé : Vercel (compatible Next.js 16 sans configuration)

1. Importer le dépôt GitHub dans Vercel, branche `main`.
2. Variables d'environnement (Production) :
   - `NEXT_PUBLIC_SITE_URL` = URL finale (ex. `https://gestion360.sn`) — indispensable pour canonical, sitemap, Open Graph ;
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` ;
   - **ne pas** définir `CONTENT_SOURCE` en production.
3. Les préversions Vercel sont automatiquement en `Disallow: /` (robots.txt).

Tout hébergeur Node.js convient aussi : `npm ci && npm run build && npm run start` (port 3000).

## Activer le formulaire de contact

1. Valider les points de docs/SECURITY.md (responsable, durée de conservation, CDP).
2. Appliquer `supabase/migrations/20261217000000_contact_requests.sql` sur le projet Supabase.
3. Ajouter chez l'hébergeur : `CONTACT_DELIVERY=supabase` et `SUPABASE_SECRET_KEY` (clé secrète, côté serveur seulement).
4. Envoyer un message de test et vérifier la ligne dans la table.
5. Si l'hébergement est serverless, remplacer la limitation en mémoire par un compteur partagé.

## Vérifications après déploiement

`/robots.txt`, `/sitemap.xml`, aperçu de partage d'une fiche formation (WhatsApp ou outil de débogage Open Graph),
en-têtes de sécurité, Lighthouse sur l'URL réelle.
