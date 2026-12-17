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

Fichiers vectoriels officiels fournis par le BPG, conservés intacts dans `docs/brand/svg-originaux/`
(7 variantes : noir sur blanc, blanc sur bleu nuit, blanc sur noir, noir sur or mat, et trois versions transparentes).

Le site utilise les versions transparentes, recadrées sur le tracé (seul le `viewBox` change) :

| Fichier | Fond | Usage |
|---|---|---|
| `public/brand/bpg-logo-noir.svg` | blanc, gris clair, or | Header |
| `public/brand/bpg-logo-blanc.svg` | bleu nuit | Menu mobile, footer, images de partage |

La variante bleu nuit transparente existe dans les originaux mais n'est pas utilisée : la planche autorise le noir
sur fond clair. La signature « L'innovation dans la continuité » fait partie du logo et n'est jamais retirée ;
elle devient très petite dans le header (logo de 44 à 48 px de haut), comme sur les applications de la planche.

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
