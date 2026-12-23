"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, useTransition, ViewTransition } from "react";
import { ArrowUpRight, Columns2, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { emptyFilters, filterPrograms, hasActiveFilters, type ProgramCard, type ProgramFilters } from "./filter";
import { FormationComparison } from "./FormationComparison";
import { ambitions, domains, levels, modalities } from "@/content/taxonomy";
import { ambitionIds, domainIds, levelIds, modalityIds } from "@/lib/content/ids";
import { LevelStair } from "@/components/editorial/LevelStair";
import { Diag } from "@/components/ui/Diag";
import { cn } from "@/lib/cn";

type Mode = "formation" | "ambition";

function pick<T extends string>(value: string | null, allowed: readonly T[]): T | "" {
  return value && (allowed as readonly string[]).includes(value) ? (value as T) : "";
}

function readFilters(sp: URLSearchParams): ProgramFilters {
  return {
    q: (sp.get("q") ?? "").slice(0, 80),
    domain: pick(sp.get("domaine"), domainIds),
    level: pick(sp.get("niveau"), levelIds),
    modality: pick(sp.get("modalite"), modalityIds),
    ambition: pick(sp.get("ambition"), ambitionIds),
  };
}

const paramNames: Record<keyof ProgramFilters, string> = {
  q: "q",
  domain: "domaine",
  level: "niveau",
  modality: "modalite",
  ambition: "ambition",
};

const selectClass =
  "h-12 w-full appearance-none border border-line-strong bg-white bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pl-4 pr-10 text-[0.9375rem] text-ink focus:border-navy";
const chevron =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%230B1F3B' stroke-width='1.6' fill='none'/%3E%3C/svg%3E\")";

export function FormationExplorer({ programs }: { programs: ProgramCard[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const [filters, setFilters] = useState<ProgramFilters>(() => readFilters(new URLSearchParams(searchParams.toString())));
  const [mode, setMode] = useState<Mode>(() => (searchParams.get("ambition") ? "ambition" : "formation"));
  const [compare, setCompare] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  // Sur téléphone, les listes déroulantes restent repliées : la recherche suffit au premier regard.
  const [filtersOpen, setFiltersOpen] = useState(false);
  const selectCount = (["domain", "level", "modality"] as const).filter((k) => filters[k]).length;

  const results = useMemo(() => filterPrograms(programs, filters), [programs, filters]);
  const groups = (
    [
      {
        offer: "classes-actives",
        title: "Avec des classes cette année",
        note: "Le BPG confirme des classes en 2026-2027.",
      },
      {
        offer: "fiche-officielle",
        title: "Fiche officielle, ouverture à confirmer",
        note: "Une fiche existe sur esp.sn ; rien ne confirme encore l'ouverture en 2026-2027.",
      },
    ] as const
  )
    .map((g) => ({ ...g, items: results.filter((p) => p.offer === g.offer) }))
    .filter((g) => g.items.length > 0);

  function update(next: ProgramFilters) {
    setFilters(next);
    const sp = new URLSearchParams();
    (Object.keys(next) as (keyof ProgramFilters)[]).forEach((k) => {
      if (next[k]) sp.set(paramNames[k], next[k]);
    });
    const qs = sp.toString();
    startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  }

  const set = <K extends keyof ProgramFilters>(k: K, v: ProgramFilters[K]) => update({ ...filters, [k]: v });

  function switchMode(m: Mode) {
    setMode(m);
    if (m === "formation" && filters.ambition) update({ ...filters, ambition: "" });
  }

  function toggleCompare(slug: string) {
    setCompare((c) => (c.includes(slug) ? c.filter((s) => s !== slug) : c.length >= 2 ? [c[1], slug] : [...c, slug]));
  }

  const compared = compare.map((s) => programs.find((p) => p.slug === s)).filter(Boolean) as ProgramCard[];

  return (
    <div>
      {/* Choix du mode d'exploration */}
      <div className="flex flex-wrap items-center gap-2 border-b border-line" role="group" aria-label="Mode d'exploration">
        {(
          [
            ["formation", "Par formation"],
            ["ambition", "Par ambition"],
          ] as const
        ).map(([m, label]) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => switchMode(m)}
            className={cn(
              "-mb-px min-h-12 border-b-2 px-1 mr-6 text-[1rem] font-semibold transition-colors",
              mode === m ? "border-gold text-navy" : "border-transparent text-ink-muted hover:text-navy",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "ambition" ? (
        <fieldset className="mt-8">
          <legend className="font-serif text-[1.5rem] text-navy">Qu&apos;est-ce qui te ressemble ?</legend>
          <p className="mt-2 text-[0.9375rem] text-ink-muted">
            Pas de test, pas de score : choisis une envie, on affiche les formations qui y mènent.
          </p>
          <div className="mt-6 grid gap-px bg-line sm:grid-cols-2">
            {ambitionIds.map((id) => {
              const checked = filters.ambition === id;
              const count = programs.filter((p) => p.ambitions.includes(id)).length;
              return (
                <label
                  key={id}
                  className={cn(
                    "group flex min-h-16 cursor-pointer items-center justify-between gap-4 px-5 py-4 transition-colors",
                    checked ? "on-navy bg-navy text-white" : "bg-white hover:bg-mist",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="ambition"
                      value={id}
                      checked={checked}
                      onChange={() => set("ambition", id)}
                      className="size-4 accent-[#C9A35A]"
                    />
                    <span className="font-serif text-[1.15rem] leading-snug">{ambitions[id].label}</span>
                  </span>
                  <span className={cn("shrink-0 text-[0.8125rem]", checked ? "text-gold" : "text-ink-muted")}>{count}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-12">
          <div className="md:col-span-12 lg:col-span-4">
            <label htmlFor="f-q" className="mb-2 block text-[0.8125rem] font-semibold text-navy">
              Nom ou sigle
            </label>
            <div className="relative">
              <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
              <input
                id="f-q"
                type="search"
                inputMode="search"
                autoComplete="off"
                value={filters.q}
                maxLength={80}
                onChange={(e) => set("q", e.target.value)}
                placeholder="Ex. DSECG, audit, ressources humaines"
                className="h-12 w-full border border-line-strong bg-white pl-11 pr-4 text-[0.9375rem] placeholder:text-ink-muted/80 focus:border-navy"
              />
            </div>
            <button
              type="button"
              aria-expanded={filtersOpen}
              aria-controls="f-more"
              onClick={() => setFiltersOpen((o) => !o)}
              className="mt-3 inline-flex h-12 w-full items-center justify-center gap-2 border border-navy text-[0.9375rem] font-semibold text-navy md:hidden"
            >
              <SlidersHorizontal aria-hidden="true" className="size-4" />
              {filtersOpen ? "Masquer les filtres" : "Filtrer"}
              {selectCount > 0 && <span className="bg-navy px-1.5 text-[0.75rem] text-white tabular-nums">{selectCount}</span>}
            </button>
          </div>
          <div id="f-more" className={cn("contents", !filtersOpen && "max-md:hidden")}>
          {(
            [
              ["domain", "Domaine", domainIds, (id: string) => domains[id as keyof typeof domains].short],
              ["level", "Niveau", levelIds, (id: string) => levels[id as keyof typeof levels]],
              ["modality", "Régime", modalityIds, (id: string) => modalities[id as keyof typeof modalities]],
            ] as const
          ).map(([key, label, ids, text]) => (
            <div key={key} className="md:col-span-4 lg:col-span-2">
              <label htmlFor={`f-${key}`} className="mb-2 block text-[0.8125rem] font-semibold text-navy">
                {label}
              </label>
              <select
                id={`f-${key}`}
                value={filters[key]}
                onChange={(e) => set(key, e.target.value as never)}
                className={selectClass}
                style={{ backgroundImage: chevron }}
              >
                <option value="">Tous</option>
                {ids.map((id) => (
                  <option key={id} value={id}>
                    {text(id)}
                  </option>
                ))}
              </select>
            </div>
          ))}
          <div className="flex items-end md:col-span-12 lg:col-span-2">
            <button
              type="button"
              onClick={() => update({ ...emptyFilters })}
              disabled={!hasActiveFilters(filters)}
              className="inline-flex h-12 w-full items-center justify-center gap-2 text-[0.875rem] font-semibold text-navy underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:text-ink-muted/60 disabled:no-underline lg:w-auto"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              <span className="lg:hidden">Réinitialiser les filtres</span>
              <span className="hidden lg:inline">Réinitialiser</span>
            </button>
          </div>
          </div>
        </div>
      )}

      {/* Résultats */}
      <div className="mt-10 flex items-baseline justify-between gap-4 border-b-2 border-navy pb-3">
        <p aria-live="polite" className="text-[0.9375rem] text-ink">
          <strong className="font-semibold text-navy">{results.length}</strong>{" "}
          {results.length > 1 ? "formations" : "formation"}
          {hasActiveFilters(filters) ? " correspondent" : ""}
        </p>
        {mode === "ambition" && filters.ambition && (
          <button type="button" onClick={() => set("ambition", "")} className="text-[0.875rem] font-semibold text-navy underline underline-offset-4">
            Voir toutes les formations
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div role="status" className="py-14">
          <p className="t-h3 flex items-start gap-3">
            <Diag className="mt-1" /> Aucune formation ne correspond.
          </p>
          <p className="mt-3 max-w-[56ch] text-ink-muted">
            Essaie un sigle (DUT, DSECG, BFA…), un mot plus court, ou retire un filtre.
          </p>
          <button
            type="button"
            onClick={() => update({ ...emptyFilters })}
            className="mt-6 inline-flex min-h-12 items-center gap-2 border border-navy px-5 font-semibold text-navy hover:bg-navy hover:text-white"
          >
            <RotateCcw aria-hidden="true" className="size-4" /> Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="space-y-14">
          {groups.map((g) => (
            <section key={g.offer} aria-labelledby={`grp-${g.offer}`}>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line pt-8 pb-4">
                <h2 id={`grp-${g.offer}`} className="font-serif text-[clamp(1.375rem,1.1rem+0.8vw,1.75rem)] text-navy">
                  {g.title}
                </h2>
                <span className="text-[0.875rem] text-ink-muted tabular-nums">{g.items.length}</span>
                <p className="w-full text-[0.9375rem] text-ink-muted md:ml-auto md:w-auto">{g.note}</p>
              </div>
              <ul>
                {g.items.map((p, index) => {
                  const selected = compare.includes(p.slug);
                  return (
                    <li
                      key={p.slug}
                      className="row-sweep group/row relative grid gap-3 border-b border-line py-7 [--row-sweep-color:var(--bpg-background)] md:grid-cols-12 md:gap-6"
                    >
                      <div className="flex items-start gap-4 md:col-span-3">
                        <span aria-hidden="true" className="hidden pt-1 font-serif text-[0.875rem] text-ink-muted tabular-nums lg:block">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="row-shift">
                          <ViewTransition name={`sigle-${p.slug}`} share="morph" default="none">
                            <p className="w-fit font-serif text-[clamp(1.875rem,1.5rem+1vw,2.5rem)] leading-none text-navy">{p.acronym}</p>
                          </ViewTransition>
                          <p className="mt-3 flex items-center gap-2 text-[0.8125rem] text-ink">
                            <LevelStair level={p.level} />
                            <span>{p.level ? levels[p.level].split(" · ")[0] : "Niveau à confirmer"}</span>
                          </p>
                        </div>
                      </div>
                      <div className="md:col-span-6">
                        <h3 className="font-sans text-[1.0625rem] font-semibold leading-snug text-navy">
                          <Link
                            href={`/formations/${p.slug}`}
                            className="after:absolute after:inset-0 after:content-[''] hover:underline hover:decoration-gold hover:decoration-2 hover:underline-offset-4"
                          >
                            {p.name}
                          </Link>
                        </h3>
                        <p className="mt-2 line-clamp-3 text-[0.9375rem] text-ink-muted">{p.excerpt ?? p.summary}</p>
                        {p.leadsTo.length > 0 && (
                          <p className="mt-3 text-[0.8125rem] text-navy">
                            <span className="text-ink-muted">Mène vers</span>{" "}
                            {p.leadsTo.map((s) => programs.find((x) => x.slug === s)?.acronym ?? s).join(" · ")}
                          </p>
                        )}
                      </div>
                      <div className="relative z-10 flex flex-col justify-between gap-4 md:col-span-3">
                        <dl className="space-y-1 text-[0.8125rem] text-ink">
                          {p.levelLabel && (
                            <div>
                              <dt className="sr-only">Niveau</dt>
                              <dd>{p.levelLabel}</dd>
                            </div>
                          )}
                          {p.duration && (
                            <div>
                              <dt className="sr-only">Durée</dt>
                              <dd>{p.duration}</dd>
                            </div>
                          )}
                          {p.modalities.length > 0 && (
                            <div>
                              <dt className="sr-only">Régime</dt>
                              <dd className="text-ink-muted">{p.modalities.map((m) => modalities[m]).join(" · ")}</dd>
                            </div>
                          )}
                        </dl>
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                          <span aria-hidden="true" className="inline-flex min-h-11 items-center gap-1.5 text-[0.875rem] font-semibold text-navy">
                            <span className="link-underline">Voir la fiche</span>
                            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5" />
                          </span>
                          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-[0.875rem] text-ink">
                            <input
                              type="checkbox"
                              checked={selected}
                              onChange={() => toggleCompare(p.slug)}
                              className="size-5 accent-[#0B1F3B]"
                            />
                            Comparer<span className="sr-only"> {p.acronym}</span>
                          </label>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}

      {/* Barre de comparaison */}
      {compare.length > 0 && (
        <div className="on-navy sticky bottom-0 z-20 -mx-[clamp(1.125rem,0.6rem+2.6vw,3rem)] mt-8 flex flex-wrap items-center justify-between gap-3 bg-navy px-[clamp(1.125rem,0.6rem+2.6vw,3rem)] py-3 text-white">
          <p className="text-[0.875rem]">
            <span className="text-gold">Comparer :</span> {compared.map((p) => p.acronym).join(" et ")}
            {compare.length === 1 && <span className="text-on-navy-muted"> — choisis une deuxième formation</span>}
          </p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setCompare([])} className="min-h-11 px-3 text-[0.875rem] text-on-navy-muted underline underline-offset-4 hover:text-white">
              Vider
            </button>
            <button
              type="button"
              disabled={compare.length < 2}
              onClick={() => setCompareOpen(true)}
              className="inline-flex min-h-11 items-center gap-2 bg-gold px-4 text-[0.875rem] font-semibold text-navy disabled:opacity-50"
            >
              <Columns2 aria-hidden="true" className="size-4" /> Comparer
            </button>
          </div>
        </div>
      )}

      <FormationComparison open={compareOpen} onClose={() => setCompareOpen(false)} programs={compared} />
    </div>
  );
}
