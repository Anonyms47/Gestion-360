"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { LevelId } from "@/lib/content/schema";
import { levelIds } from "@/lib/content/ids";
import { cn } from "@/lib/cn";

export type StairProgram = {
  slug: string;
  acronym: string;
  name: string;
  level?: LevelId;
  offer: "classes-actives" | "fiche-officielle";
  leadsTo: string[];
};

const steps: Record<LevelId, { label: string; hint: string }> = {
  "bac-2": { label: "Bac+2", hint: "Les premiers diplômes" },
  "bac-3": { label: "Bac+3", hint: "Licences et diplômes comptables" },
  "bac-5": { label: "Bac+5", hint: "Masters et diplômes supérieurs" },
};

/**
 * L'escalier des niveaux : chaque marche porte les formations de son niveau.
 * Survoler ou atteindre une formation au clavier allume celles vers lesquelles
 * elle mène, quand une source le documente (champ `leadsTo`).
 * Sur écran tactile, il n'y a pas de survol : le premier toucher allume la
 * formation, le second ouvre sa fiche (un lien « Ouvrir la fiche » apparaît aussi).
 */
export function CursusStairs({ programs }: { programs: StairProgram[] }) {
  const [active, setActive] = useState<string | null>(null);
  // Type du dernier pointeur et état de la formation au moment du toucher.
  const touch = useRef<{ slug: string; wasActive: boolean } | null>(null);
  // Formation allumée par un toucher : seule celle-là s'ouvre au toucher suivant
  // (sur un appareil hybride, un survol à la souris ne compte pas comme premier toucher).
  const touched = useRef<string | null>(null);
  const bySlug = new Map(programs.map((p) => [p.slug, p]));
  const current = active ? bySlug.get(active) : undefined;
  const targets = new Set(current?.leadsTo ?? []);
  const sources = new Set(active ? programs.filter((p) => p.leadsTo.includes(active)).map((p) => p.slug) : []);
  const unleveled = programs.filter((p) => !p.level);

  const caption = current
    ? current.leadsTo.length > 0
      ? `${current.acronym} mène vers ${list(current.leadsTo.map((s) => bySlug.get(s)?.acronym ?? s))}.`
      : sources.size > 0
        ? `On arrive en ${current.acronym} depuis ${list([...sources].map((s) => bySlug.get(s)?.acronym ?? s))}.`
        : `Aucune poursuite documentée pour ${current.acronym} à ce jour.`
    : null;

  return (
    <div>
      <ol className="stairs relative grid gap-3 md:grid-cols-3 md:gap-0" onPointerLeave={(e) => {
          // Les écrans tactiles émettent un « départ » juste après le toucher : on ne l'écoute qu'à la souris.
          if (e.pointerType === "mouse") setActive(null);
        }}>
        {levelIds.map((level, i) => {
          const onStep = programs.filter((p) => p.level === level);
          return (
            <li
              key={level}
              className="stair-step on-navy relative bg-navy text-white md:border-l md:border-white/10 md:first:border-l-0"
              style={{ "--step": i } as React.CSSProperties}
            >
              {/* Le nez de marche : un filet or, le trait de la charte. */}
              <span aria-hidden="true" className="stair-nose absolute inset-x-0 top-0 h-[3px] origin-left bg-gold" />
              <div className="px-5 pt-6 pb-7 md:px-6">
                <p className="flex items-baseline justify-between gap-3">
                  <span className="font-serif text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] leading-none">{steps[level].label}</span>
                  <span className="text-[0.8125rem] text-on-navy-muted tabular-nums">
                    {onStep.length} formation{onStep.length > 1 ? "s" : ""}
                  </span>
                </p>
                <p className="mt-2 text-[0.875rem] text-on-navy-muted">{steps[level].hint}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {onStep.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/formations/${p.slug}`}
                        onPointerDown={(e) => {
                          touch.current = e.pointerType === "mouse" ? null : { slug: p.slug, wasActive: active === p.slug && touched.current === p.slug };
                        }}
                        onClick={(e) => {
                          const t = touch.current;
                          touch.current = null;
                          // Premier toucher : on allume la formation au lieu d'ouvrir la fiche.
                          if (t && t.slug === p.slug && !t.wasActive) {
                            e.preventDefault();
                            touched.current = p.slug;
                            setActive(p.slug);
                          }
                        }}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setActive(p.slug);
                        }}
                        onFocus={() => setActive(p.slug)}
                        onBlur={() => {
                          if (!touch.current) setActive(null);
                        }}
                        title={p.name}
                        className={cn(
                          "stair-sigle inline-flex min-h-11 items-center gap-2 border px-3 font-serif text-[1.125rem] transition-colors duration-200",
                          active === p.slug
                            ? "border-gold bg-gold text-navy"
                            : targets.has(p.slug) || sources.has(p.slug)
                              ? "border-gold text-gold"
                              : active
                                ? "border-white/15 text-white/45"
                                : "border-white/25 text-white hover:border-gold",
                        )}
                      >
                        {p.offer === "classes-actives" && <span aria-hidden="true" className="h-[0.9em] w-[2px] skew-x-[-22deg] bg-current opacity-80" />}
                        {p.acronym}
                        <span className="sr-only">
                          {" "}
                          — {p.name}
                          {p.offer === "classes-actives" ? ", classes en cours" : ", ouverture à confirmer"}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
        <p aria-live="polite" className="min-h-[1.5em] font-serif text-[1.125rem] text-navy">
          {caption ?? (
            <>
              <span className="[@media(hover:none)]:hidden">Survole une formation pour voir où elle mène.</span>
              <span className="hidden [@media(hover:none)]:inline">Touche une formation pour voir où elle mène.</span>
            </>
          )}
          {current && (
            <Link
              href={`/formations/${current.slug}`}
              className="hidden min-h-11 items-center whitespace-nowrap font-sans text-[0.9375rem] font-semibold underline decoration-gold underline-offset-4 [@media(hover:none)]:flex"
            >
              Ouvrir la fiche {current.acronym} →
            </Link>
          )}
        </p>
        <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.875rem] text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-[0.9em] w-[2px] skew-x-[-22deg] bg-navy" /> classes en cours en 2026-2027
          </span>
          {unleveled.length > 0 && (
            <span>
              Niveau non documenté :{" "}
              {unleveled.map((p, i) => (
                <span key={p.slug}>
                  {i > 0 && ", "}
                  <Link href={`/formations/${p.slug}`} className="font-semibold text-navy underline decoration-gold underline-offset-2">
                    {p.acronym}
                  </Link>
                </span>
              ))}
            </span>
          )}
        </p>
      </div>
    </div>
  );
}

function list(items: string[]) {
  return items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} et ${items.at(-1)}`;
}
