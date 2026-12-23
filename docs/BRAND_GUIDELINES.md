# Charte appliquée

> Source : la planche d'identité visuelle du BPG (image 1672 × 941 px, reçue le 17 décembre 2026).
> Couleurs, typographies, logo, variantes, éléments graphiques et iconographie ont été confrontés à cette planche.

## Couleurs (seules couleurs de marque)

| Nom | HEX | Token CSS | Classe Tailwind | Usage |
|---|---|---|---|---|
| Bleu nuit | `#0B1F3B` | `--bpg-primary` | `navy` | Titres, boutons, grands aplats |
| Or | `#C9A35A` | `--bpg-accent` | `gold` | Accents, traits, texte **sur bleu nuit uniquement** |
| Gris clair | `#F4F5F7` | `--bpg-background` | `mist` | Fonds de sections |
| Anthracite | `#2E2E2E` | `--bpg-text` | `ink` | Texte courant |
| Blanc | `#FFFFFF` | `--surface-white` | `white` | Surfaces |

Fonctionnelles, avec parcimonie : erreur `#9B2C24`, confirmation `#2B5D3A`.

### Neutres dérivés autorisés

Ce ne sont pas de nouvelles couleurs : chacun est un mélange d'une couleur de la charte avec le blanc,
déclaré une seule fois dans `src/app/globals.css`. **Aucune autre teinte n'est admise** : toute nouvelle
nuance passe par un de ces tokens ou par une opacité des couleurs de la charte (liste ci-dessous).

| Token | Calcul | Valeur | Usage | Contraste |
|---|---|---|---|---|
| `--bpg-text-muted` (`ink-muted`) | anthracite 88 % + blanc | `#474747` | Texte secondaire sur fond clair | 9,3:1 sur blanc, 8,5:1 sur gris clair |
| `--bpg-primary-80` | bleu nuit 80 % + blanc | `#3C4C62` | Barres de niveau, états atténués | 8,7:1 sur blanc |
| `--bpg-line` (`line`) | bleu nuit 16 % + blanc | `#D8DBE0` | Filets, bordures, séparateurs | décor, jamais du texte |
| `--bpg-line-strong` (`line-strong`) | bleu nuit 34 % + blanc | `#ACB3BC` | Bordures de champs, filets marqués | décor, jamais du texte |
| `--bpg-on-primary-muted` (`on-navy-muted`) | blanc 80 % + bleu nuit | `#CED2D8` | Texte secondaire sur bleu nuit | 10,9:1 sur bleu nuit |

**Opacités admises** (classes Tailwind sur les couleurs de la charte) :
- blanc sur bleu nuit : `/5` à `/30` pour les filets et voiles, `/45` à `/85` pour du texte ou des icônes secondaires ;
- or : `/50` à `/85` pour des traits et décors, jamais pour du texte sur fond clair ;
- bleu nuit : `/25` à `/85` pour les survols (ex. `hover:text-navy/80`, `hover:bg-navy/85`) et les états atténués.

Le gris `#5C5C5C` relevé lors de l'audit (ancien texte secondaire) a été remplacé par `#474747` au lot 1 ;
la teinte `#13305A`, utilisée pour deux survols, a été remplacée par `navy/80` et `navy/85` au lot 7.
L'or sur blanc (contraste 2,4:1) n'est jamais utilisé pour du texte : seulement en trait ou en décor.

## Typographies

- **Playfair Display** : titres, accroches, citations, grands chiffres. Italique pour la mise en relief.
- **Montserrat** : texte courant, navigation, boutons, formulaires, légendes.
- Auto-hébergées via `next/font` (polices variables, sous-ensemble latin, `display: swap`).

## Logo

Fichiers vectoriels officiels fournis par le BPG, conservés intacts dans `docs/brand/svg-originaux/`
(7 variantes : noir sur blanc, blanc sur bleu nuit, blanc sur noir, noir sur or mat, et trois versions transparentes).

Le site utilise les versions transparentes, recadrées sur le tracé (seul le `viewBox` change) :

| Fichier | Fond | Usage |
|---|---|---|
| `public/brand/bpg-logo-noir.svg` | blanc, gris clair, or | Header |
| `public/brand/bpg-logo-blanc.svg` | bleu nuit | Menu mobile, footer, images de partage |

La variante bleu nuit transparente existe dans les originaux mais n'est pas utilisée : la planche autorise le noir
sur fond clair. La signature « L'innovation dans la continuité » fait partie du logo et n'est jamais retirée ;
elle devient très petite dans le header : le logo y est affiché à 44 px de haut sur téléphone et 56 px à partir
de 768 px (la hauteur maximale que permet l'en-tête de 72 px), sans déformation.

**Petites tailles.** Même à 56 px, la signature ne mesure que 6 px environ et reste difficile à lire. Il est interdit
de la retirer ou de recadrer le logo nous-mêmes : une **variante compacte officielle** (sigle et traits sans
signature) a été demandée au BPG pour les tailles inférieures à 64 px (voir `docs/ASSETS_REQUIRED.md`, ligne 20).
Tant qu'elle n'est pas fournie, le logo complet reste en place.

« Gestion 360 » est écrit à côté, plus petit, en Playfair, séparé par un filet : il ne concurrence pas le logo.
Aucun logo ESP, UCAD ou partenaire n'est utilisé ; la photo du bâtiment de l'ESP présente sur la planche n'est pas reprise.

## Éléments graphiques

- **Trait diagonal** (`Diag`, `.diag`) : surtitres, séparateurs, puces, états vides.
- **Courbe** (`Curve`) : redessinée en vecteur d'après la planche (deux lames qui montent et s'affinent).
  Sur bleu nuit, la lame bleu nuit devient un voile blanc à 8 % pour rester visible ; la lame or est inchangée.
  Grandes sections bleu nuit, footer, 404, images de partage.
- **Aplats** : sections bleu nuit et gris clair alternées.
- **Motif diagonal** (`.pattern-diag`) : hachures fines, en fond très discret, jamais sous du texte long.
- **Icônes** (planche « Iconographie ») : Lucide, trait fin, bleu nuit (or sur bleu nuit) — formation
  (toque), entrepreneuriat (histogramme montant), insertion professionnelle (groupe), partenariats (poignée de main),
  compétitions (trophée), bien-être (cœur et pouls), événements (calendrier).
