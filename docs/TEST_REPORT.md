# Rapport de tests — 17 décembre 2026

## Commandes exécutées (toutes au vert)

| Commande | Résultat |
|---|---|
| `npm run lint` | 0 erreur, 0 avertissement |
| `npm run typecheck` | OK (TypeScript strict, types de routes générés) |
| `npm test` | 4 fichiers, **29 tests passés** |
| `npm run build` | OK, 55 pages générées ; échoue si un contenu est invalide |
| `npm run test:e2e` | **67 passés**, 3 ignorés volontairement (tests réservés à l'autre profil), profils ordinateur 1440 px et Pixel 7 |

## Couverture

**Unitaires** : recherche (accents, casse, sigles « D.S.E.C.G », mots-outils, regroupement) ; filtres des formations
(sigle, domaine, ambition, aucun résultat, réinitialisation) ; contenus (brouillons exclus, sources datées, liens
« formations proches » valides, aucune activité 2027 marquée réalisée, repères vérifiés seulement, aucun contenu
d'exemple publié) ; mode fixtures (filtres d'accord et d'autorisation, refus en production) ; formulaire de contact
(validation de chaque champ, nettoyage, limitation, « non configuré » sans envoi).

**Navigateur** : 23 pages → statut 200, un seul `h1`, titre, aucune erreur console, aucun débordement horizontal ;
7 URL inexistantes ou non publiées → vraie 404 (dont un brouillon) ; `/espace/etudiant` → `/connexion/etudiant`,
sans champ mot de passe ; `noindex`, robots.txt, sitemap (sans brouillon ni connexion) ; en-têtes de sécurité ;
menu mobile (ouverture, Échap, retour du focus, navigation) ; état actif desktop ; filtres et URL partageable ;
comparateur (modale, tableau, Échap) ; exploration par ambition ; recherche ; formulaire (erreurs, puis refus honnête,
texte conservé) ; lien d'évitement au clavier.

## Vérifications manuelles

- **Largeurs** 320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920 px × 17 pages : aucun débordement horizontal.
  Deux textes à 10 px détectés (sous-titre du nom, compteurs BPG) puis corrigés.
- **Captures** ordinateur et mobile de toutes les pages principales relues ; corrigés : cartes de connexion
  désalignées, compteurs de statuts qui se chevauchaient sur la page BPG, courbe qui coupait la liste de la 404,
  césure typographique de la page recherche.
- **Gabarits remplis** (mode fixtures) : article, événement annulé, projet, album, portrait relus ; brouillon et
  portrait sans accord → 404.
- **Galerie au clavier** : ouverture, flèche droite (photo 2/5), Échap, focus rendu à la miniature.

## Lighthouse (mobile, throttling simulé « Slow 4G », build de production local)

| Page | Perf. | Access. | Bonnes pratiques | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` (avec le logo SVG) | 93 | 100 | 100 | 100 | 2,6 s | 0 | — |
| `/formations` (après ajout du logo) | 93 | 100 | 100 | 100 | 3,0 s | 0 | — |
| `/formations/dsecg` | 95 | 100 | 100 | 100 | 2,9 s | 0 | 70 ms |
| `/bpg` | 91 | 100 | 100 | 100 | 3,1 s | 0 | 160 ms |
| `/contact` | 96 | 100 | 100 | 100 | 2,7 s | 0 | 90 ms |
| `/departement` | 95 | 100 | 100 | 100 | 2,9 s | 0 | — |
| `/alumni` | 95 | 100 | 100 | 100 | 2,9 s | 0 | 80 ms |
| `/recherche`, `/connexion` | 95–98 | 100 | 100 | 66* | 2,3–2,9 s | 0 | — |

\* SEO 66 attendu : ces pages sont volontairement en `noindex`.

**Objectif non atteint : LCP ≤ 2,5 s.** Le LCP est le grand titre en Playfair : il est repeint quand la police
arrive (3 fichiers, ≈ 113 Ko). Pistes : retirer l'italique de Playfair du préchargement, ou `display: optional`
(au prix d'une police de secours au premier chargement). Mesure à refaire sur l'hébergement réel.

Corrigés pendant l'audit : Zod embarqué dans le navigateur (violation CSP `eval` + 50 Ko inutiles), ordre des titres
(formations), liste de définitions invalide (département), contraste des chiffres or sur blanc (connexion).

## Refonte des animations (17 décembre 2026, soir)

- `npm run lint`, `npm run typecheck`, `npm test` (29/29), `npm run build`, `npm run test:e2e` (67 réussis, 3 ignorés par profil) : au vert.
- Aucun débordement horizontal sur 17 pages × 10 largeurs (320 à 1920 px).
- Lighthouse mobile : accueil 95 / 100 / 100 / 100 (LCP 2,5 s), formations 93 / 100 / 100 / 100 (LCP 3,1 s), BPG 92 / 100 / 100 / 100 (LCP 3,1 s).
- Vérifié dans Chromium : balayage des boutons, portes des espaces, lignes de domaines, transitions entre pages (déclenchées à chaque lien interne), aucune erreur console.
- Avec `prefers-reduced-motion: reduce` : tous les contenus visibles, aucun mouvement.
- Non vérifié : Safari et Firefox. Sans support des animations pilotées par le défilement ou des View Transitions, ces effets ne jouent pas et le contenu reste visible.

## Interactions de lecture (17 décembre 2026, nuit)

- `lint`, `typecheck`, tests unitaires (29/29), `build`, e2e : 71 réussis, 5 ignorés par profil. Trois tests ajoutés : filtre de la feuille de route, raccourci « / », sommaire et aperçu des domaines.
- Aucun débordement sur 17 pages × 10 largeurs.
- Lighthouse mobile, accueil, trois mesures : performance 96, 91 et 87 (LCP 2,5 à 3,3 s). L'accueil charge un peu plus de JavaScript (sommaire, aperçu des domaines). BPG 92, fiche DSECG 93. Accessibilité, bonnes pratiques, SEO : 100.

## Non testé

- Lecteurs d'écran réels (NVDA, VoiceOver, TalkBack) : seule l'analyse automatique et le clavier ont été vérifiés.
- Appareils physiques et Safari iOS : uniquement l'émulation Chromium.
- Envoi réel du formulaire (aucun canal configuré) ; migration Supabase non appliquée.
- Mesures terrain (Core Web Vitals réels) : aucun déploiement.

## Grand livre des formations (18/12/2026)

- `npm run lint`, `tsc --noEmit`, `npm run build` : OK.
- Vitest : 34/34 (5 nouveaux dans `tests/unit/catalogue.test.ts` : 35 entrées sans trou, fusion DESCAF,
  aucune entrée historique rattachée à une fiche, intitulés d'origine conservés, indexation de la recherche).
- Playwright : 73 réussis, 5 ignorés (tests propres à un format d'écran). Nouveau test « grand livre » :
  filtre Doublon, ouverture d'une ligne, renvoi vers la fiche DESCAF, lien direct `#rec-07`, état vide, réinitialisation.
- Chromium, 1440 et 375 px : pas de débordement horizontal, aucune erreur console.
- Lighthouse mobile (local, `next start`) sur `/formations/registre` : 100 / 100 / 100 / 100, LCP 0,9 s, TBT 70 ms, CLS 0.

## Formations, vague 3 (18/12/2026)

- lint, typecheck, build : OK. Vitest 35/35. Playwright 75 réussis, 5 ignorés (nouveau test : escalier,
  parcours DST CGO → DGC → DSGC, fiche suivante).
- Pas de débordement à 320, 375, 390, 768, 1024, 1440, 1920 px sur `/formations` et quatre fiches.
- Lighthouse mobile (local) : `/formations` 96 / 100 / 100 / 100 (LCP 0,9 s, TBT 240 ms) ;
  `/formations/dgc` et `/formations/dsecg` 100 partout. Deux premières mesures ratées (NO_NAVSTART,
  erreur d'enregistrement de Lighthouse), relancées.
