import { describe, expect, it } from "vitest";
import { normalize, terms } from "@/features/search/normalize";
import { groupHits, search, type SearchDoc } from "@/features/search/engine";

describe("normalize", () => {
  it("ignore accents, casse et points de sigle", () => {
    expect(normalize("Événements")).toBe("evenements");
    expect(normalize("D.S.E.C.G")).toBe("dsecg");
    expect(normalize("  Ressources   HUMAINES ")).toBe("ressources humaines");
  });
  it("retire les mots-outils", () => {
    expect(terms("la gestion des ressources")).toEqual(["gestion", "ressources"]);
  });
});

const docs: SearchDoc[] = [
  { kind: "formation", href: "/formations/dsecg", title: "Diplôme supérieur d'études comptables", code: "DSECG", summary: "Expertise comptable." },
  { kind: "formation", href: "/formations/licence-grh", title: "Licence Gestion des ressources humaines", code: "GRH", summary: "RH." },
  { kind: "page", href: "/bpg", title: "Le BPG", summary: "Bureau des gestionnaires", body: "semaine des gestionnaires" },
];

describe("search", () => {
  it("trouve par sigle, quelle que soit l'écriture", () => {
    for (const q of ["dsecg", "DSECG", "d.s.e.c.g"]) expect(search(docs, q)[0]?.href).toBe("/formations/dsecg");
  });
  it("exige tous les termes et accepte les débuts de mot", () => {
    expect(search(docs, "ressources humaines").map((h) => h.href)).toEqual(["/formations/licence-grh"]);
    expect(search(docs, "compta").map((h) => h.href)).toEqual(["/formations/dsecg"]);
    expect(search(docs, "ressources marketing")).toEqual([]);
  });
  it("gère les accents dans la requête", () => {
    expect(search(docs, "Diplôme supérieur")[0]?.href).toBe("/formations/dsecg");
    expect(search(docs, "diplome superieur")[0]?.href).toBe("/formations/dsecg");
  });
  it("renvoie vide pour une requête vide ou de mots-outils", () => {
    expect(search(docs, "")).toEqual([]);
    expect(search(docs, "  de la ")).toEqual([]);
  });
  it("regroupe par type, formations d'abord", () => {
    const groups = groupHits(search(docs, "gestion"));
    expect(groups[0].kind).toBe("formation");
  });
});
