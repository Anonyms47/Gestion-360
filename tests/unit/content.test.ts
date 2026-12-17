import { afterEach, describe, expect, it, vi } from "vitest";
import { groupByMonth } from "@/features/bpg/roadmap";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("contenus réels", () => {
  it("ne publie aucun contenu d'exemple", async () => {
    const repo = await import("@/lib/content/repository");
    expect(repo.isPreviewContent()).toBe(false);
    const lists = await Promise.all([repo.getArticles(), repo.getEvents(), repo.getProjects(), repo.getAlbums(), repo.getPortraits()]);
    for (const list of lists) {
      for (const item of list as Array<{ title?: string; name?: string }>) {
        expect(`${item.title ?? item.name}`).not.toMatch(/\[Exemple\]/);
      }
    }
  });

  it("n'affiche aucune activité du programme comme réalisée sans confirmation", async () => {
    const repo = await import("@/lib/content/repository");
    const m = await repo.getCurrentMandate();
    expect(m?.theme).toBe("L'innovation dans la continuité.");
    expect(m?.roadmap.length).toBeGreaterThan(0);
    // Le programme 2027 est prévisionnel : aucune date précise, aucun statut « réalisée ».
    for (const a of m!.roadmap) {
      expect(a.month).toMatch(/^\d{4}-\d{2}$/);
      expect(a.status).not.toBe("realisee");
    }
    const months = groupByMonth(m!.roadmap).map((g) => g.month);
    expect(months).toEqual([...months].sort());
  });

  it("ne garde que les repères historiques vérifiés", async () => {
    const repo = await import("@/lib/content/repository");
    for (const ms of await repo.getMilestones()) expect(ms.verified).toBe(true);
  });
});

describe("contenus d'exemple (CONTENT_SOURCE=fixtures)", () => {
  it("filtre brouillons, portraits sans accord et photos non autorisées", async () => {
    vi.stubEnv("CONTENT_SOURCE", "fixtures");
    const repo = await import("@/lib/content/repository");
    expect(repo.isPreviewContent()).toBe(true);
    const articles = await repo.getArticles();
    expect(articles.length).toBeGreaterThan(0);
    expect(articles.every((a) => a.status === "published")).toBe(true);
    expect((await repo.getPortraits()).every((p) => p.consent)).toBe(true);
    for (const a of await repo.getAlbums()) expect(a.photos.every((p) => p.authorized)).toBe(true);
  });

  it("refuse les contenus d'exemple en production", async () => {
    vi.stubEnv("CONTENT_SOURCE", "fixtures");
    vi.stubEnv("VERCEL_ENV", "production");
    await expect(import("@/lib/content/repository")).rejects.toThrow(/interdit en production/);
  });
});
