/**
 * Listes de valeurs du contenu, sans dépendance à Zod :
 * importables par les composants client sans alourdir le bundle.
 */

export const domainIds = [
  "comptabilite-audit",
  "finance-banque",
  "ressources-humaines",
  "marketing-commerce",
  "management",
  "recherche",
] as const;

export const ambitionIds = [
  "comptabilite",
  "audit",
  "finance",
  "banque",
  "equipes",
  "marches",
  "entreprendre",
  "recherche",
] as const;

export const levelIds = ["bac-2", "bac-3", "bac-5"] as const;

export const modalityIds = ["jour", "soir", "continue", "en-ligne"] as const;

export const articleCategoryIds = [
  "a-la-une",
  "actualites",
  "coulisses",
  "talents",
  "ils-entreprennent",
  "retour-sur",
] as const;

export const eventStatusIds = [
  "prevu",
  "date-confirmee",
  "inscriptions-ouvertes",
  "complet",
  "termine",
  "reporte",
  "annule",
] as const;

export const roadmapStatusIds = ["prevue", "en-preparation", "confirmee", "realisee", "reportee"] as const;

export const universeIds = [
  "formation",
  "entrepreneuriat",
  "insertion",
  "competitions",
  "bien-etre",
  "evenements",
] as const;
