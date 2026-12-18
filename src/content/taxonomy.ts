import type { AmbitionId, DomainId, EventStatus, LevelId, ModalityId, RoadmapStatus, UniverseId, ArticleCategory } from "@/lib/content/schema";

export const domains: Record<DomainId, { label: string; short: string; text: string }> = {
  "comptabilite-audit": {
    label: "Comptabilité, contrôle et audit",
    short: "Comptabilité & audit",
    text: "Tenir, analyser et vérifier les comptes. La voie vers l'expertise comptable.",
  },
  "finance-banque": {
    label: "Finance, banque et assurance",
    short: "Finance & banque",
    text: "Comprendre l'argent des organisations : financement, risques, institutions financières.",
  },
  "ressources-humaines": {
    label: "Ressources humaines",
    short: "Ressources humaines",
    text: "Recruter, former, accompagner les équipes et faire vivre le droit du travail.",
  },
  "marketing-commerce": {
    label: "Marketing et commerce",
    short: "Marketing & commerce",
    text: "Connaître ses clients, vendre, faire grandir une offre sur son marché.",
  },
  management: {
    label: "Management des organisations",
    short: "Management",
    text: "Diriger, décider, entreprendre : une vision d'ensemble de l'entreprise.",
  },
  recherche: {
    label: "Recherche en sciences de gestion",
    short: "Recherche",
    text: "Étudier les organisations en profondeur, jusqu'à la thèse.",
  },
};

export const ambitions: Record<AmbitionId, { label: string }> = {
  comptabilite: { label: "Je veux évoluer dans la comptabilité" },
  audit: { label: "Je m'intéresse à l'audit et au contrôle" },
  finance: { label: "Je veux travailler dans la finance" },
  banque: { label: "Je me vois dans une banque ou une assurance" },
  equipes: { label: "Je veux gérer des équipes" },
  marches: { label: "Je veux comprendre les marchés et les clients" },
  entreprendre: { label: "Je veux entreprendre" },
  recherche: { label: "Je veux faire de la recherche" },
};

export const levels: Record<LevelId, string> = {
  "bac-2": "Bac+2",
  "bac-3": "Bac+3 · Licence",
  "bac-5": "Bac+5 · Master",
};

export const modalities: Record<ModalityId, string> = {
  jour: "Cours du jour",
  soir: "Cours du soir",
  continue: "Formation continue",
  "en-ligne": "Cours en ligne",
};

export const eventStatuses: Record<EventStatus, { label: string; tone: "neutral" | "positive" | "alert" | "muted" }> = {
  prevu: { label: "Prévu", tone: "neutral" },
  "date-confirmee": { label: "Date confirmée", tone: "positive" },
  "inscriptions-ouvertes": { label: "Inscriptions ouvertes", tone: "positive" },
  complet: { label: "Complet", tone: "muted" },
  termine: { label: "Terminé", tone: "muted" },
  reporte: { label: "Reporté", tone: "alert" },
  annule: { label: "Annulé", tone: "alert" },
};

export const roadmapStatuses: Record<RoadmapStatus, string> = {
  prevue: "Prévue",
  "en-preparation": "En préparation",
  confirmee: "Confirmée",
  realisee: "Réalisée",
  reportee: "Reportée",
};

export const universes: Record<UniverseId, string> = {
  formation: "Formation",
  entrepreneuriat: "Entrepreneuriat",
  insertion: "Insertion professionnelle",
  competitions: "Compétitions",
  "bien-etre": "Bien-être",
  evenements: "Événements",
};

export const articleCategories: Record<ArticleCategory, string> = {
  "a-la-une": "À la une",
  actualites: "Actualités",
  coulisses: "Dans les coulisses",
  talents: "Nos talents",
  "ils-entreprennent": "Ils entreprennent",
  "retour-sur": "Retour sur",
};

export const catalogueStandings: Record<
  import("@/lib/content/schema").CatalogueStanding,
  { label: string; short: string; tone: "neutral" | "muted" | "positive" | "alert"; text: string }
> = {
  "classes-actives": {
    label: "Classes en cours en 2026-2027",
    short: "Classes en cours",
    tone: "neutral",
    text: "Le BPG confirme des classes cette année. C'est notre seule confirmation d'ouverture.",
  },
  "fiche-officielle": {
    label: "Fiche sur esp.sn · ouverture à confirmer",
    short: "Fiche officielle",
    tone: "muted",
    text: "Une fiche figure aujourd'hui sur esp.sn. Une fiche n'est pas une preuve d'ouverture.",
  },
  historique: {
    label: "Documents anciens seulement · à confirmer",
    short: "Historique",
    tone: "muted",
    text: "Citée par le recensement ou d'anciens rapports, sans fiche actuelle trouvée.",
  },
  doublon: {
    label: "Doublon · fusionné",
    short: "Doublon",
    tone: "muted",
    text: "La même formation qu'une autre entrée, recensée deux fois.",
  },
};
