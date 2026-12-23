import type { Program } from "@/lib/content/schema";
import type { ProgramCard } from "./filter";

export function toCard(p: Program): ProgramCard {
  return {
    slug: p.slug,
    acronym: p.acronym,
    name: p.name,
    summary: p.summary,
    excerpt: p.excerpt,
    level: p.level,
    levelLabel: p.levelLabel,
    duration: p.duration,
    durationYears: p.durationYears,
    modalities: p.modalities,
    domains: p.domains,
    ambitions: p.ambitions,
    offer: p.offer,
    skills: p.skills,
    careers: p.careers,
    subjects: p.subjects,
    leadsTo: p.leadsTo,
  };
}
