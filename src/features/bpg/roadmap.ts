import type { Activity, UniverseId } from "@/lib/content/schema";

/** Regroupe les activités par mois (AAAA-MM), dans l'ordre chronologique. */
export function groupByMonth(activities: Activity[]) {
  const map = new Map<string, Activity[]>();
  for (const a of [...activities].sort((x, y) => x.month.localeCompare(y.month))) {
    map.set(a.month, [...(map.get(a.month) ?? []), a]);
  }
  return [...map.entries()].map(([month, items]) => ({ month, items }));
}

/** Premier mois à venir (ou en cours) qui compte des activités non réalisées. */
export function upcomingMonth(activities: Activity[], today = new Date()) {
  const current = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  return groupByMonth(activities.filter((a) => a.status !== "realisee")).find((g) => g.month >= current);
}

export function groupByUniverse(activities: Activity[]) {
  const map = new Map<UniverseId, Activity[]>();
  for (const a of activities) map.set(a.universe, [...(map.get(a.universe) ?? []), a]);
  return map;
}
