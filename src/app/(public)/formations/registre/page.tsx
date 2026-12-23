import Link from "next/link";
import type { Metadata } from "next";
import { getCatalogueEntries, getPrograms } from "@/lib/content/repository";
import { catalogueSource, espListingSource, CATALOGUE_CHECKED } from "@/content/catalogue";
import { catalogueStandings } from "@/content/taxonomy";
import { catalogueStandingIds } from "@/lib/content/ids";
import { CatalogueLedger, type LedgerProgram } from "@/features/formations/CatalogueLedger";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { SourceNote } from "@/components/ui/SourceNote";
import { pageMetadata } from "@/lib/seo/metadata";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = pageMetadata({
  title: "Le grand livre des formations",
  description:
    "Toutes les formations recensées pour le département Gestion, actuelles et anciennes, rapprochées une à une des sources : classes en cours, fiches officielles, intitulés historiques et doublons.",
  path: "/formations/registre",
});

export default async function RegistrePage() {
  const [entries, published] = await Promise.all([getCatalogueEntries(), getPrograms()]);
  const programs: Record<string, LedgerProgram> = Object.fromEntries(published.map((p) => [p.slug, { slug: p.slug, acronym: p.acronym }]));

  const count = (id: (typeof catalogueStandingIds)[number]) => entries.filter((e) => e.standing === id).length;
  const linked = entries.filter((e) => e.programSlug);
  const linkedPrograms = new Set(linked.map((e) => e.programSlug)).size;
  const gaps = entries.filter((e) => e.standing === "historique" && e.recorded.listedAsCurrent).length;

  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="wrap pt-8 pb-12 md:pb-16">
          <Breadcrumb items={[{ label: "Formations", href: "/formations" }, { label: "Grand livre" }]} />
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Kicker>Registre documentaire</Kicker>
              <h1 className="t-h1 mt-6">
                Le grand livre <span className="italic">des formations.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-ink">
                Un recensement indépendant liste <strong className="font-semibold text-navy">{entries.length} formations</strong> pour le
                département, d&apos;hier et d&apos;aujourd&apos;hui. Comme en comptabilité, nous avons fait le rapprochement : chaque ligne
                est confrontée à ce que nous pouvons vérifier.
              </p>
              <p className="mt-4 text-[0.9375rem] text-ink-muted">
                Une fiche, même officielle, ne prouve pas qu&apos;une formation ouvre cette année. Dernier rapprochement le{" "}
                {formatDate(CATALOGUE_CHECKED)}.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Le bilan : quatre colonnes, un total souligné du double trait comptable. */}
      <section aria-labelledby="bilan" className="on-navy bg-navy text-white">
        <div className="wrap py-12 md:py-16">
          <h2 id="bilan" className="t-kicker text-gold">
            Le bilan du rapprochement
          </h2>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-5">
            {catalogueStandingIds.map((id) => (
              <div key={id} className="sr-rise border-t border-white/25 pt-4">
                <dt className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-on-navy-muted">{catalogueStandings[id].short}</dt>
                <dd className="mt-3 font-serif text-[clamp(2.5rem,1.5rem+3vw,4rem)] leading-none tabular-nums">{count(id)}</dd>
                <dd className="mt-3 text-[0.9375rem] leading-relaxed text-on-navy-muted">{catalogueStandings[id].text}</dd>
              </div>
            ))}
            <div className="col-span-2 border-t-2 border-gold pt-4 md:col-span-1">
              <dt className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-gold">Total recensé</dt>
              <dd className="mt-3 font-serif text-[clamp(2.5rem,1.5rem+3vw,4rem)] leading-none tabular-nums">
                <span className="ledger-total border-gold">{entries.length}</span>
              </dd>
              <dd className="mt-4 text-[0.9375rem] leading-relaxed text-on-navy-muted">
                {linked.length} entrées renvoient à {linkedPrograms} fiches du guide.
              </dd>
            </div>
          </dl>
          {gaps > 0 && (
            <p className="mt-10 max-w-3xl border-l-2 border-gold pl-4 text-[0.9375rem] text-on-navy-muted">
              {gaps === 1 ? "Un écart relevé" : `${gaps} écarts relevés`} : le recensement présentait comme actuelle une formation absente
              aujourd&apos;hui de la liste officielle du département.
            </p>
          )}
        </div>
      </section>

      <section aria-labelledby="lignes" className="wrap py-12 md:py-16">
        <div className="mb-8 grid gap-6 lg:grid-cols-12">
          <h2 id="lignes" className="t-h2 lg:col-span-5">
            Ligne par ligne
          </h2>
          <p className="text-ink lg:col-span-6 lg:col-start-7">
            Ouvre une ligne pour lire, côte à côte, ce que dit le recensement et ce que nous avons établi. Les formations rattachées
            renvoient vers leur fiche complète dans le{" "}
            <Link href="/formations" className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-2">
              guide des formations
            </Link>
            .
          </p>
        </div>
        <CatalogueLedger entries={entries} programs={programs} />
      </section>

      <section aria-labelledby="methode" className="border-t border-line bg-mist">
        <div className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="methode" className="t-h3">
              Comment nous avons rapproché
            </h2>
          </div>
          <ol className="space-y-6 lg:col-span-7 lg:col-start-6">
            {[
              ["Extraire", `Les ${entries.length} entrées du recensement ont été reprises telles quelles, sans en corriger le contenu.`],
              ["Confronter", "Chacune a été comparée aux classes 2026-2027 communiquées par le BPG, puis à la liste des fiches publiée par l'ESP."],
              ["Fusionner", "Deux entrées décrivant le même diplôme (le DESCAF) ne font plus qu'une fiche. Les deux fiches DGC d'esp.sn aussi."],
              ["Ne rien supposer", "Ce que nous n'avons pas pu vérifier reste marqué « à confirmer ». Les textes du recensement sont affichés comme tels."],
            ].map(([title, text], i) => (
              <li key={title} className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="font-serif text-[1.75rem] leading-none text-navy tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-semibold text-navy">{title}</p>
                  <p className="mt-1 text-ink">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="lg:col-span-7 lg:col-start-6">
            <SourceNote sources={[catalogueSource, espListingSource]} />
          </div>
        </div>
      </section>
    </>
  );
}
