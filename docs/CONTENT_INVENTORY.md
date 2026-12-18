# Inventaire des contenus

## Formations (`src/content/programs.ts`)

« classes-actives » : des classes existent en 2026-2027 selon le BPG. « fiche-officielle » : fiche esp.sn, ouverture à confirmer.

| Sigle | Slug | Statut | Offre | Sources | À vérifier |
|---|---|---|---|---|---|
| DUT | `dut-gestion` | published | classes-actives | Classes BPG ; ANAQ-Sup GRH 2019 ; FAD | Fiche officielle détaillée ; débouchés et poursuites |
| DESCAF | `descaf` | published | classes-actives | Classes BPG ; ANAQ-Sup DESCAF 2018 ; FAD | Admission actuelle ; maquette 2026-2027 |
| DSECG | `dsecg` | published | classes-actives | Classes BPG ; ANAQ-Sup DSECG ; ANAQ-Sup GRH 2019 | Fiche esp.sn dédiée |
| GRH | `licence-grh` | published | classes-actives | Classes BPG ; ANAQ-Sup GRH 2019 ; FAD | Débouchés détaillés ; admission ; fiche esp.sn |
| BFA | `licence-bfa` | published | classes-actives | Classes BPG ; ANAQ-Sup GRH 2019 ; FAD | Programme ; durée ; admission ; débouchés |
| LTCF | `ltcf` | published | classes-actives | Classes BPG ; ANAQ-Sup STCF 2019 ; fiche esp.sn | Admission 2026-2027 |
| Master GRH | `master-grh` | published | fiche-officielle | fiche esp.sn ; ANAQ-Sup 2019 | Ouverture ; poursuites d'études |
| GDO | `master-gdo` | published | fiche-officielle | fiche esp.sn | Ouverture ; débouchés |
| Licence CCA | `licence-cca` | published | fiche-officielle | fiche esp.sn | Ouverture ; programme ; débouchés |
| Master CCA | `master-cca` | published | fiche-officielle | fiche esp.sn | Ouverture ; frais |
| DECOGEF | `decogef` | published | fiche-officielle | fiche esp.sn | Ouverture |
| DESCOGEF | `descogef` | published | fiche-officielle | fiche esp.sn | Ouverture ; calendrier |
| DST CGO | `dst-cgo` | published | fiche-officielle | fiche esp.sn ; FAD | Ouverture |
| DGC | `dgc` | published | fiche-officielle | fiches esp.sn | Ouverture par modalité |
| DSGC | `dsgc` | published | fiche-officielle | fiche esp.sn | Durée (« 5 ans » depuis le bac ?) ; ouverture |
| Marketing | `licence-marketing` | **draft** | — | FAD ; ANAQ-Sup | Intitulé, existence, tout le contenu |
| MGIF | `master-gestion-institutions-financieres` | **draft** | — | FAD ; ANAQ-Sup | Tout |

Les brouillons ne sont ni affichés, ni indexés, ni cherchables (testé).

## Grand livre (`src/content/catalogue.ts`)

35 entrées du recensement indépendant, numérotées 1 à 35, chacune avec : intitulé d'origine, ce que dit le
recensement (`recorded`, jamais tenu pour vérifié), l'état établi (`standing`), la fiche rattachée et une
note de rapprochement. Règles vérifiées au chargement (`checkCatalogue` dans `repository.ts`) et par
`tests/unit/catalogue.test.ts` : numéros uniques, fiches rattachées publiées et de même état, entrées
historiques sans fiche, doublons pointant vers une référence. Détail : `docs/CONTENT_SOURCES.md`.

Pour confirmer une formation historique : créer sa fiche dans `programs.ts`, puis passer l'entrée en
`fiche-officielle` ou `classes-actives` avec `programSlug`.

## Autres contenus

| Contenu | Fichier | État |
|---|---|---|
| Repères historiques (3) | `department.ts` | Vérifiés (esp.sn, ANAQ-Sup) |
| Mandat 2026-2027, thème | `bpg.ts` | Publié |
| Programme annuel 2027 (20 activités, janvier-juin) | `bpg.ts` | Toutes « prévues », au mois près, sans date |
| Membres du bureau, commissions, réalisations | `bpg.ts` | **Vides** : à fournir |
| Articles, événements, projets, albums, portraits | `collections.ts` | **Vides** : aucun contenu réel fourni |
| E-mail du BPG, réseaux sociaux | `site.ts` | **Non renseignés** : à confirmer |
| Pages légales | `app/(public)/{mentions-legales,confidentialite,conditions}` | Projets à valider ; éléments entre crochets |

Les données fictives de `tests/fixtures/content.ts` (préfixées « [Exemple] ») ne servent qu'aux tests et
à la prévisualisation `CONTENT_SOURCE=fixtures`.
