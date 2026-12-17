import "server-only";
import { z } from "zod";
import {
  albumSchema,
  articleSchema,
  eventSchema,
  mandateSchema,
  milestoneSchema,
  portraitSchema,
  programSchema,
  projectSchema,
  siteSettingsSchema,
  type Album,
  type Article,
  type GEvent,
  type Mandate,
  type Portrait,
  type Program,
  type Project,
} from "./schema";
import { programsData } from "@/content/programs";
import { siteSettingsData } from "@/content/site";
import { milestonesData } from "@/content/department";
import { mandatesData } from "@/content/bpg";
import { albumsData, articlesData, eventsData, portraitsData, projectsData } from "@/content/collections";
import {
  fixtureAlbums,
  fixtureArticles,
  fixtureEvents,
  fixturePortraits,
  fixtureProjects,
} from "../../../tests/fixtures/content";

/**
 * Dépôt de contenu unique du site public.
 *
 * Aujourd'hui, la source est locale (src/content), validée par Zod au démarrage :
 * un contenu mal formé fait échouer le build plutôt que de s'afficher cassé.
 * Demain, ces fonctions pourront lire Supabase sans que les pages changent :
 * elles sont déjà asynchrones et ne renvoient que des contenus publiés.
 *
 * CONTENT_SOURCE=fixtures charge des données d'exemple pour vérifier les gabarits.
 * Ce mode est refusé sur un déploiement de production.
 */

export function isPreviewContent() {
  return process.env.CONTENT_SOURCE === "fixtures";
}

if (isPreviewContent() && process.env.VERCEL_ENV === "production") {
  throw new Error("CONTENT_SOURCE=fixtures est interdit en production.");
}

function parseAll<T extends z.ZodType>(schema: T, data: readonly unknown[], label: string): z.infer<T>[] {
  const result = z.array(schema).safeParse(data);
  if (!result.success) {
    throw new Error(`Contenu invalide (${label}) :\n${z.prettifyError(result.error)}`);
  }
  const items = result.data as Array<z.infer<T> & { slug?: string }>;
  const slugs = new Set<string>();
  for (const item of items) {
    if (item.slug === undefined) continue;
    if (slugs.has(item.slug)) throw new Error(`Slug en double dans ${label} : ${item.slug}`);
    slugs.add(item.slug);
  }
  return items;
}

const preview = isPreviewContent();

const store = {
  site: siteSettingsSchema.parse(siteSettingsData),
  programs: parseAll(programSchema, programsData, "formations"),
  milestones: parseAll(milestoneSchema, milestonesData, "repères historiques"),
  mandates: parseAll(mandateSchema, mandatesData, "mandats"),
  articles: parseAll(articleSchema, preview ? fixtureArticles : articlesData, "articles"),
  events: parseAll(eventSchema, preview ? fixtureEvents : eventsData, "événements"),
  projects: parseAll(projectSchema, preview ? fixtureProjects : projectsData, "projets"),
  albums: parseAll(albumSchema, preview ? fixtureAlbums : albumsData, "albums"),
  portraits: parseAll(portraitSchema, preview ? fixturePortraits : portraitsData, "portraits"),
};

/* Règles de publication, appliquées ici et nulle part ailleurs. */
const isPublished = <T extends { status: string }>(item: T) => item.status === "published";
const hasConsent = <T extends { consent: boolean }>(item: T) => item.consent;

const byDateDesc = (a?: string, b?: string) => (b ?? "").localeCompare(a ?? "");

export async function getSiteSettings() {
  return store.site;
}

/* Formations */
export async function getPrograms(): Promise<Program[]> {
  return store.programs.filter(isPublished);
}
export async function getProgram(slug: string): Promise<Program | undefined> {
  return store.programs.find((p) => p.slug === slug && isPublished(p));
}
/** Pour la documentation interne et les tests : toutes les formations, brouillons compris. */
export async function getAllProgramsForAudit(): Promise<Program[]> {
  return store.programs;
}

/* Département */
export async function getMilestones() {
  return store.milestones.filter((m) => m.verified);
}

/* Articles */
export async function getArticles(): Promise<Article[]> {
  return store.articles.filter(isPublished).sort((a, b) => byDateDesc(a.publishedAt, b.publishedAt));
}
export async function getArticle(slug: string) {
  return (await getArticles()).find((a) => a.slug === slug);
}

/* Événements */
export async function getEvents(): Promise<GEvent[]> {
  return store.events.filter(isPublished).sort((a, b) => byDateDesc(a.date, b.date));
}
export async function getEvent(slug: string) {
  return (await getEvents()).find((e) => e.slug === slug);
}
const PAST: GEvent["eventStatus"][] = ["termine"];
export function isPastEvent(e: GEvent, today = new Date().toISOString().slice(0, 10)) {
  return PAST.includes(e.eventStatus) || (!!e.date && e.date < today);
}

/* Projets */
export async function getProjects(): Promise<Project[]> {
  return store.projects.filter(isPublished).filter(hasConsent);
}
export async function getProject(slug: string) {
  return (await getProjects()).find((p) => p.slug === slug);
}

/* Galerie */
export async function getAlbums(): Promise<Album[]> {
  return store.albums
    .filter(isPublished)
    .map((a) => ({ ...a, photos: a.photos.filter((p) => p.authorized) }))
    .filter((a) => a.cover.authorized && a.photos.length > 0)
    .sort((a, b) => byDateDesc(a.date, b.date));
}
export async function getAlbum(slug: string) {
  return (await getAlbums()).find((a) => a.slug === slug);
}

/* Portraits (étudiants et Alumni) — uniquement avec accord écrit */
export async function getPortraits(kind?: Portrait["kind"]): Promise<Portrait[]> {
  return store.portraits.filter(isPublished).filter(hasConsent).filter((p) => !kind || p.kind === kind);
}
export async function getPortrait(slug: string) {
  return (await getPortraits()).find((p) => p.slug === slug);
}

/* BPG */
export async function getMandates(): Promise<Mandate[]> {
  return store.mandates.filter(isPublished).sort((a, b) => b.startYear - a.startYear);
}
export async function getMandate(slug: string) {
  return (await getMandates()).find((m) => m.slug === slug);
}
export async function getCurrentMandate() {
  return (await getMandates()).find((m) => m.current);
}
