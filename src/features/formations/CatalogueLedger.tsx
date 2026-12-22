"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, RotateCcw, Search } from "lucide-react";
import type {
  CatalogueEntry,
  CatalogueStanding,
  DomainId,
} from "@/lib/content/schema";
import { catalogueStandingIds, domainIds } from "@/lib/content/ids";
import { catalogueStandings, domains } from "@/content/taxonomy";
import { normalize, terms } from "@/features/search/normalize";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

export type LedgerProgram = { slug: string; acronym: string };

type Props = {
  entries: CatalogueEntry[];
  programs: Record<string, LedgerProgram>;
};

const num = (n: number) => String(n).padStart(2, "0");

/**
 * Le grand livre des formations : chaque ligne est une entrée du recensement,
 * rapprochée de ce que Gestion 360 a pu vérifier. Filtres par état, domaine et
 * texte ; une ligne s'ouvre pour montrer les deux colonnes du rapprochement.
 */
export function CatalogueLedger({ entries, programs }: Props) {
  const [standing, setStanding] = useState<CatalogueStanding | "">("");
  const [domain, setDomain] = useState<DomainId | "">("");
  const [q, setQ] = useState("");

  const haystacks = useMemo(
    () =>
      new Map(
        entries.map((e) => [
          e.id,
          normalize(
            [
              e.title,
              e.recorded.level,
              e.recorded.domain,
              programs[e.programSlug ?? ""]?.acronym ?? "",
              `n ${e.number}`,
            ].join(" "),
          ),
        ]),
      ),
    [entries, programs],
  );

  const results = useMemo(() => {
    const ts = terms(q);
    return entries.filter(
      (e) =>
        (!standing || e.standing === standing) &&
        (!domain || e.domain === domain) &&
        ts.every((t) => haystacks.get(e.id)!.includes(t)),
    );
  }, [entries, standing, domain, q, haystacks]);

  // Un lien #rec-07 ouvre directement la ligne concernée.
  useEffect(() => {
    function openFromHash() {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!/^rec-\d{2}$/.test(id)) return;
      setStanding("");
      setDomain("");
      setQ("");
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el instanceof HTMLDetailsElement) {
          el.open = true;
          el.scrollIntoView({ block: "start" });
          el.querySelector("summary")?.focus({ preventScroll: true });
        }
      });
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const active = standing || domain || q;
  const reset = () => {
    setStanding("");
    setDomain("");
    setQ("");
  };

  return (
    <div>
      {/* États : un filtre par colonne du bilan */}
      <div
        role="group"
        aria-label="Filtrer par état"
        className="flex flex-wrap gap-2"
      >
        <Chip
          pressed={!standing}
          onClick={() => setStanding("")}
          count={entries.length}
        >
          Toutes
        </Chip>
        {catalogueStandingIds.map((id) => (
          <Chip
            key={id}
            pressed={standing === id}
            onClick={() => setStanding(standing === id ? "" : id)}
            count={entries.filter((e) => e.standing === id).length}
          >
            {catalogueStandings[id].short}
          </Chip>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-12">
        <div className="md:col-span-7">
          <label
            htmlFor="ledger-q"
            className="mb-2 block text-[0.8125rem] font-semibold text-navy"
          >
            Intitulé, sigle ou numéro
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-muted"
            />
            <input
              id="ledger-q"
              type="search"
              value={q}
              maxLength={80}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Ex. DESCAF, marketing, certificat…"
              className="h-12 w-full border border-line-strong bg-white pl-11 pr-4 text-[0.9375rem] text-ink placeholder:text-ink-muted focus:border-navy"
            />
          </div>
        </div>
        <div className="md:col-span-5">
          <label
            htmlFor="ledger-domain"
            className="mb-2 block text-[0.8125rem] font-semibold text-navy"
          >
            Domaine
          </label>
          <select
            id="ledger-domain"
            value={domain}
            onChange={(e) => setDomain(e.target.value as DomainId | "")}
            className="h-12 w-full border border-line-strong bg-white px-4 text-[0.9375rem] text-ink focus:border-navy"
          >
            <option value="">Tous les domaines</option>
            {domainIds.map((id) => (
              <option key={id} value={id}>
                {domains[id].short}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3 border-b-2 border-navy pb-3">
        <p aria-live="polite" className="text-[0.9375rem] text-ink-muted">
          <span className="font-semibold text-navy tabular-nums">
            {results.length}
          </span>{" "}
          entrée{results.length > 1 ? "s" : ""} sur{" "}
          <span className="tabular-nums">{entries.length}</span>
        </p>
        {active && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center gap-2 text-[0.875rem] font-semibold text-navy hover:text-ink"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            Réinitialiser
          </button>
        )}
      </div>

      {/* En-têtes de colonnes du grand livre (décoratifs sur grand écran) */}
      <div
        aria-hidden="true"
        className="hidden grid-cols-[3.5rem_1fr_7rem_13rem_2rem] gap-4 border-b border-line py-2 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-muted lg:grid"
      >
        <span>N°</span>
        <span>Intitulé recensé</span>
        <span>Niveau indiqué</span>
        <span>Rapprochement</span>
        <span />
      </div>

      {results.length === 0 ? (
        <div className="border-b border-line py-12">
          <p className="font-serif text-[1.5rem] text-navy">
            Aucune entrée ne correspond.
          </p>
          <p className="mt-2 text-ink-muted">
            Essaie un sigle (« DSC », « MGC ») ou un mot du domaine, ou{" "}
            <button
              type="button"
              onClick={reset}
              className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-2"
            >
              réinitialise les filtres
            </button>
            .
          </p>
        </div>
      ) : (
        <ol className="ledger-rows">
          {results.map((e) => (
            <LedgerRow
              key={e.id}
              entry={e}
              program={e.programSlug ? programs[e.programSlug] : undefined}
            />
          ))}
        </ol>
      )}
    </div>
  );
}

function Chip({
  pressed,
  onClick,
  count,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 border px-4 text-[0.875rem] font-semibold transition-colors duration-150",
        pressed
          ? "border-navy bg-navy text-white"
          : "border-line-strong bg-white text-navy hover:border-navy",
      )}
    >
      {children}
      <span
        className={cn(
          "tabular-nums text-[0.8125rem]",
          pressed ? "text-gold" : "text-ink-muted",
        )}
      >
        {count}
      </span>
    </button>
  );
}

function LedgerRow({
  entry: e,
  program,
}: {
  entry: CatalogueEntry;
  program?: LedgerProgram;
}) {
  const st = catalogueStandings[e.standing];
  const dup = e.standing === "doublon";
  const ref = e.duplicateOf ? Number(e.duplicateOf.slice(4)) : undefined;

  return (
    <li className="border-b border-line">
      <details
        id={e.id}
        className="ledger-row group scroll-mt-[calc(var(--header-height)+1rem)]"
      >
        <summary className="grid cursor-pointer list-none grid-cols-[3rem_1fr_1.5rem] items-start gap-x-4 gap-y-2 py-5 lg:grid-cols-[3.5rem_1fr_7rem_13rem_2rem] lg:items-center">
          <span className="font-serif text-[1.35rem] leading-none text-navy tabular-nums lg:text-[1.5rem]">
            {num(e.number)}
          </span>
          <span className="min-w-0">
            <span
              className={cn(
                "block font-serif text-[1.0625rem] leading-snug text-navy md:text-[1.15rem]",
                dup &&
                  "text-ink-muted line-through decoration-gold/80 decoration-1",
              )}
            >
              {e.title}
            </span>
            <span className="mt-2 flex flex-wrap items-center gap-2 lg:hidden">
              <Tag tone={st.tone}>{st.short}</Tag>
              <span className="text-[0.8125rem] text-ink-muted">
                {e.recorded.level}
              </span>
            </span>
          </span>
          <span className="hidden text-[0.875rem] text-ink-muted tabular-nums lg:block">
            {e.recorded.level}
          </span>
          <span className="hidden lg:block">
            <Tag tone={st.tone}>{st.short}</Tag>
            {program && (
              <span className="mt-1 block text-[0.8125rem] text-navy">
                → fiche {program.acronym}
              </span>
            )}
            {dup && ref && (
              <span className="mt-1 block text-[0.8125rem] text-navy">
                → voir n° {num(ref)}
              </span>
            )}
          </span>
          <span
            aria-hidden="true"
            className="ledger-toggle mt-1 justify-self-end lg:mt-0"
          />
          <span className="sr-only"> — afficher le rapprochement</span>
        </summary>

        <div className="pb-6">
          <div className="grid gap-px border border-line bg-line md:grid-cols-2">
            <section
              aria-label={`Ce que dit le recensement, entrée ${e.number}`}
              className="bg-mist p-5 md:p-6"
            >
              <p className="t-kicker text-ink-muted">
                Selon le recensement · non vérifié
              </p>
              <dl className="mt-4 space-y-3 text-[0.9375rem]">
                <Field label="Niveau / entrée">
                  {e.recorded.level} · entrée : {e.recorded.entry}
                </Field>
                <Field label="Modalités indiquées">{e.recorded.terms}</Field>
                <Field label="Présentation">{e.recorded.description}</Field>
                {e.recorded.skills && (
                  <Field label="Compétences annoncées">
                    {e.recorded.skills}
                  </Field>
                )}
                {e.recorded.careers && (
                  <Field label="Débouchés annoncés">{e.recorded.careers}</Field>
                )}
                {e.recorded.next && (
                  <Field label="Poursuite annoncée">{e.recorded.next}</Field>
                )}
              </dl>
            </section>
            <section
              aria-label={`Ce que nous avons établi, entrée ${e.number}`}
              className="bg-white p-5 md:p-6"
            >
              <p className="t-kicker text-navy">Ce que nous avons établi</p>
              <p className="mt-4 font-serif text-[1.15rem] leading-snug text-navy">
                {st.label}
              </p>
              <p className="mt-3 text-[0.9375rem] text-ink">{e.note}</p>
              {e.recorded.listedAsCurrent && e.standing === "historique" && (
                <p className="mt-3 border-l-2 border-gold pl-3 text-[0.9375rem] text-ink">
                  Écart relevé : le recensement la donnait comme présente sur le
                  site actuel de l&apos;ESP.
                </p>
              )}
              <div className="mt-5 flex flex-col items-start gap-2">
                {program && (
                  <Link
                    href={`/formations/${program.slug}`}
                    className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4 hover:text-ink"
                  >
                    Lire la fiche {program.acronym}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                )}
                {dup && ref && (
                  <a
                    href={`#rec-${num(ref)}`}
                    className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4"
                  >
                    Aller à l&apos;entrée n° {num(ref)}
                  </a>
                )}
              </div>
            </section>
          </div>
        </div>
      </details>
    </li>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-ink-muted">
        {label}
      </dt>
      <dd className="mt-1 text-ink">{children}</dd>
    </div>
  );
}
