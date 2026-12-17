export const mainNav = [
  { href: "/", label: "Accueil" },
  { href: "/departement", label: "Département" },
  { href: "/formations", label: "Formations" },
  { href: "/vie-etudiante", label: "Vie étudiante" },
  { href: "/alumni", label: "Alumni" },
  { href: "/bpg", label: "Le BPG" },
  { href: "/contact", label: "Contact" },
] as const;

/** Rubriques rattachées à une entrée principale (pour l'état actif). */
const sections: Record<string, string> = {
  "/actualites": "/vie-etudiante",
  "/evenements": "/vie-etudiante",
  "/projets": "/vie-etudiante",
  "/galerie": "/vie-etudiante",
};

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (pathname === href || pathname.startsWith(`${href}/`)) return true;
  const parent = Object.entries(sections).find(([p]) => pathname === p || pathname.startsWith(`${p}/`));
  return parent?.[1] === href;
}

export const spaces = [
  {
    id: "etudiant",
    name: "Espace Étudiant",
    short: "Étudiant",
    tagline: "Mon quotidien, ma classe, mon avenir.",
    text: "Retrouve ta classe, ton emploi du temps, tes ressources et ta communauté.",
    href: "/connexion/etudiant",
  },
  {
    id: "alumni",
    name: "Espace Alumni",
    short: "Alumni",
    tagline: "Mon réseau, mon parcours, mon héritage.",
    text: "Retrouve ton réseau, ta promotion et les opportunités professionnelles.",
    href: "/connexion/alumni",
  },
  {
    id: "bpg",
    name: "Espace BPG",
    short: "BPG",
    tagline: "Notre engagement, nos actions, notre impact.",
    text: "Retrouve ton équipe et tes outils de travail.",
    href: "/connexion/bpg",
  },
] as const;

export type SpaceId = (typeof spaces)[number]["id"];
