import { describe, expect, it } from "vitest";
import { getAllProgramsForAudit, getPrograms } from "@/lib/content/repository";
import { emptyFilters, filterPrograms, hasActiveFilters } from "@/features/formations/filter";
import { toCard } from "@/features/formations/card";

describe("catalogue des formations", async () => {
  const all = await getAllProgramsForAudit();
  const published = await getPrograms();
  const cards = published.map(toCard);

  it("n'expose pas les brouillons", () => {
    expect(all.some((p) => p.status !== "published")).toBe(true);
    expect(published.every((p) => p.status === "published")).toBe(true);
  });

  it("documente chaque formation publiée (source datée)", () => {
    for (const p of published) {
      expect(p.sources.length, p.slug).toBeGreaterThan(0);
      for (const s of p.sources) expect(s.checkedAt, p.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("référence uniquement des formations existantes dans « related »", () => {
    const slugs = new Set(all.map((p) => p.slug));
    for (const p of published) for (const r of p.related) expect(slugs.has(r), `${p.slug} → ${r}`).toBe(true);
  });

  it("filtre par recherche de sigle", () => {
    const r = filterPrograms(cards, { ...emptyFilters, q: "descaf" });
    expect(r.map((c) => c.slug)).toContain("descaf");
  });

  it("filtre par domaine et ambition", () => {
    const rh = filterPrograms(cards, { ...emptyFilters, domain: "ressources-humaines" });
    expect(rh.length).toBeGreaterThan(0);
    expect(rh.every((c) => c.domains.includes("ressources-humaines"))).toBe(true);
    const audit = filterPrograms(cards, { ...emptyFilters, ambition: "audit" });
    expect(audit.every((c) => c.ambitions.includes("audit"))).toBe(true);
  });

  it("renvoie zéro résultat sans planter", () => {
    expect(filterPrograms(cards, { ...emptyFilters, q: "astrophysique" })).toEqual([]);
  });

  it("détecte les filtres actifs", () => {
    expect(hasActiveFilters(emptyFilters)).toBe(false);
    expect(hasActiveFilters({ ...emptyFilters, level: "bac-3" })).toBe(true);
  });
});

describe("poursuites documentées", () => {
  it("chaque « mène vers » vise une formation publiée de niveau supérieur", async () => {
    const repo = await import("@/lib/content/repository");
    const { levelRank } = await import("@/lib/content/ids");
    const programs = await repo.getPrograms();
    const bySlug = new Map(programs.map((p) => [p.slug, p]));
    const links = programs.flatMap((p) => p.leadsTo.map((t) => [p, bySlug.get(t)] as const));
    expect(links.length).toBeGreaterThan(0);
    for (const [from, to] of links) {
      expect(to).toBeDefined();
      if (from.level && to!.level) expect(levelRank[to!.level]).toBeGreaterThan(levelRank[from.level]);
    }
  });
});
