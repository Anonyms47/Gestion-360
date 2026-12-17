type SocialLink = { network: string; url: string; verified: boolean };

export const siteSettingsData = {
  name: "Gestion 360",
  tagline: "Une formation. Une communauté. Toute une vie.",
  publisher: "BPG — Bureau des Gestionnaires",
  publisherShort: "BPG",
  mandateTheme: "L'innovation dans la continuité.",
  description:
    "Gestion 360 est le portail de la communauté des gestionnaires de l'ESP de Dakar : formations, vie étudiante, Alumni et actions du BPG.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Aucune adresse ni réseau social n'est publié tant qu'il n'a pas été confirmé par le BPG.
  contactEmail: undefined as string | undefined,
  socialLinks: [] as SocialLink[],
};
