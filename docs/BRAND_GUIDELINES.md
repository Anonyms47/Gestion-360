# Charte appliquée

> La planche d'identité officielle du BPG et le fichier du logo n'étaient **pas disponibles** dans
> l'environnement de développement. Les règles ci-dessous reprennent les spécifications écrites reçues.
> Elles devront être confrontées à la planche dès qu'elle sera fournie.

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

Aucun logo n'est affiché tant que le fichier officiel du BPG n'est pas fourni : le header montre le nom
« Gestion 360 » en Playfair et la mention « Une initiative du BPG ». **Le logo n'a pas été recréé.**
Pour l'activer : déposer les variantes dans `public/brand/` et renseigner `src/lib/brand.ts`
(variante blanche pour fonds bleu nuit, noire pour fonds clairs).

Aucun logo ESP, UCAD ou partenaire n'est utilisé.

## Éléments graphiques

- **Trait diagonal** (`Diag`, `.diag`) : surtitres, séparateurs, puces, états vides.
- **Courbe bleu nuit et or** (`Curve`) : grandes sections bleu nuit, footer, 404.
- **Aplats** : sections bleu nuit et gris clair alternées.
- **Motif diagonal** (`.pattern-diag`) : en fond très discret, jamais sous du texte long.
- **Icônes** : Lucide, trait fin, bleu nuit (or sur fond bleu nuit), une icône par univers
  (formation, entrepreneuriat, insertion, compétitions, bien-être, événements).
