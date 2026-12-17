const MONTHS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

/** « 2027-04 » → « avril 2027 ». */
export function formatMonth(month: string) {
  const [y, m] = month.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

/** « 2027-04-12 » → « 12 avril 2027 » (sans dépendre du fuseau du serveur). */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d === 1 ? "1er" : d} ${MONTHS[m - 1]} ${y}`;
}

export function monthName(month: string) {
  return MONTHS[Number(month.split("-")[1]) - 1];
}

/** Majuscule initiale. */
export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
