import { normalize, terms } from "./normalize";

export type SearchKind = "formation" | "registre" | "page" | "article" | "evenement" | "projet" | "portrait" | "album";

export type SearchDoc = {
  kind: SearchKind;
  href: string;
  title: string;
  /** Sigle ou mot-clé exact (ex. « DSECG ») : priorité forte. */
  code?: string;
  summary: string;
  /** Texte additionnel indexé mais non affiché. */
  body?: string;
};

export type SearchHit = SearchDoc & { score: number };

export const kindLabels: Record<SearchKind, string> = {
  formation: "Formations",
  registre: "Grand livre · intitulés anciens",
  page: "Pages",
  article: "Actualités",
  evenement: "Événements",
  projet: "Projets étudiants",
  portrait: "Portraits",
  album: "Albums photo",
};

/**
 * Recherche plein texte minimaliste, sans service externe : chaque terme
 * doit apparaître quelque part ; le titre et le sigle pèsent plus lourd.
 * Un terme de 3 lettres ou plus peut aussi n'être qu'un début de mot.
 */
export function search(docs: SearchDoc[], query: string): SearchHit[] {
  const q = terms(query);
  if (q.length === 0) return [];
  const hits: SearchHit[] = [];
  for (const d of docs) {
    const code = d.code ? normalize(d.code) : "";
    const title = normalize(d.title);
    const rest = normalize(`${d.summary} ${d.body ?? ""}`);
    const words = new Set(`${code} ${title} ${rest}`.split(" "));
    let score = 0;
    let all = true;
    for (const t of q) {
      const prefix = t.length >= 3 && [...words].some((w) => w.startsWith(t));
      const inCode = code === t || code.split(" ").includes(t);
      const inTitle = ` ${title} `.includes(` ${t} `);
      const inRest = ` ${rest} `.includes(` ${t} `);
      if (!inCode && !inTitle && !inRest && !prefix) {
        all = false;
        break;
      }
      score += inCode ? 12 : inTitle ? 6 : inRest ? 2 : 1;
    }
    if (all) hits.push({ ...d, score: score + (d.kind === "formation" ? 1 : 0) });
  }
  return hits.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, "fr"));
}

export function groupHits(hits: SearchHit[]) {
  const order: SearchKind[] = ["formation", "registre", "page", "article", "evenement", "projet", "portrait", "album"];
  return order
    .map((kind) => ({ kind, label: kindLabels[kind], hits: hits.filter((h) => h.kind === kind) }))
    .filter((g) => g.hits.length > 0);
}

/** Pistes proposées quand rien ne correspond. */
export const suggestions = ["DSECG", "Finance", "Ressources humaines", "Audit", "Semaine des gestionnaires", "Alumni"];
