"use client";

import { useState } from "react";
import type { Activity, RoadmapStatus, UniverseId } from "@/lib/content/schema";
import { groupByMonth } from "@/features/bpg/roadmap";
import { roadmapStatuses, universes } from "@/content/taxonomy";
import { capitalize, monthName } from "@/lib/format";
import { roadmapStatusIds } from "@/lib/content/ids";
import { UniverseIcon } from "./UniverseIcon";
import { cn } from "@/lib/cn";

/** Pastille de statut : forme + libellé, jamais la couleur seule. */
function StatusMark({ status, light }: { status: RoadmapStatus; light?: boolean }) {
  const shape: Record<RoadmapStatus, string> = {
    prevue: "border border-current bg-transparent",
    "en-preparation": "border border-current bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]",
    confirmee: "bg-current",
    realisee: "bg-current rounded-full",
    reportee: "border border-dashed border-current bg-transparent",
  };
  return <span aria-hidden="true" className={cn("inline-block size-2.5 shrink-0", shape[status], light ? "text-gold" : "text-navy")} />;
}

/**
 * Feuille de route vivante : distingue prévu, en préparation, confirmé,
 * réalisé, reporté. Une activité n'est marquée « réalisée » que si
 * c'est confirmé dans les données.
 */
export function AnnualRoadmap({ activities, light = false }: { activities: Activity[]; light?: boolean }) {
  const [filter, setFilter] = useState<UniverseId | null>(null);
  const present = Array.from(new Set(activities.map((a) => a.universe)));
  const shown = filter ? activities.filter((a) => a.universe === filter) : activities;
  const months = groupByMonth(shown);

  const chip = (selected: boolean) =>
    cn(
      "inline-flex min-h-10 items-center gap-2 border px-3.5 text-[0.8125rem] font-semibold transition-colors duration-200",
      selected
        ? light
          ? "border-gold bg-gold text-navy"
          : "border-navy bg-navy text-white"
        : light
          ? "border-white/30 text-white hover:border-gold hover:text-gold"
          : "border-line-strong text-navy hover:border-navy",
    );

  return (
    <div>
      {present.length > 1 && (
        <div className="mb-8">
          <div role="group" aria-label="Filtrer par univers" className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={filter === null} onClick={() => setFilter(null)} className={chip(filter === null)}>
              Tout <span className="tabular-nums opacity-70">{activities.length}</span>
            </button>
            {present.map((u) => (
              <button
                key={u}
                type="button"
                aria-pressed={filter === u}
                onClick={() => setFilter(filter === u ? null : u)}
                className={chip(filter === u)}
              >
                <UniverseIcon id={u} className="size-4" />
                {universes[u]}
                <span className="tabular-nums opacity-70">{activities.filter((a) => a.universe === u).length}</span>
              </button>
            ))}
          </div>
          <p aria-live="polite" className="sr-only">
            {filter ? `${shown.length} activités : ${universes[filter]}` : `${activities.length} activités`}
          </p>
        </div>
      )}
      <ul className={cn("flex flex-wrap gap-x-6 gap-y-2 text-[0.8125rem]", light ? "text-on-navy-muted" : "text-ink-muted")} aria-label="Légende des statuts">
        {roadmapStatusIds.map((s) => (
          <li key={s} className="flex items-center gap-2">
            <StatusMark status={s} light={light} /> {roadmapStatuses[s]}
          </li>
        ))}
      </ul>

      <ol key={filter ?? "tout"} className="roadmap-months mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {months.map(({ month, items }) => (
          <li key={month} className="relative pt-5 pb-10">
            {/* Le filet du mois se déroule au défilement ; le numéro du mois reste en filigrane. */}
            <span aria-hidden="true" className={cn("sr-unroll absolute inset-x-0 top-0 h-[2px]", light ? "bg-gold" : "bg-navy")} />
            <span
              aria-hidden="true"
              className={cn(
                "outline-numeral pointer-events-none absolute right-0 top-3 text-[4.5rem]",
                light && "[--numeral-stroke:color-mix(in_srgb,var(--bpg-accent)_40%,transparent)]",
              )}
            >
              {month.slice(5, 7)}
            </span>
            <h3 className={cn("relative font-serif text-[1.9rem] leading-none", light ? "text-white" : "text-navy")}>
              {capitalize(monthName(month))} <span className={cn("text-[1rem]", light ? "text-gold" : "text-ink-muted")}>{month.slice(0, 4)}</span>
            </h3>
            <ul className="relative mt-5 space-y-4">
              {items.map((a) => (
                <li key={a.id} className="grid grid-cols-[1.5rem_1fr] gap-x-3">
                  <UniverseIcon id={a.universe} className={cn("mt-0.5 size-5", light ? "text-gold" : "text-navy")} />
                  <div>
                    <p className={cn("font-medium leading-snug", light ? "text-white" : "text-ink")}>{a.title}</p>
                    <p className={cn("mt-1 flex flex-wrap items-center gap-x-2 text-[0.75rem]", light ? "text-on-navy-muted" : "text-ink-muted")}>
                      <StatusMark status={a.status} light={light} />
                      <span>{roadmapStatuses[a.status]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{universes[a.universe]}</span>
                    </p>
                    {a.note && <p className={cn("mt-1 text-[0.75rem] italic", light ? "text-on-navy-muted" : "text-ink-muted")}>{a.note}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
