# Gestion 360

Le portail de la communauté des gestionnaires de l'ESP Dakar, porté par le **BPG — Bureau des Gestionnaires**.
*Une formation. Une communauté. Toute une vie.*

Cette première phase livre **le site public**. Les espaces Étudiant, Alumni et BPG sont annoncés mais pas
développés (voir [docs/NEXT_PHASES.md](docs/NEXT_PHASES.md)).

## Démarrer

Prérequis : Node.js 20 ou plus.

```bash
npm install
cp .env.example .env.local   # puis remplir, voir les commentaires
npm run dev                  # http://localhost:3000
```

Pour voir les gabarits remplis (articles, événements, galerie…) avec des données **fictives** :

```bash
CONTENT_SOURCE=fixtures npm run dev
```

Un bandeau doré le signale sur chaque page ; ce mode est refusé en production.

## Commandes

| Commande            | Rôle                                                       |
| ------------------- | ---------------------------------------------------------- |
| `npm run dev`       | Serveur de développement                                   |
| `npm run build`     | Build de production (échoue si un contenu est invalide)    |
| `npm run start`     | Lance le build                                             |
| `npm run lint`      | ESLint                                                     |
| `npm run typecheck` | Types des routes + TypeScript strict                       |
| `npm test`          | Tests unitaires (Vitest)                                   |
| `npm run test:e2e`  | Tests navigateur (Playwright, sur le build : `build` avant) |

## Organisation

```
src/
  app/(public)/      Toutes les pages publiques (une route = un dossier)
  app/               Layout racine, 404, sitemap, robots, image de partage
  components/        ui/ (boutons, tags, modale…), layout/ (header, footer), editorial/ (cartes, frise, galerie)
  features/          Logique par domaine : formations, search, contact, bpg
  content/           LES CONTENUS — c'est ici qu'on publie (voir ci-dessous)
  lib/content/       Schémas Zod + dépôt unique de lecture (filtre brouillons et accords)
  lib/seo/           Métadonnées, JSON-LD, images Open Graph
  lib/supabase/      Clients Supabase (prêts pour les espaces membres)
  proxy.ts           /espace/* → /connexion/* tant que les espaces ne sont pas ouverts
supabase/migrations/ Migrations SQL (non appliquées : voir docs/DEPLOYMENT.md)
tests/               unit/, e2e/, fixtures/ (données fictives, jamais publiées)
docs/                Documentation projet
```

## Publier un contenu

Tout passe par `src/content/*.ts`, validé par Zod au build :

- une formation → `programs.ts` (avec ses sources datées) ;
- un article, un événement, un projet, un album, un portrait → `collections.ts` ;
- le mandat, la feuille de route, les membres → `bpg.ts`.

Règles appliquées automatiquement par `src/lib/content/repository.ts` : seuls les contenus
`status: "published"` sont visibles ; un portrait ou un projet sans `consent: true` n'apparaît pas ;
une photo sans `authorized: true` est retirée. Les sections vides se masquent ou affichent un état honnête.

## Documentation

[Périmètre](docs/PRODUCT_SCOPE.md) · [Charte](docs/BRAND_GUIDELINES.md) · [Design system](docs/DESIGN_SYSTEM.md) ·
[Sources](docs/CONTENT_SOURCES.md) · [Inventaire des contenus](docs/CONTENT_INVENTORY.md) ·
[Ressources à fournir](docs/ASSETS_REQUIRED.md) · [Architecture](docs/ARCHITECTURE.md) · [Sécurité](docs/SECURITY.md) ·
[Tests](docs/TEST_REPORT.md) · [Audit design](docs/DESIGN_AUDIT.md) · [Déploiement](docs/DEPLOYMENT.md) ·
[Phases suivantes](docs/NEXT_PHASES.md)
