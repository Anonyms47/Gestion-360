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

## Mouvement

Trois gestes, tous tirés de la charte. Aucun autre type d'animation n'est utilisé.

| Geste | Où | Comment |
|---|---|---|
| **Le trait diagonal qui balaie** | Boutons (`.sweep`), lignes de liste (`.row-sweep`), portes des espaces (`.door`) | Aplat incliné à −22° qui traverse l'élément au survol ou au focus, 280 ms |
| **La courbe qui se trace** | Courbes décoratives (`.curve-draw` au chargement, `.sr-curve` au défilement), bord de section `CurveEdge`, fil Alumni | Découpe qui s'ouvre de gauche à droite, dans le sens où la courbe monte |
| **Le filet qui se déroule** | Soulignés or (`.ink-underline`), frises (`.sr-unroll`, `.sr-unroll-y`), mois de la feuille de route, diagonale des surtitres (`.sr-diag`) | Mise à l'échelle depuis l'origine |

Autres éléments :

- **Apparitions au défilement** (`.sr-rise`, `.sr-stagger`) : pilotées par la position de défilement (`animation-timeline: view()`), pas par un minuteur. Elles ne s'appliquent qu'à l'écran, si le navigateur les gère et si « moins de mouvement » n'est pas demandé. Sinon, tout est visible d'emblée. Elles ne concernent que des blocs courts, pour qu'aucun contenu ne reste à moitié transparent.
- **Filigranes** (`.outline-numeral`) : uniquement des repères vérifiés (2005, l'année du mandat, les numéros de mois, les sigles du catalogue, 404). Toujours `aria-hidden` : l'information reste dans le texte.
- **Transitions entre pages** : `src/app/(public)/template.tsx` enveloppe chaque page dans `<ViewTransition>` de React. L'ancienne page s'efface en 140 ms, la nouvelle monte de 14 px en 240 ms. L'en-tête reste fixe. Le sigle d'une formation passe de la liste à sa fiche (`name="sigle-<slug>"`). Sans support du navigateur, la navigation reste instantanée.
- **Barre de lecture** (`.read-progress`) sur les articles, projets et portraits : pilotée par le défilement, masquée sans support ou avec « moins de mouvement ».
- **Menu mobile** : le panneau s'ouvre de haut en bas, les rubriques arrivent l'une après l'autre (28 ms d'écart, 260 ms au total).

Rien n'est retardé avant d'être utilisable, aucune bibliothèque d'animation n'est chargée, et `prefers-reduced-motion: reduce` coupe tout mouvement.

## Interactions de lecture

