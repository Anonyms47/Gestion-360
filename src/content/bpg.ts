/**
 * Mandats du BPG. Le programme 2027 est celui communiqué par le BPG :
 * il reste prévisionnel tant que les dates ne sont pas confirmées.
 * Aucun membre ni commission n'est publié sans données et accord explicites.
 */
const bpgSource = {
  label: "Document de cadrage Gestion 360 transmis par le BPG",
  checkedAt: "2026-12-17",
  note: "Programme annuel prévisionnel 2027, thème du mandat 2026-2027.",
};

const a = (id: string, month: string, title: string, universe: string, note?: string) => ({
  id,
  month,
  title,
  universe,
  status: "prevue",
  ...(note ? { note } : {}),
});

export const mandatesData = [
  {
    id: "mandat-2026-2027",
    slug: "2026-2027",
    status: "published",
    createdAt: "2026-12-17",
    updatedAt: "2026-12-17",
    label: "Mandat 2026-2027",
    startYear: 2026,
    endYear: 2027,
    theme: "L'innovation dans la continuité.",
    current: true,
    intro:
      "Le mandat 2026-2027 lance Gestion 360. L'idée est simple : garder ce que les bureaux précédents ont construit, et l'outiller pour que la génération suivante n'ait pas à repartir de zéro.",
    members: [],
    commissions: [],
    roadmapLabel: "Programme annuel 2027",
    roadmapNote:
      "Programme prévisionnel : les dates précises seront publiées au fur et à mesure de leur confirmation.",
    roadmap: [
      a("act-2027-01-presentation", "2027-01", "Présentation du BPG et vente de goodies", "evenements"),
      a("act-2027-01-cv", "2027-01", "Ateliers CV", "insertion"),
      a("act-2027-01-photos", "2027-01", "Photos professionnelles", "insertion"),
      a("act-2027-01-jeux", "2027-01", "Soirée jeux", "bien-etre"),
      a("act-2027-02-entrepreneuriat", "2027-02", "Lancement du projet entrepreneuriat", "entrepreneuriat"),
      a("act-2027-02-creation", "2027-02", "Atelier de création d'entreprise", "entrepreneuriat"),
      a("act-2027-02-saint-valentin", "2027-02", "Saint-Valentin du gestionnaire", "evenements"),
      a("act-2027-02-excel", "2027-02", "Formation Excel avancé", "formation"),
      a("act-2027-03-accompagnement", "2027-03", "Accompagnement des projets entrepreneuriaux", "entrepreneuriat"),
      a("act-2027-03-ndogou", "2027-03", "Ndogou gestionnaire", "evenements", "Selon le calendrier du Ramadan."),
      a("act-2027-03-panels", "2027-03", "Panels avec des entrepreneurs", "entrepreneuriat"),
      a("act-2027-03-visite", "2027-03", "Visite d'entreprise", "insertion"),
      a("act-2027-04-semaine", "2027-04", "Semaine des gestionnaires", "evenements"),
      a("act-2027-04-eloquence", "2027-04", "Concours d'éloquence", "competitions"),
      a("act-2027-04-conferences", "2027-04", "Conférences professionnelles", "insertion"),
      a("act-2027-05-foire", "2027-05", "Foire des gestionnaires et entrepreneurs", "entrepreneuriat"),
      a("act-2027-05-foot", "2027-05", "Tournoi de football", "competitions"),
      a("act-2027-05-picnic", "2027-05", "Picnic Day", "bien-etre"),
      a("act-2027-06-inter", "2027-06", "Tournoi inter-départements", "competitions"),
      a("act-2027-06-serment", "2027-06", "Serment du gestionnaire", "evenements"),
    ],
    achievements: [],
    sources: [bpgSource],
  },
];
