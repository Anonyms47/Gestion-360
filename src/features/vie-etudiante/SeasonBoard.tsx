"use client";

import { useState } from "react";
import type { Activity, UniverseId } from "@/lib/content/schema";
import { groupByMonth } from "@/features/bpg/roadmap";
import { universes } from "@/content/taxonomy";
import { capitalize, monthName } from "@/lib/format";
import { UniverseIcon } from "@/components/editorial/UniverseIcon";
import { cn } from "@/lib/cn";

/**
 * « La saison » : le programme prévisionnel du BPG, mois par mois, lu par
 * univers. Choisir un univers allume ses rendez-vous et atténue les autres,
 * sans jamais les retirer : tout le programme reste lisible.
 */
/** « de mars », mais « d'avril ». */
const fromMonth = (month: string) => {
  const name = monthName(month);
  return /^[aeiouéè]/i.test(name) ? `d'${name}` : `de ${name}`;
};

export function SeasonBoard({ activities }: { activities: Activity[] }) {
  const [active, setActive] = useState<UniverseId | null>(null);
  const months = groupByMonth(activities);
  const present = (Object.keys(universes) as UniverseId[]).filter((u) => activities.some((a) => a.universe === u));
  const matches = (a: Activity) => active === null || a.universe === active;
  const selected = activities.filter(matches);
  const selectedMonths = months.filter((m) => m.items.some(matches));

  const caption =
    active === null
      ? `${activities.length} rendez-vous prévus, ${fromMonth(months[0].month)} à ${monthName(months[months.length - 1].month)}.`
      : `${universes[active]} : ${selected.length} rendez-vous prévu${selected.length > 1 ? "s" : ""}${
          selectedMonths.length > 1
            ? `, ${fromMonth(selectedMonths[0].month)} à ${monthName(selectedMonths[selectedMonths.length - 1].month)}`
            : selectedMonths.length === 1
              ? `, en ${monthName(selectedMonths[0].month)}`
              : ""
        }.`;

  return (
    <div>
      <div role="group" aria-label="Lire la saison par univers" className="flex flex-wrap gap-2">
        <UniverseButton pressed={active === null} onClick={() => setActive(null)} label="Toute la saison" count={activities.length} />
        {present.map((u) => (
          <UniverseButton
            key={u}
            pressed={active === u}
            onClick={() => setActive(active === u ? null : u)}
            label={universes[u]}
            count={activities.filter((a) => a.universe === u).length}
            icon={<UniverseIcon id={u} className="size-4" />}
          />
        ))}
      </div>
      <p aria-live="polite" className="mt-5 min-h-[1.5em] font-serif text-[1.25rem] italic text-navy">
        {caption}
      </p>

      {/* Le fil de la saison : un point par mois, or quand le mois compte un rendez-vous de l'univers choisi */}
      <div aria-hidden="true" className="relative mt-10 hidden min-[100rem]:block">
        <span className="absolute inset-x-0 top-1/2 h-px bg-line-strong" />
        <ol className="relative grid grid-cols-6">
          {months.map((m) => {
            const on = m.items.some(matches);
            return (
              <li key={m.month} className="flex justify-start pl-5 first:pl-0">
                <span
                  className={cn(
                    "season-dot block size-3 rotate-45 border transition-colors duration-200",
                    on ? "border-gold bg-gold" : "border-line-strong bg-mist",
                  )}
                />
              </li>
            );
          })}
        </ol>
      </div>

      <ol key={active ?? "all"} className="mt-6 grid gap-px bg-line md:grid-cols-3 min-[100rem]:mt-5 min-[100rem]:grid-cols-6">
        {months.map((m, i) => {
          const any = m.items.some(matches);
          return (
            <li key={m.month} className="season-month bg-mist pt-5 pb-7 md:px-5 min-[100rem]:first:pl-0" style={{ animationDelay: `${i * 45}ms` }}>
              <p className={cn("flex items-baseline gap-3 transition-opacity duration-200", !any && "opacity-45")}>
                <span className="font-serif text-[2.4rem] leading-none tabular-nums text-navy">{m.month.slice(5)}</span>
                <span className="t-kicker text-ink-muted">{capitalize(monthName(m.month))}</span>
              </p>
              <ul className="mt-5 space-y-4">
                {m.items.map((a) => {
                  const on = matches(a);
                  return (
                    <li
                      key={a.id}
                      className={cn(
                        "relative flex items-start gap-3 pl-3 transition-opacity duration-200",
                        on ? "opacity-100" : "opacity-35",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute top-0.5 bottom-0.5 left-0 w-[2px] origin-top transition-transform duration-200",
                          active !== null && on ? "scale-y-100 bg-gold" : "scale-y-0 bg-gold",
                        )}
                      />
                      <UniverseIcon id={a.universe} className="mt-0.5 size-4 shrink-0 text-navy" />
                      <span>
                        <span className="block text-[0.9375rem] font-medium leading-snug text-navy [hyphens:auto] [overflow-wrap:anywhere] min-[100rem]:text-[0.875rem]">{a.title}</span>
                        <span className="sr-only"> · {universes[a.universe]}</span>
                        {a.note && <span className="mt-1 block text-[0.8125rem] text-ink-muted">{a.note}</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function UniverseButton({
  pressed,
  onClick,
  label,
  count,
  icon,
}: {
  pressed: boolean;
  onClick: () => void;
  label: string;
  count: number;
  icon?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 border px-3.5 text-[0.875rem] font-medium transition-colors duration-150",
        pressed ? "border-navy bg-navy text-white" : "border-line-strong bg-white text-navy hover:border-navy",
      )}
    >
      {icon}
      {label}
      <span className={cn("tabular-nums text-[0.75rem]", pressed ? "text-gold" : "text-ink-muted")}>{count}</span>
    </button>
  );
}
