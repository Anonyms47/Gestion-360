/**
 * DONNÉES D'EXEMPLE — NE JAMAIS PUBLIER.
 * Elles servent uniquement aux tests et à la prévisualisation des gabarits
 * (CONTENT_SOURCE=fixtures, refusé en production). Tous les noms, dates et
 * textes sont fictifs et signalés comme tels.
 */

function placeholder(label: string, w: number, h: number, dark = true) {
  const bg = dark ? "#0B1F3B" : "#F4F5F7";
  const fg = dark ? "#C9A35A" : "#0B1F3B";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="${bg}"/><path d="M${w * 0.62} 0 L${w * 0.5} ${h}" stroke="${fg}" stroke-width="${Math.max(6, w / 90)}"/><text x="6%" y="88%" font-family="sans-serif" font-size="${Math.round(w / 28)}" fill="${fg}">${label}</text></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

const img = (label: string, w = 1600, h = 1000, dark = true) => ({
  src: placeholder(label, w, h, dark),
  alt: `Image d'exemple : ${label}`,
  width: w,
  height: h,
  caption: `Légende d'exemple — ${label}`,
  authorized: true,
});

const base = { status: "published", createdAt: "2026-12-01", updatedAt: "2026-12-10" };

export const fixtureArticles = [
  {
    ...base,
    id: "fx-art-1",
    slug: "exemple-article",
    title: "[Exemple] Ce que la semaine des gestionnaires nous a appris",
    excerpt: "Article fictif servant à vérifier le gabarit de lecture.",
    category: "retour-sur",
    author: "Rédaction (exemple)",
    publishedAt: "2026-12-10",
    cover: img("Couverture d'exemple"),
    body: [
      { type: "paragraph", text: "Ceci est un paragraphe d'exemple. Il permet de vérifier la largeur de lecture, l'interlignage et la hiérarchie typographique du gabarit article." },
      { type: "heading", text: "Un intertitre d'exemple" },
      { type: "paragraph", text: "Un second paragraphe, pour juger du rythme vertical entre les blocs." },
      { type: "quote", text: "Une citation d'exemple, mise en avant en Playfair Display.", author: "Personne fictive" },
      { type: "list", items: ["Premier point d'exemple", "Deuxième point d'exemple"] },
      { type: "image", media: img("Photo d'exemple dans l'article", 1600, 1067, false) },
    ],
  },
  {
    ...base,
    id: "fx-art-2",
    slug: "exemple-article-2",
    title: "[Exemple] Dans les coulisses d'un atelier",
    excerpt: "Second article fictif.",
    category: "coulisses",
    author: "Rédaction (exemple)",
    publishedAt: "2026-11-20",
    body: [{ type: "paragraph", text: "Texte d'exemple." }],
  },
  {
    ...base,
    status: "draft",
    id: "fx-art-draft",
    slug: "exemple-brouillon",
    title: "[Exemple] Brouillon non publié",
    excerpt: "Ne doit jamais apparaître.",
    category: "actualites",
    author: "Rédaction (exemple)",
    publishedAt: "2026-12-12",
    body: [{ type: "paragraph", text: "Brouillon." }],
  },
];

export const fixtureEvents = [
  {
    ...base,
    id: "fx-evt-1",
    slug: "exemple-evenement",
    title: "[Exemple] Atelier CV",
    summary: "Événement fictif pour vérifier la fiche événement.",
    eventStatus: "date-confirmee",
    date: "2027-01-20",
    time: "15 h – 17 h",
    place: "Lieu d'exemple",
    organizer: "BPG (exemple)",
    description: ["Description d'exemple."],
    programme: [{ time: "15 h", label: "Accueil (exemple)" }, { time: "15 h 30", label: "Atelier (exemple)" }],
    participation: "Entrée libre (exemple).",
  },
  {
    ...base,
    id: "fx-evt-2",
    slug: "exemple-evenement-annule",
    title: "[Exemple] Tournoi annulé",
    summary: "Événement fictif annulé.",
    eventStatus: "annule",
    period: "mai 2027",
    organizer: "BPG (exemple)",
  },
];

export const fixtureProjects = [
  {
    ...base,
    id: "fx-prj-1",
    slug: "exemple-projet",
    name: "[Exemple] Projet étudiant",
    tagline: "Projet fictif pour vérifier le gabarit portfolio.",
    sector: "Secteur d'exemple",
    stage: "Prototype",
    problem: "Problématique d'exemple.",
    solution: "Solution d'exemple.",
    team: [{ name: "Personne fictive", role: "Rôle d'exemple" }],
    achievements: ["Réalisation d'exemple"],
    cover: img("Projet d'exemple"),
    consent: true,
  },
];

export const fixtureAlbums = [
  {
    ...base,
    id: "fx-alb-1",
    slug: "exemple-album",
    title: "[Exemple] Album photo",
    date: "2026-11-15",
    intro: "Album fictif pour vérifier la galerie et la visionneuse.",
    cover: img("Couverture album"),
    photos: [
      img("Photo 1", 1600, 1067),
      img("Photo 2", 1067, 1600, false),
      img("Photo 3", 1600, 1067, false),
      img("Photo 4", 1600, 1067),
      img("Photo 5", 1200, 1200, false),
    ],
  },
];

export const fixturePortraits = [
  {
    ...base,
    id: "fx-ptr-1",
    slug: "exemple-portrait",
    name: "Personne fictive",
    kind: "alumni",
    programSlug: "dsecg",
    programLabel: "DSECG",
    promotion: "Promotion d'exemple",
    role: "Fonction d'exemple",
    quote: "Citation d'exemple pour vérifier la mise en page du portrait.",
    story: ["Paragraphe d'exemple.", "Second paragraphe d'exemple."],
    consent: true,
  },
  {
    ...base,
    id: "fx-ptr-noconsent",
    slug: "exemple-sans-accord",
    name: "Sans accord",
    kind: "alumni",
    quote: "Ne doit jamais apparaître.",
    story: ["—"],
    consent: false,
  },
];
