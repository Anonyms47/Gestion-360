/** Choix du formulaire de contact (sans Zod, utilisable côté client). */
export const profiles = {
  etudiant: "Étudiant",
  alumni: "Alumni",
  "futur-etudiant": "Futur étudiant",
  partenaire: "Partenaire",
  visiteur: "Visiteur",
} as const;

export const subjects = {
  "gestion-360": "Question sur Gestion 360",
  "activites-bpg": "Activités du BPG",
  partenariat: "Proposition de partenariat",
  "contribution-alumni": "Contribution Alumni",
  suggestion: "Suggestion",
  assistance: "Assistance technique",
} as const;
