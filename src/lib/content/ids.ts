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

/** Années après le bac, pour ordonner les niveaux. */
export const levelRank: Record<(typeof levelIds)[number], number> = { "bac-2": 2, "bac-3": 3, "bac-5": 5 };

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

/**
 * État d'une entrée du registre documentaire des formations :
 * - classes-actives : des classes existent en 2026-2027 (information du BPG) ;
 * - fiche-officielle : une fiche figure aujourd'hui sur esp.sn, ouverture à confirmer ;
 * - historique : citée par d'anciens documents seulement, ouverture à confirmer ;
 * - doublon : même formation qu'une autre entrée, fusionnée.
 */
export const catalogueStandingIds = ["classes-actives", "fiche-officielle", "historique", "doublon"] as const;
