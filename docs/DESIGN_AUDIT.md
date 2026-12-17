# Audit design et anti-générique

Noté sans complaisance, sur ce qui a pu être vérifié. Limite majeure : **ni la planche de charte ni le logo
n'ont été fournis**, et **aucune photographie authentique** n'existe encore.

| Critère | Points | Note | Justification |
|---|---:|---:|---|
| Fidélité à la charte BPG | 15 | 11 | Palette, typographies, trait diagonal et courbe appliqués partout, centralisés en tokens. Mais le logo est absent et la conformité n'a pas pu être confrontée à la planche. |
| Originalité des compositions | 15 | 13 | Chaque page a sa structure (index typographique des domaines, frise, rapport d'activité, couverture magazine, trois portes). Restent quelques sections texte + colonne assez classiques (Alumni, légales). |
| Authenticité des contenus | 15 | 15 | Aucune personne, chiffre, date, témoignage ou partenaire inventé ; sources affichées ; prévisionnel signalé. |
| Qualité typographique | 10 | 9 | Hiérarchie Playfair / Montserrat nette, italique utilisé pour le relief, mesure de lecture tenue, espaces insécables. |
| Traitement photographique | 10 | — | **Non évaluable** : aucune photo. Les compositions typographiques remplacent volontairement la photo. |
| Expérience mobile | 10 | 9 | Menu dédié plein écran, zones tactiles ≥ 44 px, aucune largeur ne déborde. Non testé sur appareils réels. |
| Simplicité d'utilisation | 10 | 9 | 7 entrées de navigation, filtres simples, recherche directe. |
| Cohérence graphique | 5 | 5 | Mêmes composants, mêmes tokens, compositions variées. |
| Qualité des interactions | 5 | 4 | Transitions courtes, focus soignés, modales natives. Pas d'animation éditoriale (choix assumé). |
| Attention aux détails | 5 | 4 | États vides, 404, statuts accessibles. Quelques ajustements restent possibles (voir P2). |
| **Total évaluable** | **90** | **79 / 90 ≈ 88 %** | Objectif 90 % non atteint, principalement à cause de la charte non vérifiable et du logo absent. |

## Questions de contrôle

- *Pourrait-elle appartenir à n'importe quelle université ?* Moins que la plupart : le vocabulaire (gestionnaires,
  DSECG, Ndogou, serment du gestionnaire), la feuille de route du BPG et la mention honnête du prévisionnel l'ancrent.
  Sans photos, l'accueil reste toutefois plus abstrait qu'il ne devrait.
- *Éléments sans fonction ?* La courbe et le motif restent décoratifs, utilisés avec parcimonie.
- *Élégante sans animation ?* Oui : rien n'attend une animation pour s'afficher.

## Points génériques identifiés et traités

- Grilles de 3 cartes identiques → listes éditoriales numérotées, index des domaines, colonnes asymétriques.
- Boutons pilules → rectangles à angles de 2 px.
- Titres centrés → alignement à gauche systématique.
- Statistiques → aucune ; seuls des comptages réels (nombre de formations, d'activités par statut).

## Restant (P2)

- Remplacer les compositions typographiques par de vraies photos dès qu'elles existent (accueil, département).
- Page Alumni : la section « contribuer » pourrait gagner une composition plus singulière une fois des portraits publiés.
