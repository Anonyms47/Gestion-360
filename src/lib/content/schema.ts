import { z } from "zod";
import { domainIds, ambitionIds, levelIds, modalityIds, articleCategoryIds, eventStatusIds, roadmapStatusIds, universeIds, catalogueStandingIds } from "./ids";

export { domainIds, ambitionIds, levelIds, modalityIds, articleCategoryIds, eventStatusIds, roadmapStatusIds, universeIds, catalogueStandingIds };

/**
 * Schémas des contenus publics de Gestion 360.
 * Ils décrivent la forme attendue des données, qu'elles viennent des fichiers
 * locaux (src/content) ou, plus tard, de Supabase. Chaque contenu porte :
 * un identifiant stable, un slug unique, un statut de publication et ses sources.
 */

export const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug invalide (minuscules, chiffres, tirets)");

export const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date AAAA-MM-JJ attendue");

export const publicationStatus = z.enum(["published", "draft"]);
export type PublicationStatus = z.infer<typeof publicationStatus>;

export const sourceSchema = z.object({
  label: z.string().min(1),
  url: z.url().optional(),
  checkedAt: isoDate,
  note: z.string().optional(),
});
export type Source = z.infer<typeof sourceSchema>;

export const mediaSchema = z.object({
  src: z.string().min(1),
  alt: z.string(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  caption: z.string().optional(),
  credit: z.string().optional(),
  /** Autorisation de diffusion obtenue (droit à l'image, auteur). */
  authorized: z.boolean(),
});
export type Media = z.infer<typeof mediaSchema>;

const baseContent = {
  id: z.string().min(1),
  slug: slugSchema,
  status: publicationStatus,
  createdAt: isoDate,
  updatedAt: isoDate,
};

/* ---------------------------------------------------------------- Formations */

export const domainId = z.enum(domainIds);
export type DomainId = z.infer<typeof domainId>;

export const ambitionId = z.enum(ambitionIds);
export type AmbitionId = z.infer<typeof ambitionId>;

export const levelId = z.enum(levelIds);
export type LevelId = z.infer<typeof levelId>;

export const modalityId = z.enum(modalityIds);
export type ModalityId = z.infer<typeof modalityId>;

/**
 * offer :
 * - "classes-actives" : des classes existent en 2026-2027 (information du BPG) ;
 * - "fiche-officielle" : une fiche existe sur esp.sn, ouverture 2026-2027 à confirmer.
 */
export const offerStatus = z.enum(["classes-actives", "fiche-officielle"]);
export type OfferStatus = z.infer<typeof offerStatus>;

export const programSchema = z.object({
  ...baseContent,
  acronym: z.string().min(1),
  name: z.string().min(1),
  /** Présentation originale, rédigée à partir des sources. */
  summary: z.string().min(1),
  /** Résumé court pour les listes : une ou deux phrases complètes, 160 caractères au plus. */
  excerpt: z.string().max(160).optional(),
  level: levelId.optional(),
  levelLabel: z.string().optional(),
  duration: z.string().optional(),
  durationYears: z.number().positive().optional(),
  entry: z.string().optional(),
  modalities: z.array(modalityId).default([]),
  deliveredBy: z.string().optional(),
  options: z.array(z.string()).default([]),
  classes: z.array(z.string()).default([]),
  learn: z.array(z.string()).default([]),
  skills: z.array(z.string()).default([]),
  subjects: z.array(z.string()).default([]),
  careers: z.array(z.string()).default([]),
  furtherStudies: z.array(z.string()).default([]),
  admission: z.array(z.string()).default([]),
  domains: z.array(domainId).min(1),
  ambitions: z.array(ambitionId).default([]),
  related: z.array(slugSchema).default([]),
  /**
   * Formations du département vers lesquelles celle-ci mène, quand une source le dit
   * (poursuites d'études documentées). Sert à l'escalier des niveaux.
   */
  leadsTo: z.array(slugSchema).default([]),
  offer: offerStatus,
  officialUrl: z.url().optional(),
  sources: z.array(sourceSchema).min(1),
  /** Informations encore manquantes ou à confirmer (affichées en interne). */
  missing: z.array(z.string()).default([]),
});
export type Program = z.infer<typeof programSchema>;

/* ------------------------------------------------ Registre des formations */

export const catalogueStanding = z.enum(catalogueStandingIds);
export type CatalogueStanding = z.infer<typeof catalogueStanding>;

/**
 * Une entrée d'un recensement documentaire extérieur, rapprochée des sources
 * vérifiées. `recorded` garde ce que dit le document d'origine, sans le tenir
 * pour vrai ; `standing` et `note` disent ce que Gestion 360 a pu établir.
 */
export const catalogueEntrySchema = z.object({
  id: z.string().regex(/^rec-\d{2}$/),
  number: z.number().int().positive(),
  title: z.string().min(1),
  kind: z.enum(["diplome", "certificat"]),
  domain: domainId,
  standing: catalogueStanding,
  programSlug: slugSchema.optional(),
  duplicateOf: z.string().optional(),
  note: z.string().min(1),
  recorded: z.object({
    level: z.string().min(1),
    entry: z.string().min(1),
    domain: z.string().min(1),
    listedAsCurrent: z.boolean(),
    terms: z.string().min(1),
    description: z.string().min(1),
    skills: z.string().optional(),
    careers: z.string().optional(),
    next: z.string().optional(),
  }),
});
export type CatalogueEntry = z.infer<typeof catalogueEntrySchema>;

/* ------------------------------------------------------- Articles & actualités */

export const articleCategory = z.enum(articleCategoryIds);
export type ArticleCategory = z.infer<typeof articleCategory>;

export const articleBlock = z.discriminatedUnion("type", [
  z.object({ type: z.literal("paragraph"), text: z.string() }),
  z.object({ type: z.literal("heading"), text: z.string() }),
  z.object({ type: z.literal("quote"), text: z.string(), author: z.string().optional() }),
  z.object({ type: z.literal("list"), items: z.array(z.string()) }),
  z.object({ type: z.literal("image"), media: mediaSchema }),
]);
export type ArticleBlock = z.infer<typeof articleBlock>;

export const articleSchema = z.object({
  ...baseContent,
  title: z.string().min(1),
  excerpt: z.string().min(1),
  category: articleCategory,
  author: z.string().min(1),
  publishedAt: isoDate,
  cover: mediaSchema.optional(),
  body: z.array(articleBlock).min(1),
});
export type Article = z.infer<typeof articleSchema>;

/* ---------------------------------------------------------------- Événements */

export const eventStatus = z.enum(eventStatusIds);
export type EventStatus = z.infer<typeof eventStatus>;

export const eventSchema = z.object({
  ...baseContent,
  title: z.string().min(1),
  summary: z.string().min(1),
  eventStatus,
  /** Date précise, seulement si elle est confirmée. */
  date: isoDate.optional(),
  /** Période indicative quand la date n'est pas fixée (ex. « avril 2027 »). */
  period: z.string().optional(),
  time: z.string().optional(),
  place: z.string().optional(),
  organizer: z.string().min(1),
  description: z.array(z.string()).default([]),
  programme: z.array(z.object({ time: z.string().optional(), label: z.string() })).default([]),
  participation: z.string().optional(),
  registrationUrl: z.url().optional(),
  cover: mediaSchema.optional(),
});
export type GEvent = z.infer<typeof eventSchema>;

/* ------------------------------------------------------------------- Projets */

export const projectSchema = z.object({
  ...baseContent,
  name: z.string().min(1),
  tagline: z.string().min(1),
  sector: z.string().min(1),
  stage: z.string().min(1),
  problem: z.string().optional(),
  solution: z.string().optional(),
  team: z.array(z.object({ name: z.string(), role: z.string().optional() })).default([]),
  achievements: z.array(z.string()).default([]),
  links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
  cover: mediaSchema.optional(),
  gallery: z.array(mediaSchema).default([]),
  /** Autorisation de publication donnée par l'équipe. */
  consent: z.boolean(),
});
export type Project = z.infer<typeof projectSchema>;

/* ------------------------------------------------------------------- Galerie */

export const albumSchema = z.object({
  ...baseContent,
  title: z.string().min(1),
  date: isoDate,
  intro: z.string().min(1),
  eventSlug: slugSchema.optional(),
  cover: mediaSchema,
  photos: z.array(mediaSchema).min(1),
});
export type Album = z.infer<typeof albumSchema>;

/* -------------------------------------------------------------------- Alumni */

export const portraitSchema = z.object({
  ...baseContent,
  name: z.string().min(1),
  kind: z.enum(["etudiant", "alumni"]),
  programSlug: slugSchema.optional(),
  programLabel: z.string().optional(),
  promotion: z.string().optional(),
  role: z.string().optional(),
  quote: z.string().min(1),
  story: z.array(z.string()).min(1),
  photo: mediaSchema.optional(),
  /** Accord écrit de la personne pour une publication publique. */
  consent: z.boolean(),
});
export type Portrait = z.infer<typeof portraitSchema>;

/* ------------------------------------------------------------------------ BPG */

export const roadmapStatus = z.enum(roadmapStatusIds);
export type RoadmapStatus = z.infer<typeof roadmapStatus>;

export const universeId = z.enum(universeIds);
export type UniverseId = z.infer<typeof universeId>;

export const activitySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  /** Mois indicatif, au format AAAA-MM. Jamais une date inventée. */
  month: z.string().regex(/^\d{4}-\d{2}$/),
  status: roadmapStatus,
  universe: universeId,
  note: z.string().optional(),
});
export type Activity = z.infer<typeof activitySchema>;

