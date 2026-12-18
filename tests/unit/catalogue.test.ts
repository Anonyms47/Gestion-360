import { describe, expect, it } from "vitest";
import { catalogueEntriesData } from "@/content/catalogue";

describe("grand livre des formations", () => {
  it("reprend les 35 entrées du recensement, numérotées sans trou", async () => {
    const repo = await import("@/lib/content/repository");
    const entries = await repo.getCatalogueEntries();
    expect(entries).toHaveLength(35);
    expect(entries.map((e) => e.number)).toEqual(Array.from({ length: 35 }, (_, i) => i + 1));
  });

  it("fusionne les deux DESCAF dans une seule fiche", async () => {
    const repo = await import("@/lib/content/repository");
    const descaf = await repo.getCatalogueEntriesFor("descaf");
    expect(descaf.map((e) => [e.number, e.standing])).toEqual([
      [3, "classes-actives"],
      [21, "doublon"],
    ]);
    expect(descaf[1].duplicateOf).toBe("rec-03");
  });

  it("ne confond pas une fiche ancienne avec une ouverture", async () => {
    const repo = await import("@/lib/content/repository");
    const entries = await repo.getCatalogueEntries();
    const programs = await repo.getPrograms();
    for (const e of entries) {
      if (e.standing === "historique") expect(e.programSlug).toBeUndefined();
      // Seules les classes communiquées par le BPG valent confirmation d'ouverture.
      if (e.standing === "classes-actives") {
        expect(programs.find((p) => p.slug === e.programSlug)?.offer).toBe("classes-actives");
      }
    }
    // La Licence MAI se disait « sur le site actuel » mais n'est plus dans la liste esp.sn : elle reste à confirmer.
    const mai = entries.find((e) => e.number === 7)!;
    expect(mai.recorded.listedAsCurrent).toBe(true);
    expect(mai.standing).toBe("historique");
  });

  it("garde les intitulés du recensement tels quels", () => {
    expect(catalogueEntriesData[20].title).toBe("DESCAF – Études Supérieures en Commerce, Administration et Finance");
    expect(catalogueEntriesData.filter((e) => e.kind === "certificat")).toHaveLength(3);
  });

  it("indexe les intitulés anciens dans la recherche, vers leur ligne du grand livre", async () => {
    const { buildSearchIndex } = await import("@/features/search/index");
    const { search } = await import("@/features/search/engine");
    const hits = search(await buildSearchIndex(), "fiscalité");
    expect(hits.some((h) => h.kind === "registre" && h.href === "/formations/registre#rec-24")).toBe(true);
  });
});
