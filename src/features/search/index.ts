import "server-only";
import {
  getAlbums,
  getArticles,
  getEvents,
  getPortraits,
  getPrograms,
  getProjects,
} from "@/lib/content/repository";
import { domains } from "@/content/taxonomy";
import type { SearchDoc } from "./engine";

/** Pages éditoriales fixes, indexées avec quelques mots-clés utiles. */
const pages: SearchDoc[] = [
  { kind: "page", href: "/departement", title: "Le département Gestion", summary: "Notre histoire : de l'ENSUT au département Gestion de l'ESP en 2005.", body: "histoire ensut isg institut superieur de gestion esp dakar adn" },
  { kind: "page", href: "/formations", title: "Toutes les formations", summary: "Explorer les cursus par formation ou par ambition, et comparer deux formations.", body: "cursus diplome licence master dut orientation comparateur" },
  { kind: "page", href: "/vie-etudiante", title: "Vie étudiante", summary: "Actualités, événements, projets et albums de la communauté.", body: "magazine agenda campus" },
  { kind: "page", href: "/alumni", title: "Alumni", summary: "Les anciens du département : portraits, transmission, contribution.", body: "anciens etudiants reseau mentorat promotion" },
  { kind: "page", href: "/bpg", title: "Le BPG", summary: "Le Bureau des Gestionnaires, son mandat 2026-2027 et sa feuille de route.", body: "bureau des gestionnaires mandat programme annuel 2027 feuille de route commissions innovation continuite" },
  { kind: "page", href: "/bpg#feuille-de-route", title: "Programme annuel 2027", summary: "Les activités prévues de janvier à juin 2027, mois par mois.", body: "ateliers cv excel semaine des gestionnaires concours eloquence foire tournoi football serment picnic ndogou saint valentin" },
  { kind: "page", href: "/evenements", title: "Événements", summary: "À venir et passés.", body: "agenda conference atelier" },
  { kind: "page", href: "/contact", title: "Contact", summary: "Écrire au BPG.", body: "ecrire message partenariat question" },
  { kind: "page", href: "/connexion", title: "Se connecter", summary: "Espaces Étudiant, Alumni et BPG (en préparation).", body: "connexion compte espace etudiant alumni bpg" },
];

export async function buildSearchIndex(): Promise<SearchDoc[]> {
  const [programs, articles, events, projects, portraits, albums] = await Promise.all([
    getPrograms(),
    getArticles(),
    getEvents(),
    getProjects(),
    getPortraits(),
    getAlbums(),
  ]);
  return [
    ...programs.map<SearchDoc>((p) => ({
      kind: "formation",
      href: `/formations/${p.slug}`,
      title: p.name,
      code: p.acronym,
      summary: p.summary,
      body: [
        p.levelLabel,
        ...p.domains.map((d) => domains[d].label),
        ...p.options,
        ...p.subjects,
        ...p.careers,
        ...p.skills,
      ].join(" "),
    })),
    ...articles.map<SearchDoc>((a) => ({ kind: "article", href: `/actualites/${a.slug}`, title: a.title, summary: a.excerpt })),
    ...events.map<SearchDoc>((e) => ({
      kind: "evenement",
      href: `/evenements/${e.slug}`,
      title: e.title,
      summary: e.summary,
      body: [e.place, e.period, ...e.description].filter(Boolean).join(" "),
    })),
    ...projects.map<SearchDoc>((p) => ({ kind: "projet", href: `/projets/${p.slug}`, title: p.name, summary: p.tagline, body: p.sector })),
    ...portraits.map<SearchDoc>((p) => ({
      kind: "portrait",
      href: `/alumni/portraits/${p.slug}`,
      title: p.name,
      summary: p.quote,
      body: [p.programLabel, p.promotion, p.role].filter(Boolean).join(" "),
    })),
    ...albums.map<SearchDoc>((a) => ({ kind: "album", href: `/galerie/${a.slug}`, title: a.title, summary: a.intro })),
    ...pages,
  ];
}