- **Sommaire vivant de l'accueil** (`ChapterRail`) : en marge gauche à partir de 1360 px, une fois la couverture passée. Un repère par chapitre (liens vers les sections), un fil qui se remplit avec le défilement, le chapitre en cours écrit à la verticale. Sur les sections bleu nuit, il passe en clair.
- **Aperçu des domaines** (`DomainPicker`, accueil) : au survol ou au focus d'un domaine, ses sigles apparaissent dans la colonne de gauche. C'est un complément du lien, absent sur téléphone.
- **Sommaire des fiches formation** (`PageToc`) : en bas de la colonne latérale, collé pendant la lecture, la section en cours marquée du trait diagonal.
- **Feuille de route filtrable** (`AnnualRoadmap`) : boutons par univers (`aria-pressed`), nombre d'activités annoncé aux lecteurs d'écran, les mois réapparaissent en cascade.
- **Le relais des mandats** (page BPG) : avant (archives à retrouver), le mandat en cours, puis le suivant, présenté comme à venir.
- **Raccourci « / »** : ouvre la recherche (ou place le curseur dans le champ s'il existe déjà sur la page). Indiqué dans l'en-tête sur grand écran.

Ces composants partagent `useActiveSection` (`src/lib/hooks`) : une seule IntersectionObserver, aucun calcul au défilement.

## Formations (vague 3)

- `LevelStair` (`components/editorial`) : trois marches Bac+2 / Bac+3 / Bac+5, pleines jusqu'au niveau, la
  marche atteinte en or. Toujours décoratif : le niveau est écrit à côté.
- `CursusStairs` (`features/formations`) : l'escalier des niveaux de `/formations`. Trois aplats bleu nuit
  décalés (en diagonale sur mobile), nez de marche or qui se déroule au défilement. Survol ou focus d'un sigle :
  les formations liées par `leadsTo` s'allument, une phrase annonce le lien (zone `aria-live`).
- `leadsTo` (schéma `programs`) : poursuites vers une autre formation du département, **seulement** quand une
  fiche officielle les cite. Contrôlé au chargement (cible publiée, niveau supérieur).
- Fiche formation : bande « Sa place dans le cursus » (niveau + d'où l'on vient + où l'on va), sections
  numérotées et mises en forme selon leur contenu (phrases numérotées, pavés de mots-clés, métiers en grand,
  cas d'admission), sommaire collé à droite, « dossier de la fiche » en pied (à vérifier, formations proches,
  grand livre, sources), navigation précédente / suivante.
- Liste : résultats groupés par statut (classes en cours / ouverture à confirmer), ligne entière cliquable,
  fond qui glisse en diagonale au survol.

## Accueil — photographie du campus (vague 4)

- La photo est posée sur l'aplat bleu nuit, débordant de 4 rem sur la colonne du titre (ordinateur), pleine largeur sous le titre (téléphone).
- La courbe de la charte (`<Curve variant="frame" />`) cadre la photo par le bas : lame bleu nuit et lame or, comme sur la planche, puisqu'elle est posée sur une image et non sur un aplat.
- Mouvement : la photo est visible dès le premier affichage. Elle se pose (recul de 4 %, 1,4 s), le trait diagonal or la traverse une fois (1,1 s), puis elle glisse légèrement quand on quitte le haut de page. Avec « moins de mouvement », rien ne bouge.
- Image servie par `next/image` (AVIF/WebP, `preload`, flou de chargement) : c'est l'élément principal de la page pour Lighthouse.

## Vie étudiante — le magazine (vague 5)

- **Couverture** : bandeau « Le magazine des gestionnaires · Saison 2026-2027 », grand titre, titres de couverture qui mènent aux sections (chiffre réel tiré du programme), photo du campus entamée à gauche par le trait diagonal (grand écran ; l'angle se referme au chargement, la photo reste visible).
- **Sommaire** : les quatre rubriques numérotées, avec ce qu'elles contiennent aujourd'hui (« Premier article à écrire », « Dates à confirmer »…), calculé depuis les données.
- **Page blanche** : sans article publié, « À la une » devient le chemin de fer du magazine : les rubriques à écrire, avec un filet pointillé, et le lien pour proposer un sujet.
- **La saison** (`features/vie-etudiante/SeasonBoard.tsx`) : le programme prévisionnel 2027 en six colonnes de mois, lisible par univers. Choisir un univers allume ses rendez-vous et ses mois sur le fil (losanges or) ; les autres restent affichés, atténués. Légende annoncée aux lecteurs d'écran (`aria-live`).

## Navigation et recherche (vague 6)

- **Recherche instantanée** (`features/search/SearchDialog.tsx`) : la loupe, `/` ou Ctrl/⌘ K ouvrent une fenêtre qui descend du haut de l'écran (plein écran sur téléphone). Résultats à chaque frappe, groupés par nature, mots trouvés soulignés d'or ; ↑ ↓ pour choisir, Entrée pour ouvrir, Échap pour fermer (focus rendu à la loupe). Sans saisie : raccourcis et pistes. L'index (`/api/recherche`, pré-rendu au build, contenus publiés seulement) n'est chargé qu'à la première ouverture. Sans JavaScript, la loupe reste un lien vers `/recherche`.
- **Icône du menu** : deux traits inégaux, le court en or (rappel des traits diagonaux) ; au survol il s'allonge, ouvert il devient une croix.
- **Menu mobile** : descend avec un bord diagonal ; recherche en tête, rubriques numérotées avec leur promesse en une ligne (« Tu es ici » pour la page courante), les trois espaces marqués « en préparation », bouton Se connecter et signature. Rendu hors de l'en-tête (portail) pour que son flou d'arrière-plan ne piège pas la position fixe.
