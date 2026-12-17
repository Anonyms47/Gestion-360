# Design system

Tout est dans `src/app/globals.css` (tokens + classes typographiques) et `src/components/`.

## Tokens

| Catégorie | Valeurs |
|---|---|
| Couleurs | voir BRAND_GUIDELINES ; teintes dérivées par `color-mix` (`line`, `line-strong`, `ink-muted`, `on-navy-muted`) |
| Typo | `.t-display`, `.t-h1`, `.t-h2`, `.t-h3`, `.t-lead`, `.t-kicker`, `.t-quote` (tailles fluides `clamp`) |
| Rayons | `rounded-xs` (2px) et `rounded-sm` : angles presque droits, pas de pilules |
| Durées | `--dur-fast` 140 ms, `--dur-base` 220 ms, `--dur-slow` 280 ms ; `prefers-reduced-motion` coupe tout |
| Z-index | `--z-header`, `--z-overlay`, `--z-modal` |
| Mise en page | `.wrap` (82rem, marges fluides), `.measure` / `.prose-g360` (≈ 68 caractères) |
| Focus | double anneau or + bleu nuit, visible sur fond clair comme sur bleu nuit |
| Breakpoints | ceux de Tailwind (`sm` 640, `md` 768, `lg` 1024, `xl` 1280) ; navigation complète à partir de `xl` |

## Composants

| Composant | Fichier | Rôle |
|---|---|---|
| `BrandLogo` | layout/BrandLogo | Logo BPG (quand fourni) + nom Gestion 360 |
| `Header` | layout/Header | Navigation desktop, menu mobile plein écran (focus piégé, Échap) |
| `Footer` | layout/Footer | Signature, navigation secondaire, légal |
| `ButtonLink`, `Button` | ui/Button | 4 variantes, rectangulaires |
| `TextLink` | ui/TextLink | Lien éditorial avec flèche |
| `Kicker` | ui/Kicker | Surtitre avec trait diagonal |
| `Breadcrumb` | ui/Breadcrumb | Fil d'Ariane + JSON-LD |
| `Tag` | ui/Tag | Statuts (texte explicite, jamais la couleur seule) |
| `EmptyState` | ui/EmptyState | État vide sobre |
| `Modal` | ui/Modal | `<dialog>` natif |
| `ShareButton` | ui/ShareButton | Partage natif, sinon copie du lien |
| `SourceNote` | ui/SourceNote | Sources et date de vérification |
| `ArticleCard`, `EventCard`, `ProjectCard`, `PortraitCard` | editorial/ | Cartes éditoriales (plusieurs formats) |
| `EventStatus` | editorial/EventStatus | Les 7 statuts d'événement |
| `GalleryLightbox` | editorial/GalleryLightbox | Grille + visionneuse clavier |
| `AnnualRoadmap` | editorial/AnnualRoadmap | Feuille de route vivante (5 statuts, formes distinctes) |
| `Curve`, `UniverseIcon`, `Media` | editorial/ | Courbe de charte, icônes d'univers, images |
| `FormationExplorer`, `FormationComparison` | features/formations | Filtres, ambitions, comparateur |
| `ContactForm` | features/contact | Formulaire accessible, validé côté serveur |
| `LegalPage`, `NotFoundContent` | legal/, layout/ | Gabarits légal et 404 |

Les champs de formulaire, la recherche et les états de chargement/erreur sont écrits dans leur page plutôt
qu'en composants abstraits : ils n'ont qu'un usage aujourd'hui.

## Une composition par page

Accueil (photographique/typographique), Département (frise documentaire), Formations (guide d'orientation),
Fiche (dossier, bandeau technique bleu nuit), Vie étudiante (couverture magazine), Article (lecture),
Événements (agenda), Projets (portfolio), Galerie (reportage), Alumni (récits), BPG (rapport d'activité),
Contact (minimal), Connexion (trois portes).