export const memberSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  role: z.string().min(1),
  photo: mediaSchema.optional(),
  consent: z.boolean(),
});
export type Member = z.infer<typeof memberSchema>;

export const commissionSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  mission: z.string().min(1),
});
export type Commission = z.infer<typeof commissionSchema>;

export const mandateSchema = z.object({
  ...baseContent,
  label: z.string().min(1),
  startYear: z.number().int(),
  endYear: z.number().int(),
  theme: z.string().min(1),
  current: z.boolean(),
  intro: z.string().min(1),
  members: z.array(memberSchema).default([]),
  commissions: z.array(commissionSchema).default([]),
  roadmap: z.array(activitySchema).default([]),
  roadmapLabel: z.string().optional(),
  roadmapNote: z.string().optional(),
  achievements: z.array(z.string()).default([]),
  sources: z.array(sourceSchema).min(1),
});
export type Mandate = z.infer<typeof mandateSchema>;

/* ------------------------------------------------------------- Département */

export const milestoneSchema = z.object({
  id: z.string(),
  when: z.string().min(1),
  title: z.string().min(1),
  text: z.string().min(1),
  verified: z.boolean(),
  sources: z.array(sourceSchema).min(1),
});
export type Milestone = z.infer<typeof milestoneSchema>;

/* -------------------------------------------------------------- Paramètres */

export const socialLinkSchema = z.object({
  network: z.string(),
  url: z.url(),
  verified: z.boolean(),
});

export const siteSettingsSchema = z.object({
  name: z.string(),
  tagline: z.string(),
  publisher: z.string(),
  publisherShort: z.string(),
  mandateTheme: z.string(),
  description: z.string(),
  siteUrl: z.url(),
  contactEmail: z.email().optional(),
  socialLinks: z.array(socialLinkSchema).default([]),
});
export type SiteSettings = z.infer<typeof siteSettingsSchema>;
