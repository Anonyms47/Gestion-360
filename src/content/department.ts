/**
 * Repères historiques du département Gestion.
 * Seules les étapes vérifiées sont affichées. La source primaire est la page
 * « Présentation » du département sur esp.sn (consultée le 17/12/2026).
 */
const espGestion = {
  label: "esp.sn — Présentation du département Gestion",
  url: "https://esp.sn/gestion/",
  checkedAt: "2026-12-17",
};

export const milestonesData = [
  {
    id: "ms-ensut",
    when: "Avant l'ISG",
    title: "La subdivision Tertiaire de l'ENSUT",
    text: "Le département commence comme subdivision Tertiaire de l'ex-ENSUT, l'École Nationale Supérieure Universitaire de Technologie.",
    verified: true,
    sources: [espGestion],
  },
  {
    id: "ms-isg",
    when: "Ensuite",
    title: "L'Institut Supérieur de Gestion",
    text: "Il devient ensuite l'Institut Supérieur de Gestion (ISG).",
    verified: true,
    sources: [espGestion],
  },
  {
    id: "ms-2005",
    when: "Août 2005",
    title: "Le département Gestion de l'ESP",
    text: "Depuis août 2005, il est le département Gestion de l'École Supérieure Polytechnique de Dakar, l'un des six départements de l'école.",
    verified: true,
    sources: [
      espGestion,
      {
        label: "ANAQ-Sup — Rapport d'évaluation externe du DESCAF",
        url: "https://anaqsup.sn/wp-content/uploads/2023/08/rapport_devaluation_externe_descaf_esp_ucad_0.pdf",
        checkedAt: "2026-12-17",
        note: "Mentionne les six départements de l'ESP.",
      },
    ],
  },
];
