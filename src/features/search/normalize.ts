/**
 * Normalisation pour la recherche : insensible à la casse et aux accents,
 * ponctuation neutralisée (« D.E.S.C.A.F » = « descaf »).
 */
export function normalize(input: string) {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/(?<=\b\w)\.(?=\w\b)/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Découpe une requête en termes (on ignore les mots-outils très courts). */
const STOP = new Set(["de", "des", "du", "la", "le", "les", "et", "en", "un", "une", "a", "l", "d"]);
export function terms(query: string) {
  return normalize(query)
    .split(" ")
    .filter((t) => t.length > 0 && !STOP.has(t));
}
