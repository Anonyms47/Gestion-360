import type { AmbitionId, DomainId, LevelId, ModalityId } from "@/lib/content/schema";
import { normalize, terms } from "@/features/search/normalize";

/** Données légères d'une formation, transmises au navigateur pour le filtrage. */
export type ProgramCard = {
  slug: string;
  acronym: string;
  name: string;
  summary: string;
  excerpt?: string;
  level?: LevelId;
  levelLabel?: string;
  duration?: string;
  durationYears?: number;
  modalities: ModalityId[];
  domains: DomainId[];
  ambitions: AmbitionId[];
  offer: "classes-actives" | "fiche-officielle";
  skills: string[];
  careers: string[];
  subjects: string[];
  leadsTo: string[];
};

export type ProgramFilters = {
  q: string;
  domain: DomainId | "";
  level: LevelId | "";
  modality: ModalityId | "";
  ambition: AmbitionId | "";
};

export const emptyFilters: ProgramFilters = { q: "", domain: "", level: "", modality: "", ambition: "" };

export function matchesQuery(p: ProgramCard, q: string) {
  const ts = terms(q);
  if (ts.length === 0) return true;
  const haystack = normalize(`${p.acronym} ${p.name} ${p.summary} ${p.subjects.join(" ")} ${p.careers.join(" ")}`);
  const acronym = normalize(p.acronym).replace(/ /g, "");
  return ts.every((t) => haystack.includes(t) || acronym.startsWith(t));
}

export function filterPrograms(programs: ProgramCard[], f: ProgramFilters) {
  return programs.filter(
    (p) =>
      (!f.domain || p.domains.includes(f.domain)) &&
      (!f.level || p.level === f.level) &&
      (!f.modality || p.modalities.includes(f.modality)) &&
      (!f.ambition || p.ambitions.includes(f.ambition)) &&
      matchesQuery(p, f.q),
  );
}

export function hasActiveFilters(f: ProgramFilters) {
  return Object.values(f).some((v) => v !== "");
}
