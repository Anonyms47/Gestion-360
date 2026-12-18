# Sources des contenus

Toutes vérifiées le **17 décembre 2026**. Chaque fiche formation affiche ses sources en bas de page.

| Source | URL | Utilisée pour |
|---|---|---|
| Liste des classes 2026-2027 (transmise par le BPG dans le cahier des charges) | — | Formations ayant des classes en cours (DUT, DESCAF, DSECG, GRH, BFA, LTCF) |
| ESP — page du département Gestion | https://esp.sn/departement/gestion/ | Historique (ENSUT → ISG → département en août 2005), liste des formations |
| ESP — fiches formations | https://esp.sn/formations/… | Master GRH, Master GDO, Licence et Master CCA, DECOGEF, DESCOGEF, DST CGO, DGC, DSGC, LTCF |
| Plateforme FAD de l'ESP | https://fad.esp.sn/course/index.php?categoryid=7 | Existence de catégories de cours par formation |
| Recensement indépendant `departement_gestion_esp.html` (fourni le 18/12/2026) | — | Les 35 entrées du grand livre (`src/content/catalogue.ts`), affichées comme « non vérifiées » |
| ANAQ-Sup — rapports d'évaluation (2018-2019) | anaqsup.sn (PDF cités dans chaque fiche) | DESCAF, DSECG, Licence GRH, Licence STCF, Master GRH : durées, crédits, contenus |

## Registre des formations (grand livre)

Source : le fichier `departement_gestion_esp.html`, un travail documentaire indépendant de Gestion 360.
Seul son tableau `formations` (35 entrées) a été repris. Son design, son CSS, son logo UCAD, sa photo,
ses chiffres de présentation (« 6 domaines »…) et son architecture monopage ne sont **pas** utilisés.

Rapprochement fait le **18 décembre 2026**, entrée par entrée, avec :

1. les classes 2026-2027 communiquées par le BPG (seule confirmation d'ouverture) ;
2. la liste des fiches du département sur https://esp.sn/departement/gestion/, relue le même jour
   (10 fiches : GDO, Licence CCA, Master CCA, DECOGEF, DESCOGEF, Master GRH, DST CGO, DSGC, DGC ×2).

| État | Entrées | Règle |
|---|---|---|
| Classes en cours | 1, 2, 3, 6, 11, 12, 14 | Rattachées aux fiches DUT (×2), DESCAF, DSECG, BFA, GRH, LTCF |
| Fiche officielle | 4, 5, 15, 18, 19, 26, 28, 29 | Fiche présente sur esp.sn ; ouverture à confirmer |
| Historique | 7–10, 13, 16, 17, 20, 22–25, 27, 30–35 | Aucune fiche actuelle trouvée ; textes affichés « selon le recensement » |
| Doublon | 21 | Même diplôme que l'entrée 3 |

Points d'attention :

- **DESCAF en double** (entrées 3 et 21) : même sigle, même niveau (Bac+5), même entrée (Bac+2), même
  mention « prise en charge par l'État » ; seul l'intitulé change. Fusionnés dans la fiche `descaf`.
- **Le recensement contredit les classes** : il marque DUT, DESCAF, DSECG, BFA, GRH et LTCF « à confirmer »,
  alors que le BPG compte des classes en 2026-2027. Les classes l'emportent.
- **Licence Marketing et Affaires internationales** (entrée 7) : présentée comme « fiche sur le site actuel »
  par le recensement, absente de la liste esp.sn relue. Classée historique ; l'écart est affiché.
- **Master CCA** : la version STG de l'ESP (27, historique) et celle préparée avec l'INTEC (28, fiche
  officielle) sont deux formations distinctes.
- **DGC** : esp.sn publie deux fiches (jour, en ligne) pour un seul diplôme.
- **Licence CCA – INTEC** : présente sur esp.sn, absente du recensement.
- Le recensement cite aussi, hors de son tableau, l'audit social et sociétal et deux formations du CUREM
  (rattaché à la Direction des études, pas au département). Non repris.
- Le recensement nomme les intitulés « Licence STG » / « Master STG » (Sciences et Techniques de Gestion) ;
  ces intitulés sont conservés tels quels dans le registre.

## Limites

- Le site esp.sn n'était pas accessible directement depuis l'environnement de développement ; il a été
  consulté via un outil de lecture web et des recherches. Une relecture humaine des fiches est nécessaire.
- Les rapports ANAQ-Sup datent de 2018-2019 : contenus et durées peuvent avoir évolué.
- Les textes du site sont des reformulations originales, jamais des copies des pages officielles.
- Les formations avec la mention « Ouverture à confirmer » ont une fiche officielle, mais rien ne
  confirme qu'elles ouvrent en 2026-2027.
