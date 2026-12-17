# Sécurité

## Mis en place

| Mesure | Où |
|---|---|
| En-têtes : CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy`, HSTS, COOP ; `X-Powered-By` retiré | `next.config.ts` (testé en e2e) |
| CSP : `default-src 'self'`, pas d'`unsafe-eval` en production, `frame-ancestors 'none'`, `form-action 'self'`, `object-src 'none'` | `next.config.ts` |
| `X-Robots-Tag: noindex` sur `/connexion` et `/espace` | `next.config.ts` |
| Aucun HTML brut injecté : les articles sont des blocs typés rendus en texte (pas de `dangerouslySetInnerHTML`, sauf JSON-LD échappé) | `actualites/[slug]`, `lib/seo/JsonLd.tsx` |
| Validation serveur Zod de toutes les entrées du formulaire, caractères de contrôle retirés, longueurs bornées | `features/contact/schema.ts` |
| Anti-spam : champ piège invisible + délai minimal de 2,5 s | `features/contact/actions.ts` |
| Limitation : 3 envois / 10 min par client ; l'IP n'est pas stockée (empreinte SHA-256 tronquée, en mémoire) | `features/contact/rate-limit.ts` |
| Aucun envoi simulé : sans canal configuré, le serveur répond « non envoyé » | `features/contact/delivery.ts` |
| Brouillons, contenus sans accord, photos non autorisées filtrés en un seul point | `lib/content/repository.ts` (testé) |
| Données d'exemple interdites en production | `repository.ts` (testé) |
| Clé Supabase secrète lue uniquement côté serveur (`server-only`), jamais préfixée `NEXT_PUBLIC_` | `delivery.ts`, `.env.example` |
| Table `contact_requests` : RLS activée, aucune politique, droits retirés à `anon`/`authenticated` | `supabase/migrations/` |
| `.env*` ignorés par git ; aucun secret dans le dépôt (vérifié par recherche) | `.gitignore` |
| Aucun mot de passe collecté, aucun compte, aucune route privée exposée | `/connexion/*`, `proxy.ts` |

## Limites connues

- **CSP avec `'unsafe-inline'`** pour scripts et styles : nécessaire au pré-rendu statique de Next.js sans nonce.
  Passer aux nonces forcerait toutes les pages en rendu dynamique. À réévaluer avec les espaces membres.
- **Limitation en mémoire** : efficace sur une instance ; sur un hébergement serverless multi-instances, la
  remplacer par un compteur partagé (table Supabase, Upstash…) avant d'ouvrir le formulaire.
- Pas de CAPTCHA : à ajouter seulement si le spam passe les protections actuelles.

## Avant toute collecte réelle de données personnelles

1. Désigner le responsable du traitement au sein du BPG et fixer la durée de conservation.
2. Vérifier les formalités auprès de la CDP (loi sénégalaise n° 2008-12 sur les données personnelles).
3. Compléter et faire valider `/confidentialite` et `/mentions-legales` (éléments entre crochets).
4. Appliquer la migration `contact_requests`, renseigner `CONTACT_DELIVERY` et `SUPABASE_SECRET_KEY` chez l'hébergeur.

Aucune conformité légale n'est revendiquée à ce stade.
