# Gestion 360 — Audit design complet du site public

> **Date :** 22 décembre 2026 · **Version auditée :** `main` @ `f3534f7` (PR #8 fusionnée) · **En ligne :** https://gestion-360-olive.vercel.app
>
> Ce document est écrit pour être **donné tel quel à Claude** (ou à tout autre développeur) comme brief de travail. Il contient le contexte, les contraintes à ne jamais enfreindre, l'état réel du site, les constats classés par gravité et un plan d'action. Chaque constat dit **où**, **ce qui ne va pas**, **pourquoi** et **ce qu'il faut faire**.

---

## 0. Brief à coller en tête de conversation

```text
Tu reprends le site public Gestion 360 (dépôt Anonyms47/Gestion-360, Next.js 16 App Router,
Tailwind CSS 4, TypeScript strict). Lis d'abord docs/AUDIT_DESIGN_COMPLET.md en entier, puis
AGENTS.md (Next 16 diffère de ce que tu connais : consulte node_modules/next/dist/docs/).

Ta mission : corriger les constats de l'audit dans l'ordre du plan d'action (section 7),
P1 d'abord, sans enfreindre les contraintes de la section 1. Ne réinvente pas la direction
artistique : améliore la variété des compositions, la lisibilité et le mobile avec les
éléments déjà en place (aplats bleu nuit, trait diagonal, courbe bleu nuit et or, Playfair
Display + Montserrat).

Pour chaque lot : modifie, puis exécute npm run lint, npx tsc --noEmit, npm test,
npm run build, puis les tests Playwright (rebuild avant). Vérifie visuellement à 320, 375,
768, 1024, 1440 et 1920 px. Ne dis jamais qu'une chose est testée si tu ne l'as pas testée.
```

---

## 1. Contraintes non négociables (à respecter dans toute correction)

**Charte BPG — source de vérité**
- Palette exclusive : bleu nuit `#0B1F3B`, or `#C9A35A`, gris clair `#F4F5F7`, anthracite `#2E2E2E`, blanc. Pas d'autre couleur de marque. Couleurs fonctionnelles (erreur, succès) avec parcimonie.
- L'or n'est **jamais** du texte courant sur fond blanc (contraste ≈ 2,2:1). Il sert sur bleu nuit, en filets, en détails.
- Typographies exclusives : **Playfair Display** (titres, citations, accroches) et **Montserrat** (texte, interface). Aucune autre police.
- Seul logo autorisé : celui du BPG, fichiers SVG officiels dans `public/brand/` (originaux dans `docs/brand/svg-originaux/`). Ne jamais le redessiner, le déformer, le recadrer pour enlever la signature, ni le recréer avec une police. Aucun logo ESP ou UCAD.
- Éléments graphiques : trait diagonal (élan), courbe bleu nuit et or (continuité), aplats (structure), motif diagonal discret, icônes linéaires (Lucide) bleu nuit avec accents or.

**Interdits visuels** : dégradés génériques, glassmorphism, sphères, 3D, photos ou personnages générés par IA, ombres lourdes, cartes arrondies partout, boutons pilule, grilles répétitives de trois cartes, titres systématiquement centrés, sections identiques, parallaxe excessive, statistiques fictives, faux logos partenaires, faux témoignages, emojis comme iconographie.

**Authenticité** : ne rien inventer (personnes, dates, chiffres, témoignages, partenaires, contacts, réseaux sociaux, programmes, durées, débouchés). Une section sans donnée fiable est **masquée** ou remplacée par un état honnête et sobre.

**Périmètre** : site public uniquement. Les espaces Étudiant, Alumni et BPG restent « en préparation » : pas de faux compte, pas de mot de passe, pas de tableau de bord simulé. Aucun module de notes. Ni enseignants ni administration présentés. Le formulaire de contact ne doit jamais simuler un envoi réussi.

**Mouvement** : interactions courantes 120–280 ms ; animations éditoriales longues exceptionnelles ; `prefers-reduced-motion` respecté ; aucun contenu masqué en attendant une animation.

**Sécurité** : aucun secret dans Git ; jamais de clé privilégiée Supabase côté navigateur ; ne pas appliquer de migration Supabase sans accord explicite du porteur.

---

## 2. État actuel du site

### 2.1 Stack et organisation
- Next.js 16.5 (App Router, Turbopack), React 19, Tailwind CSS 4, TypeScript strict, Zod, lucide-react, Vitest, Playwright.
- Contenu typé et validé par Zod dans `src/content/*` (lu via `src/lib/content/repository.ts`). Supabase relié mais **aucune table appliquée**.
- Collections vides aujourd'hui : articles, événements datés, projets, albums, portraits Alumni, membres et commissions du BPG.
- Contenu réel disponible : 15 formations documentées (`src/content/programs.ts`), registre de 35 intitulés (`/formations/registre`), programme prévisionnel 2027 du BPG (20 activités, janvier–juin, toutes « prévues », `src/content/bpg.ts`), repères historiques ENSUT → ISG → ESP (2005), une seule photo (`src/assets/campus-esp.webp`, 800×533).

### 2.2 Routes et état réel

| Route | État | Contenu réel |
|---|---|---|
| `/` | Complète | Hero photo, campus en ce moment, ADN, domaines, saison, Alumni, BPG, espaces |
| `/departement` | Complète, sans photo | Histoire, communauté, univers, valeurs |
| `/formations` | Complète | Escalier des niveaux, filtres, mode ambition, comparateur, liste |
| `/formations/[slug]` | 15 fiches | Fiche éditoriale, cursus, dossier de sources |
| `/formations/registre` | Complète | Grand livre des 35 intitulés |
| `/vie-etudiante` | Complète, majoritairement états vides | Couverture magazine, chemin de fer, saison |
| `/actualites`, `/evenements`, `/projets`, `/galerie` (+ `[slug]`) | États vides | `/evenements` affiche le programme 2027 |
| `/alumni` (+ `portraits/[slug]`) | Textes, sans portrait | Réseau, contributions, mentorat « pas encore actif » |
| `/bpg` (+ `mandats/[slug]`) | Complète, membres et commissions à venir | Raison d'être, feuille de route filtrable, mandats |
| `/contact` | Formulaire prêt, **réception non activée** (affiché) | Validation, anti-spam, limitation |
| `/recherche` | Fonctionnelle | Index statique `/api/recherche` (formations, registre, pages) |
| `/connexion`, `/connexion/[espace]` | États « en préparation » | Aucun champ de connexion |
| `/mentions-legales`, `/confidentialite`, `/conditions` | Textes à valider (crochets) | — |
| 404 | Page de marque | Liens vers les rubriques |

### 2.3 Fonctionnalités interactives présentes
- **Recherche instantanée** : `/`, Ctrl/⌘ K ou loupe ; combobox ARIA, flèches, Entrée, Échap ; surlignage or ; index chargé à la première ouverture ; plein écran sur mobile.
- **Menu mobile** : icône deux traits (le court en or), panneau bleu nuit à bord diagonal, rubriques numérotées avec promesse, « Tu es ici », recherche, trois espaces « en préparation ».
- **Sommaire vivant** (accueil, ≥ 1360 px) et **sommaire de fiche** (fiches formation).
- **Formations** : escalier Bac+2 / +3 / +5 au survol ; filtres nom, domaine, niveau, régime ; mode « par ambition » ; comparateur de deux formations ; navigation fiche précédente / suivante.
- **Feuilles de route filtrables** par univers (accueil, vie étudiante, BPG, événements).
- **Transitions de page** (View Transitions), animations au défilement (`animation-timeline: view()`), sweep diagonal, filets or qui se déroulent.

### 2.4 Design system en place
- Tokens dans `src/app/globals.css` : `--color-navy`, `--color-gold`, `--color-mist`, `--color-ink`, `--color-ink-muted` (#5C5C5C), `--color-line`, `--color-line-strong`, `--color-on-navy-muted` (#BFC5CC) ; `--radius-xs` 2px, `--radius-sm` 4px ; durées 140 / 220 / 280 ms ; `--ease-out`.
- Gouttière `clamp(1.125rem, 0.6rem + 2.6vw, 3rem)`, conteneur 82rem.
- Composants : `src/components/{layout,editorial,ui}`, `src/features/*`. Voir `docs/DESIGN_SYSTEM.md` (vagues 1 à 6).

---

## 3. Méthode de l'audit

- Build de production local, captures pleine page des 23 routes à **1440 px** et **375 px** (mouvement réduit pour que tout le contenu apparaisse), plus les états ouverts du menu et de la recherche.
- Relevé automatique dans le navigateur, page par page : statut HTTP, erreurs console, débordement horizontal, nombre de `h1`, polices calculées, couleurs de texte et de fond, rayons, tailles de texte, images sans `alt`, cibles interactives < 24 px, contraste des textes sur fond opaque.
- Revue visuelle de chaque capture selon la grille du prompt maître (§40) et les questions anti-génériques.

### Résultats mesurés
- **Aucune** erreur JavaScript, **aucun** débordement horizontal, **un seul `h1`** par page, **aucune** image sans `alt`, **aucun** bouton pilule, **aucun** contraste insuffisant détecté sur les textes à fond opaque (les textes semi-transparents n'ont pas pu être mesurés).
- Polices : 100 % Playfair Display + Montserrat.
- Rayons : 2 px (58 éléments) et cercles (10 points de frise). Conforme.
- Couleurs hors des cinq de la charte : uniquement des **neutres dérivés** (#5C5C5C texte secondaire, #BFC5CC texte secondaire sur bleu nuit, #D8DBE0 et #ACB3BC filets, blanc à 85 %, or à 50–85 % d'opacité). Acceptable mais à documenter comme tokens dérivés.
- **Tailles de texte** : 12 px (≈ 1 450 occurrences) et 13 px (≈ 1 030) dominent ; 11 px sur 119 éléments, dont **40 dans le grand livre**.
- **Cibles tactiles < 24 px** : cases « Comparer » (16 px), case de consentement du contact (20 px), bouton de réinitialisation des filtres (icône seule), fil d'Ariane (21 px), liens de navigation desktop (19 px de haut), liens de sources (16 px).
- Hauteur des pages sur mobile : accueil **11 730 px** (≈ 14 écrans), formations **10 830 px**, BPG 7 690 px, vie étudiante 7 760 px.

---

## 4. Constats transversaux

Gravité : **P0** bloquant · **P1** important · **P2** amélioration · **P3** détail. Aucun P0 relevé.

### P1-1 · Le programme 2027 est montré cinq fois · ✅ corrigé (lot 2)
- **Où :** accueil (« Le campus en ce moment » + « Au-delà des salles »), `/vie-etudiante` (« Six mois, six univers »), `/bpg` (« Programme annuel 2027 »), `/evenements` (« Le programme prévisionnel du BPG »).
- **Problème :** la même liste de 20 activités, avec des compositions proches, sert de contenu principal à cinq endroits. Le visiteur a l'impression d'un site qui remplit avec ce qu'il a.
- **À faire :** une seule **source de référence** (`/bpg#feuille-de-route`, la plus complète). Ailleurs, un **extrait ciblé et différent** : accueil = le prochain mois seulement (déjà le bloc « Janvier 2027 ») et supprimer la grille par univers d'« Au-delà des salles » ; vie étudiante = garder le filtre par univers (c'est l'angle « magazine ») ; événements = remplacer la grille complète par un lien vers le BPG et l'état « aucune date confirmée ». Chaque page garde une seule entrée vers la feuille de route.
- **Fait :** le programme complet n'est plus détaillé qu'à deux endroits, avec deux angles : `/bpg` (référence, statuts) et `/vie-etudiante` (filtre par univers). L'accueil garde le prochain mois et remplace la grille par un **index des six univers** (nom, période, nombre de rendez-vous) qui mène à la vie étudiante. `/evenements` remplace la grille par **« En attente de date »** : le nombre de rendez-vous prévus par mois, sur fond clair, avec un lien vers le programme détaillé.

### P1-2 · Les compositions se répètent d'une page à l'autre · ✅ corrigé (lot 3)
- **Où :** presque toutes les sections ouvrent avec le même gabarit « `/ ÉTIQUETTE` en capitales + titre Playfair à gauche + court paragraphe gris à droite ». Grilles de **trois colonnes séparées par un filet** : accueil « Une porte, trois univers », `/connexion`, `/alumni` « Trois façons de rester », `/departement` « Nos univers » (3 × 2).
- **Problème :** c'est exactement le « template » que le prompt maître demande d'éviter (§6.1, §37). Chaque page a une tête différente, mais le corps se ressemble.
- **À faire :** réserver le gabarit étiquette + titre + paragraphe aux **ouvertures de page**. Dans le corps, varier : titre pleine largeur avec texte en dessous, titre vertical en marge, texte en colonne étroite décalée, citation géante, liste numérotée en grand. Supprimer au moins deux grilles de trois : à l'accueil, les trois espaces deviennent une **ligne compacte** (trois liens sur une bande) puisque `/connexion` les détaille ; à `/alumni`, les trois contributions deviennent une liste numérotée verticale avec grands chiffres en contour.
- **Fait :** il ne reste aucune grille de trois cartes.
  - Accueil : « Ton espace » devient une **bande compacte** (titre court à gauche, trois liens à droite, une seule mention « en préparation ») ; « Le BPG en action » passe de quatre cartes à une **liste de verbes en italique**, chacun suivi de sa phrase.
  - `/connexion` : trois **bandes pleine largeur**, le nom de l'espace en très grand, la promesse et le contenu prévu à droite ; une seule mention « En préparation » sous la liste.
  - `/alumni` : « Trois façons de rester » devient une **liste verticale à grands chiffres en contour**, avec le titre en marge (collant sur grand écran) ; l'appel « Proposer mon portrait » devient le bouton principal de la page ; mentorat et rencontres passent en lignes, l'espace Alumni en bande fine.
  - Vie étudiante (lot 2) : couverture typographique.

### P1-3 · Une seule photographie, utilisée deux fois ; des pages sans image · ✅ en partie (lot 2)
- **Où :** la photo du campus est le hero de l'accueil **et** la couverture de `/vie-etudiante`. `/departement`, `/alumni`, `/bpg`, `/connexion`, `/contact` n'ont aucune image.
- **Problème :** la répétition affaiblit l'effet de la photo. Le prompt veut une photographie narrative ; le blocage est réel (ressources non fournies), mais la mise en page doit le compenser.
- **À faire :** garder la photo **uniquement à l'accueil**. Remplacer la couverture de vie étudiante par une **couverture typographique** (grand titre + numéro de saison + trait diagonal, comme une une de magazine sans photo). Sur `/departement`, une composition « archive » purement typographique pour les trois noms (déjà amorcée dans l'en-tête). Préparer des emplacements photo masqués quand vides (`src/content` → champ `cover` optionnel), pour que les vraies photos s'insèrent sans refonte. Ne **jamais** générer ou télécharger de photo de substitution.
- **Fait :** la photo n'apparaît plus qu'à l'accueil. La couverture de `/vie-etudiante` devient typographique : « La saison », « 2027 » en contour, « 6 univers, de janvier à juin », traits diagonaux de la charte.
- **Reste :** préparer des emplacements photo optionnels dans le contenu (lot 3) ; obtenir de vraies photos (ressource BPG).

### P1-4 · Les états vides s'empilent et se ressemblent tous · ✅ corrigé (lot 4)
- **Où :** même composant « trait or + titre Playfair + texte, bordure gauche » partout : bas de `/vie-etudiante` (agenda, projets, albums : trois à la suite), `/bpg` (membres, commissions, réalisations : trois), `/alumni` (portraits), `/actualites`, `/projets`, `/galerie`, `/evenements`.
- **Problème :** honnêtes, mais répétés, ils donnent l'impression d'un chantier. Sur `/actualites`, `/projets` et `/galerie`, le pied de page est plus haut que le contenu.
- **À faire :** **regrouper** sur une page les vides voisins en un seul bloc (« Ce qui arrive bientôt » avec trois lignes courtes). Sur `/bpg`, fusionner membres et commissions en un seul encart. Donner aux pages vides de rubrique (`/actualites`, `/projets`, `/galerie`) une vraie mise en page d'attente : ce que la rubrique publiera, comment proposer un contenu, un lien vers ce qui existe déjà (formations, saison). Garder le ton, varier la forme.
- **Fait :**
  - `/vie-etudiante` : quand agenda, projets et albums sont tous vides, un seul bloc « Ce qui arrive bientôt » (trois lignes courtes avec lien) remplace les trois états vides.
  - `/bpg` : membres et commissions fusionnés en un encart « L'équipe du mandat » ; le compteur de statuts devient une phrase (« 20 activités au programme, aucune encore confirmée. ») et n'affiche le détail que s'il y a au moins deux statuts différents.
  - `/actualites`, `/projets`, `/galerie` : nouvelle mise en page d'attente (`RubricWaiting`) : une phrase forte, ce que la rubrique publiera, un encart bleu nuit pour proposer un contenu, et trois liens « En attendant ». Le texte change pour chaque rubrique.
  - Nouveau composant `ComingSoon` pour regrouper les rubriques vides voisines. `EmptyState` reste pour les cas isolés (catégorie vide, portraits Alumni, agenda de `/evenements`).

### P1-5 · Notes et étiquettes trop petites, gris secondaire trop clair · ✅ corrigé (lot 1)
- **Correction du constat initial :** les paragraphes principaux étaient déjà à 16 px (taille du `body`). Les 12–13 px relevés venaient des métadonnées, des aides de formulaire et des notes ; les 11 px des étiquettes (`Tag`, en-têtes du grand livre, légendes photo, touches clavier).
- **Fait :** plus aucun texte sous 12 px ; paragraphes descriptifs à 14 px passés à 15 px ; notes rédigées en phrases passées de 13 à 14 px ; gris secondaire plus foncé (`--bpg-text-muted` 78 % → 88 % d'anthracite, `--bpg-on-primary-muted` 74 % → 80 % de blanc).
- **Reste :** les métadonnées courtes (dates, compteurs, libellés de champ) restent à 13 px, ce qui respecte le plancher fixé.

### P1-6 · Le mobile hérite de logiques desktop · ✅ corrigé (lot 5)
- **Où :** `/formations` affiche « Survole une formation pour voir où elle mène » sur écran tactile (`src/features/formations/CursusStairs.tsx:43`) ; l'escalier n'a pas d'équivalent tactile. Les trois listes déroulantes + recherche des filtres occupent un écran entier avant le premier résultat. L'accueil fait ≈ 14 écrans.
- **À faire :** sur tactile (`@media (hover: none)`), texte « Touche une formation pour voir où elle mène » et premier toucher = surligner, second = ouvrir (ou bouton « Voir les suites »). Replier les filtres derrière un bouton « Filtrer (n) » sur mobile, la recherche restant visible. Raccourcir l'accueil mobile en supprimant les doublons du P1-1 et en compactant les espaces (P1-2).
- **Fait :**
  - Escalier : sur écran tactile, le texte devient « Touche une formation pour voir où elle mène » ; le premier toucher allume la formation et ses suites, le second ouvre la fiche, et un lien « Ouvrir la fiche … » (44 px) apparaît. Les événements souris émulés après un toucher sont ignorés.
  - Filtres : sur téléphone, seule la recherche est visible ; un bouton « Filtrer » (avec le nombre de filtres actifs) déplie domaine, niveau et régime.
  - Accueil : marges et espacements du haut réduits sur téléphone, sur-titre raccourci ; la photo commence à 696 px au lieu de 779 px sur un écran de 375 × 812, donc dans le premier écran.

### P1-7 · La signature du logo est illisible dans l'en-tête · ⏳ en partie (lot 7, attend le BPG)
- **Où :** en-tête desktop et mobile ; logo affiché à 48 px de haut, la signature « L'innovation dans la continuité » fait ≈ 5 px.
- **Problème :** un élément de la charte devient une rayure grise. Il est interdit de recadrer le logo nous-mêmes.
- **À faire :** **demander au BPG** une variante compacte officielle (sigle sans signature) pour les petites tailles. En attendant, monter le logo à 56 px en desktop si l'en-tête le permet, sans le déformer. Ne pas modifier le SVG.

- **Fait :** logo de l'en-tête porté à 56 px à partir de 768 px (44 px sur téléphone), sans modifier le SVG ; la variante compacte officielle est ajoutée aux ressources à demander (`docs/ASSETS_REQUIRED.md`, ligne 20), avec un message prêt à envoyer au BPG. Reste bloqué tant que le BPG ne l'a pas fournie.
### P1-8 · Cibles tactiles sous 24 px · ✅ corrigé (lot 1)
- **Où :** cases « Comparer » (16 × 16), consentement du contact (20 × 20), bouton icône de réinitialisation des filtres (sans libellé visible), fil d'Ariane (21 px), liens des sources (16 px).
- **À faire :** zone cliquable ≥ 44 × 44 sur mobile, ≥ 24 × 24 partout (WCAG 2.2 · 2.5.8) en agrandissant le `label` plutôt que la case. Ajouter le libellé « Réinitialiser » au bouton de filtres.
- **Fait :** bouton de réinitialisation avec libellé visible (109 × 48 px) ; cases « Comparer » à 20 px dans un libellé cliquable de 44 px ; liens de navigation desktop, du fil d'Ariane et du pied de page à 24 px minimum. Restent sous 24 px uniquement des liens insérés dans une phrase (sources, « Écris-nous »), couverts par l'exception « en ligne » de la règle 2.5.8.

### P2-1 · Pages bleu nuit qui se fondent dans le pied de page · ✅ corrigé (lot 6)
- **Où :** `/connexion/[espace]`, page 404, bas de `/evenements` : la dernière section est bleu nuit, le pied de page aussi, et **deux courbes** se superposent (celle de la page et celle du pied de page).
- **À faire :** soit terminer ces pages par une bande gris clair ou blanche, soit masquer la courbe du pied de page quand la section précédente est bleu nuit (prop `variant` sur `Footer`).

- **Fait :** les pages qui finissent en bleu nuit (fiches formation, `/connexion/[espace]`, 404) portent `data-navy-end` ; le pied de page y prend un filet or à la jonction et masque sa propre courbe. `/evenements` ne finit plus en bleu nuit depuis le lot 2.
### P2-2 · Pied de page lourd et identique partout · ✅ corrigé (lot 5)
- **Où :** toutes les pages ; bloc slogan géant + courbe + quatre colonnes ≈ 450 px desktop, ≈ 1 100 px mobile.
- **À faire :** garder le slogan à l'accueil uniquement ou le réduire de moitié ailleurs ; sur mobile, colonnes en accordéon ou en deux colonnes compactes.
- **Fait :** slogan réduit (≈ 2 rem au lieu de la taille des titres de section), espacements resserrés ; sur téléphone, la colonne « Explorer » (déjà dans le menu) est masquée, « Au quotidien » et « Espaces membres » sont côte à côte, une seule mention « en préparation ». Hauteur mesurée : 1 314 → 864 px sur téléphone, 762 → 645 px sur ordinateur.

### P2-3 · Animations longues trop nombreuses · ✅ corrigé (lot 6)
- **Où :** hero accueil (`hero-settle` 1 400 ms, `hero-sweep` 1 100 ms), `cover-cut` (vie étudiante), `curve-draw`, `unroll`, déroulés de frises au défilement.
- **Problème :** chaque animation est sobre, mais leur accumulation dépasse la règle « longues = exceptionnelles » (§26).
- **À faire :** **une seule** animation longue par page (celle de l'en-tête). Ramener les autres à ≤ 280 ms ou les supprimer. Conserver le respect de `prefers-reduced-motion`.

- **Fait :** une seule animation longue par page, celle de l'en-tête : photo d'accueil 1 400 → 900 ms (le trait or reste à 1 100 ms), tracé de la courbe 1 400 → 900 ms ; filet or sous les mots 900 → 280 ms, traits diagonaux 1 000 → 280 ms. Les animations liées au défilement suivent le geste et ne sont pas minutées.
### P2-4 · Résumés coupés au milieu d'une phrase · ✅ corrigé (lot 6)
- **Où :** liste des formations (`FormationExplorer.tsx:290`, `line-clamp-3`), recherche (`line-clamp-1/2`).
- **À faire :** rédiger un champ `excerpt` court (≤ 160 caractères, phrase complète) par formation dans `src/content/programs.ts` et l'utiliser dans les listes ; garder la troncature seulement en filet de sécurité.

- **Fait :** champ `excerpt` (≤ 160 caractères, vérifié par le schéma) rédigé pour les 15 formations publiées à partir de leur présentation, utilisé par la liste et la recherche ; la présentation complète reste cherchable.
### P2-5 · Filigranes et grands chiffres rognés · ✅ corrigé (lot 6)
- **Où :** « 2026 » de l'en-tête BPG, « 2005 » du Département, « 404 », sigle en filigrane des fiches (chevauche le badge « Classes en cours »).
- **À faire :** les contenir dans leur section (`overflow-hidden` + position calculée) et éviter qu'ils passent sous un élément interactif ou un badge.

- **Fait :** « 2026 » (BPG), « 2005 » (Département) et « 404 » tiennent désormais dans leur section ; le sigle en filigrane des fiches, qui doublait le grand sigle et passait sous le badge, est retiré.
### P2-6 · Domaines présentés trois fois de la même manière · ✅ corrigé (lot 2)
- **Où :** accueil « Trouve ta voie », `/departement` « Nos univers », `/formations` (filtres et ambitions).
- **À faire :** au Département, parler des **métiers et de la communauté** (le pourquoi), pas lister les six domaines avec flèche ; le lien vers les formations suffit.
- **Fait :** au Département, la grille de six cartes devient une seule phrase en Playfair, « Ici, on apprend à tenir et vérifier les comptes, financer et mesurer les risques… », dont chaque métier est un lien vers les formations du domaine.

### P2-7 · Tokens dérivés non documentés · ✅ corrigé (lot 7)
- **Où :** #5C5C5C, #BFC5CC, #D8DBE0, #ACB3BC, opacités de blanc et d'or.
- **À faire :** les déclarer dans `docs/BRAND_GUIDELINES.md` comme neutres dérivés autorisés, et interdire toute nouvelle teinte hors de cette liste.

- **Fait :** les cinq neutres dérivés (valeur, calcul, usage, contraste) et les opacités admises sont listés dans `docs/BRAND_GUIDELINES.md`, avec l'interdiction de toute autre teinte. La seule teinte hors liste trouvée dans le code (`#13305A`, deux survols) est remplacée par des opacités du bleu nuit.
### P3 · Détails · ✅ corrigé (lot 6)
- Le carré « / » à côté de la loupe ressemble à une case vide pour qui ne connaît pas le raccourci : l'afficher seulement au survol ou au focus de la loupe.
- « Cas 1 » affiché quand il n'existe qu'un seul cas d'admission (fiche DSECG) : retirer la numérotation quand il n'y a qu'un cas.
- Les étiquettes « EN PRÉPARATION » en capitales encadrées se répètent sur l'accueil et `/connexion` : une seule mention par bloc suffit.

- **Fait :** le carré « / » n'apparaît qu'au survol ou au focus de la loupe ; « Cas 1 » n'est plus affiché quand il n'y a qu'un cas ; les mentions « en préparation » sont uniques par bloc depuis le lot 3. Aussi corrigés : cellule grise vide de la grille des classes (bordures au lieu d'un fond), bande « Sa place dans le cursus » sans phrase négative (masquée si rien n'est documenté), titre du contact sur une colonne plus large, case de consentement agrandie, bouton « Envoyer » en style secondaire tant que la réception n'est pas activée.
---

## 5. Constats page par page

### Accueil `/`
- **Forces :** hero réussi (photo sur aplat bleu nuit, courbe en cadre, titre Playfair expressif, soulignement or) ; « Trouve ta voie » sur bleu nuit avec aperçu des sigles ; bloc « Janvier 2027 » + appel à la rédaction ; sommaire vivant.
- **À corriger :** P1-1 (supprimer la grille par univers d'« Au-delà des salles » ou la remplacer par une composition magazine courte pointant vers vie étudiante) ; P1-2 (« Une porte, trois univers » en bande compacte) ; sur mobile la photo arrive après les deux boutons : la remonter juste sous le titre, avant le paragraphe.
- **Question anti-générique :** la page reste spécifique grâce au hero et à la frise ENSUT → ESP. La deuxième moitié (BPG, espaces) pourrait appartenir à n'importe quelle association.

### Département `/departement`
- **Forces :** en-tête avec les trois noms barrés, frise sur bleu nuit, « Quatre mots qu'on entend souvent dans les couloirs ».
- **À corriger :** aucune image (P1-3) → renforcer la dimension « archive » typographique ; « Nos univers » est une grille 3 × 2 redondante (P1-2, P2-6) ; « Les générations » et « La suite » forment deux cartes égales banales : en faire une seule bande de sortie.

### Formations `/formations`
- **Forces :** escalier des niveaux, distinction « Avec des classes cette année » / « ouverture à confirmer », liste éditoriale lisible, lien vers le grand livre.
- **À corriger :** le **DUT**, formation d'entrée principale, est absent de l'escalier et relégué en note « Niveau non documenté » : afficher une marche « Premier cycle (niveau à confirmer) » plutôt qu'une note ; P1-6 (survol sur mobile, filtres) ; P1-8 (cases « Comparer ») ; P2-4 (résumés tronqués) ; la bande de sigles en contour qui défile est décorative : la raccourcir ou la retirer sur mobile.

### Fiche formation `/formations/[slug]`
- **Forces :** grand sigle, bande d'informations bleu nuit, sections numérotées, dossier de sources, navigation précédente / suivante.
- **À corriger :** quand aucune passerelle n'est documentée, « Sa place dans le cursus » montre trois barres et une phrase négative : masquer la bande ou n'afficher que le niveau ; grille des classes avec **cellule grise vide** quand le nombre n'est pas un multiple de trois (fiche DUT : 4 classes) ; dossier de la fiche en quatre colonnes de texte à 12 px, très dense ; colonne de droite vide sous le sommaire sur les fiches courtes.

### Grand livre `/formations/registre`
- **Forces :** bilan chiffré sur bleu nuit avec double trait comptable, filtres, lignes dépliables, méthode expliquée. Page la plus originale du site.
- **À corriger :** 40 textes à 11 px (P1-5) ; sur mobile, vérifier que les statuts restent lisibles et que la ligne dépliée ne dépasse pas l'écran.

### Vie étudiante `/vie-etudiante`
- **Forces :** couverture de magazine, sommaire numéroté avec état réel, « chemin de fer » des rubriques à écrire, saison filtrable.
- **À corriger :** photo dupliquée (P1-3) ; trois états vides consécutifs en bas (P1-4) ; à 1440 px, six colonnes de mois trop étroites avec césures forcées (« Accompagne-ment », « créa-tion ») : passer à trois colonnes × deux lignes en dessous de 1600 px ; les boutons d'univers passent sur deux lignes.

### Actualités, Événements, Projets, Galerie
- **À corriger :** pages réduites à un titre et un état vide (P1-4) ; `/evenements` duplique le programme complet (P1-1) et se fond dans le pied de page (P2-1).

### Alumni `/alumni`
- **Forces :** accroche forte, courbe « hier / aujourd'hui / demain », honnêteté sur le mentorat et les portraits.
- **À corriger :** aucune image ni portrait (bloqué par les ressources) ; « Trois façons de rester dans l'histoire » en grille de trois (P1-2) ; le bloc final aligne trois éléments de poids égal (mentorat, rencontres, espace) : donner la priorité à l'appel « Proposer mon portrait ».

### Le BPG `/bpg`
- **Forces :** identité institutionnelle plus affirmée, feuille de route avec légende des statuts, frise des mandats.
- **À corriger :** compteur de statuts affichant « 0 » pour quatre statuts sur cinq : n'afficher que les statuts non nuls ou une phrase (« 20 activités prévues, aucune encore confirmée ») ; membres + commissions = deux états vides côte à côte (P1-4) ; filigrane « 2026 » rogné (P2-5).

### Contact `/contact`
- **Forces :** avertissement clair sur la réception non activée, profils en boutons, consentement, mention de confidentialité.
- **À corriger :** le titre se casse en « Un mot / pour / le BPG ? » (colonne trop étroite) : élargir la colonne ou réduire la taille ; case de consentement 20 px (P1-8) ; le bouton « Envoyer » a l'air actif alors que l'envoi est désactivé : style secondaire + texte « Envoi bientôt disponible ».

### Connexion `/connexion` et `/connexion/[espace]`
- **Forces :** honnêteté totale, aucune collecte.
- **À corriger :** grille de trois cartes identique à celle de l'accueil (P1-2) : différencier (par exemple trois bandes horizontales pleine largeur, chacune avec sa promesse en grand) ; pages d'espace qui se fondent dans le pied de page (P2-1).

### Recherche (dialogue et `/recherche`)
- **Forces :** rapide, accessible au clavier, surlignage cohérent avec la charte, plein écran mobile.
- **À corriger :** sur mobile, les intitulés longs en Playfair prennent trois lignes : afficher le sigle en titre et l'intitulé complet en 15 px Montserrat dessous ; aucun autre défaut relevé.

### Menu mobile
- **Forces :** vraie conception mobile, cibles de 44 à 86 px, hiérarchie claire, « Tu es ici ».
- **À corriger :** rien de bloquant ; vérifier que la liste des trois espaces reste atteignable sans défilement sur 320 × 568.

### Pages légales et 404
- Pages légales : lisibles ; textes entre crochets à faire valider (hors design).
- 404 : réussie graphiquement ; corriger P2-1 (double courbe).

---

### Corrections complémentaires (après les 7 lots)

Constats page par page restés ouverts, corrigés sans nouvelle ressource :

- ✅ Formations : le DUT a sa marche « Premier cycle · niveau à confirmer » (palier en pointillé, aucune source ne donne son niveau) au lieu d'une note ; le mur de sigles défilant est masqué sur téléphone.
- ✅ Vie étudiante : la saison passe en trois colonnes × deux lignes sous 1600 px (plus de césures forcées).
- ✅ Département : « Les générations » et « La suite » fusionnées en une seule bande de sortie (trois liens en lignes).
- ✅ Fiche formation : dossier en deux colonnes, textes à 15 px, sources à 14 px.
- ✅ Recherche (page et dialogue) : le sigle en titre, l'intitulé complet en dessous.
- ✅ Menu mobile : tout le menu, trois espaces compris, tient sans défilement sur 320 × 568.
- ✅ Dépendances : mises à jour correctives (Tailwind 4.3.5, lucide-react 1.96, supabase-js 2.121) ; `npm audit` : 0 vulnérabilité.

Restent bloqués par les ressources : photographies (Département, Alumni, couvertures), logo compact (P1-7), portraits.


## 6. Grille d'évaluation (§40 du prompt maître)

| Critère | Points | Note | Justification |
|---|---:|---:|---|
| Fidélité à la charte BPG | 15 | 13 | Palette, polices, logo officiel, courbe et trait respectés ; signature du logo illisible dans l'en-tête ; neutres dérivés non documentés. |
| Originalité des compositions | 15 | 10 | Têtes de page variées, grand livre et escalier originaux ; corps de page répétitifs, grilles de trois, programme 2027 répété cinq fois. |
| Authenticité des contenus | 15 | 14 | Rien d'inventé, sources datées, états honnêtes ; la répétition donne une impression de remplissage. |
| Qualité typographique | 10 | 7 | Titres Playfair maîtrisés ; textes courants trop petits (12–13 px), étiquettes à 11 px. |
| Traitement photographique | 10 | 4 | Une seule photo, bien mise en scène à l'accueil, mais dupliquée ; la plupart des pages sans image (blocage de ressources). |
| Expérience mobile | 10 | 7 | Menu et recherche excellents, aucun débordement ; survol sur tactile, filtres envahissants, pages très longues. |
| Simplicité d'utilisation | 10 | 8 | Navigation claire, recherche efficace ; trop d'entrées vers le même programme. |
| Cohérence graphique | 5 | 4 | Univers reconnaissable partout ; doubles courbes en fin de page. |
| Qualité des interactions | 5 | 4 | Recherche, filtres, sommaires réussis ; animations longues trop nombreuses. |
| Attention aux détails | 5 | 3 | Cellule grise vide, filigranes rognés, compteur à zéro, titre du contact cassé, cibles trop petites. |
| **Total** | **100** | **74** | |

> Cet audit est plus sévère que `docs/DESIGN_AUDIT.md` (91 %) : il regarde le site dans son ensemble et non page par page, et compte les répétitions et les petits défauts visuels. L'objectif de 90 est atteignable en traitant les P1-1 à P1-6 et les P2-1 à P2-5, sans nouvelle ressource ; le traitement photographique restera limité tant que de vraies photos ne sont pas fournies.

---

## 7. Plan d'action priorisé

| Lot | Contenu | Constats | Fichiers principaux |
|---|---|---|---|
| **1 · Lisibilité** ✅ | Plancher de tailles, texte secondaire plus sombre, cibles ≥ 24/44 px, libellé du bouton de réinitialisation | P1-5, P1-8 | `globals.css`, `FormationExplorer.tsx`, `FormationFilters`, `contact/page.tsx`, `Breadcrumb` |
| **2 · Déduplication** ✅ | Programme 2027 : une référence, des extraits différents ; domaines au Département ; photo seulement à l'accueil | P1-1, P1-3, P2-6 | `page.tsx` (accueil), `vie-etudiante/page.tsx`, `evenements/page.tsx`, `departement/page.tsx` |
| **3 · Compositions** ✅ | Varier les corps de section, supprimer deux grilles de trois, couverture typographique de vie étudiante, connexion en bandes | P1-2 | accueil, `alumni/page.tsx`, `connexion/page.tsx`, `vie-etudiante/page.tsx` |
| **4 · États vides** ✅ | Regrouper, mettre en page les rubriques vides, compteur BPG | P1-4, BPG | `EmptyState`, `actualites`, `projets`, `galerie`, `bpg/page.tsx` |
| **5 · Mobile** ✅ | Escalier tactile, filtres repliables, photo d'accueil remontée, pied de page compact | P1-6, P2-2 | `CursusStairs.tsx`, `FormationExplorer.tsx`, `Footer.tsx` |
| **6 · Finitions** ✅ | Fin de page bleu nuit, animations longues, résumés `excerpt`, filigranes, cellule vide, titre du contact, « Cas 1 », carré « / » | P2-1, P2-3, P2-4, P2-5, P3 | `Footer.tsx`, `globals.css`, `programs.ts`, fiche `[slug]/page.tsx`, `Header.tsx` |
| **7 · Charte** ✅ | Documenter les neutres dérivés ; demander la variante compacte du logo au BPG | P1-7, P2-7 | `docs/BRAND_GUIDELINES.md`, `docs/ASSETS_REQUIRED.md` |

Après chaque lot : lint, types, tests unitaires, build, Playwright (après rebuild), captures à 320 / 375 / 768 / 1024 / 1440 / 1920 px, Lighthouse mobile sur l'accueil et `/formations` (objectifs : performance ≥ 90, accessibilité, bonnes pratiques et SEO ≥ 95, LCP ≤ 2,5 s, CLS ≤ 0,1).

---

## 8. Ce qu'il ne faut pas changer

- Le **hero de l'accueil** (photo sur aplat, courbe en cadre, titre) et son comportement mobile.
- Le **grand livre** (`/formations/registre`) : structure, bilan, méthode.
- La **recherche instantanée** et le **menu mobile** (sauf le détail mobile des intitulés).
- L'**escalier des niveaux** sur desktop, la liste en deux groupes et la fiche formation (hors détails listés).
- Les **mentions d'honnêteté** : « en préparation », « prévisionnel », « réception non activée », « ouverture à confirmer ». On peut changer leur forme, jamais leur sens.
- Le système de tokens, les rayons de 2 px, l'absence de pilules et d'ombres.

---

## 9. Critères d'acceptation des corrections

- Le programme 2027 n'apparaît en entier qu'à un seul endroit ; chaque autre page en montre un extrait différent ou un lien.
- Plus aucune grille de trois cartes identiques en dehors de `/connexion` (et celle-ci est différenciée).
- La photo du campus n'apparaît qu'une fois.
- Aucun paragraphe sous 15 px, aucune étiquette sous 12 px.
- Aucune cible interactive sous 24 × 24 px ; ≥ 44 px sur mobile pour les contrôles de formulaire.
- Aucun message de survol sur écran tactile.
- Pas de double courbe ni de fusion bleu nuit / pied de page.
- Au plus une animation de plus de 280 ms par page ; rien ne bouge avec `prefers-reduced-motion: reduce`.
- Zéro erreur console, zéro débordement de 320 à 1920 px, tous les tests verts.
- Aucune information, personne, date ou image inventée.

## 10. Ressources qui débloqueraient le design (à demander au BPG)

1. Photographies authentiques et autorisées : vie du département, événements, bureau, campus (≥ 1600 px de large, nom du photographe).
2. Variante compacte officielle du logo (sigle sans signature) pour l'en-tête et le favicon.
3. Membres du bureau et commissions (noms, fonctions, photos autorisées).
4. Premiers contenus : un article, un portrait Alumni autorisé, une date confirmée.
5. Version haute définition de la photo du campus actuellement utilisée.
