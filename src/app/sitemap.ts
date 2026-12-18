import type { MetadataRoute } from "next";
import {
  getAlbums,
  getArticles,
  getEvents,
  getMandates,
  getPortraits,
  getPrograms,
  getProjects,
} from "@/lib/content/repository";
import { absoluteUrl } from "@/lib/seo/metadata";

/** Uniquement les pages publiques indexables et les contenus publiés. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [programs, articles, events, projects, albums, portraits, mandates] = await Promise.all([
    getPrograms(),
    getArticles(),
    getEvents(),
    getProjects(),
    getAlbums(),
    getPortraits(),
    getMandates(),
  ]);

  const fixed = [
    "/",
    "/departement",
    "/formations",
    "/formations/registre",
    "/vie-etudiante",
    "/evenements",
    "/alumni",
    "/bpg",
    "/contact",
    "/mentions-legales",
    "/confidentialite",
    "/conditions",
  ];
  // Les listes vides sont en noindex : on ne les annonce pas.
  if (articles.length > 0) fixed.push("/actualites");
  if (projects.length > 0) fixed.push("/projets");
  if (albums.length > 0) fixed.push("/galerie");

  const entry = (path: string, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    ...(lastModified ? { lastModified } : {}),
  });

  return [
    ...fixed.map((p) => entry(p)),
    ...programs.map((p) => entry(`/formations/${p.slug}`, p.updatedAt)),
    ...articles.map((a) => entry(`/actualites/${a.slug}`, a.updatedAt)),
    ...events.map((e) => entry(`/evenements/${e.slug}`, e.updatedAt)),
    ...projects.map((p) => entry(`/projets/${p.slug}`, p.updatedAt)),
    ...albums.map((a) => entry(`/galerie/${a.slug}`, a.updatedAt)),
    ...portraits.map((p) => entry(`/alumni/portraits/${p.slug}`, p.updatedAt)),
    ...mandates.map((m) => entry(`/bpg/mandats/${m.slug}`, m.updatedAt)),
  ];
}
