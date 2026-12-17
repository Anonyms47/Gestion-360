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
L'or sur blanc (contraste 2,4:1) n'est jamais utilisé pour du texte : seulement en trait ou en décor.

## Typographies

- **Playfair Display** : titres, accroches, citations, grands chiffres. Italique pour la mise en relief.
- **Montserrat** : texte courant, navigation, boutons, formulaires, légendes.
- Auto-hébergées via `next/font` (polices variables, sous-ensemble latin, `display: swap`).

## Logo

Le logo principal (sigle BPG, trait diagonal au-dessus et au-dessous, signature « L'innovation dans la continuité »)
est affiché **tel quel**, sans recréation ni déformation : `public/brand/bpg-logo-blanc.png` (fonds bleu nuit) et
`bpg-logo-noir.png` (fonds blanc ou or), utilisés par `BrandLogo` (header, menu mobile, footer) et les images de partage.

**Fichiers provisoires** : ils ont été isolés de la planche (zone du logo principal, fond rendu transparent,
agrandissement ×3). Le tracé est fidèle mais la définition est limitée ; la signature devient illisible sous
environ 60 px de haut, comme sur les applications de la planche. À remplacer par le **SVG original** (mêmes noms
de fichiers, puis dimensions dans `src/lib/brand.ts`).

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
