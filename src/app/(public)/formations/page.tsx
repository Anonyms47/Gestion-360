import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getCatalogueEntries, getPrograms } from "@/lib/content/repository";
import { FormationExplorer } from "@/features/formations/FormationExplorer";
import { CursusStairs } from "@/features/formations/CursusStairs";
import { toCard } from "@/features/formations/card";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Formations",
  description:
    "DUT, DSECG, DESCAF, Licences et Masters : explore les formations du département Gestion de l'ESP par domaine ou par ambition, et compare-les.",
  path: "/formations",
});

export default async function FormationsPage() {
  const programs = (await getPrograms()).map(toCard);
  const active = programs.filter((p) => p.offer === "classes-actives").length;
  const catalogueCount = (await getCatalogueEntries()).length;

  return (
    <>
      <header className="border-b border-line bg-mist">
        <div className="wrap pt-8 pb-14 md:pb-20">
          <Breadcrumb items={[{ label: "Formations" }]} />
          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Kicker>Guide des formations</Kicker>
              <h1 className="t-h1 mt-6">
                Trouve ta voie, <span className="italic">pas seulement un sigle.</span>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-ink">
                Chaque fiche explique ce que l&apos;on apprend et où cela peut mener, à partir des sources officielles
                disponibles. Quand une information manque, nous le disons.
              </p>
              <p className="mt-4 text-[0.9375rem] text-ink-muted">
                {active} formations ont des classes en cours en 2026-2027. Pour les autres, une fiche officielle existe
                mais l&apos;ouverture reste à confirmer.
              </p>
            </div>
          </div>
        </div>
        {/* Le mur des sigles : tous ceux du catalogue, en contour, qui glissent au défilement. Décoratif. */}
        <div aria-hidden="true" className="hidden overflow-hidden border-t border-line py-8 md:block">
          <p className="sr-slide flex w-max gap-[0.35em] whitespace-nowrap pl-[6vw] text-[clamp(3rem,1.5rem+6vw,7rem)]">
            {programs.map((p, i) => (
              <span key={p.slug} className={i % 3 === 1 ? "outline-numeral [--numeral-stroke:var(--bpg-primary)]" : "outline-numeral"}>
                {p.acronym}
              </span>
            ))}
          </p>
        </div>
      </header>

      <section aria-labelledby="escalier" className="wrap pt-14 pb-6 md:pt-20 md:pb-10">
        <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Kicker>Vue d&apos;ensemble</Kicker>
            <h2 id="escalier" className="t-h2 mt-5">
              L&apos;escalier <span className="italic">des niveaux.</span>
            </h2>
          </div>
          <p className="text-ink lg:col-span-5 lg:col-start-8">
            Du Bac+2 au Bac+5, chaque formation à sa marche. Les passages d&apos;une formation à l&apos;autre ne sont
            indiqués que lorsqu&apos;une fiche officielle les mentionne.
          </p>
        </div>
        <CursusStairs
          programs={programs.map(({ slug, acronym, name, level, offer, leadsTo }) => ({ slug, acronym, name, level, offer, leadsTo }))}
        />
      </section>

      <section id="explorer" aria-labelledby="explorer-t" className="wrap scroll-mt-24 py-12 md:py-16">
        <div className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Kicker>Explorer</Kicker>
            <h2 id="explorer-t" className="t-h2 mt-5">
              Chercher, filtrer, <span className="italic">comparer.</span>
            </h2>
          </div>
        </div>
        <Suspense fallback={<StaticList programs={programs} />}>
          <FormationExplorer programs={programs} />
        </Suspense>
      </section>

      <section aria-labelledby="grand-livre" className="wrap pb-12 md:pb-16">
        <Link
          href="/formations/registre"
          className="row-sweep group grid gap-6 border-y-2 border-navy py-8 md:grid-cols-12 md:items-center [--row-sweep-color:var(--bpg-background)]"
        >
          <span className="md:col-span-5">
            <span className="t-kicker text-ink-muted">Registre documentaire</span>
            <span id="grand-livre" className="mt-3 block font-serif text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] leading-tight text-navy">
              Le grand livre <span className="italic">des formations</span>
            </span>
          </span>
          <span className="text-ink md:col-span-5">
            {catalogueCount} intitulés recensés, d&apos;hier et d&apos;aujourd&apos;hui, rapprochés un à un des sources : ce qui a des
            classes, ce qui a une fiche, ce qui n&apos;existe plus que dans d&apos;anciens catalogues.
          </span>
          <span className="flex items-center gap-2 font-semibold text-navy md:col-span-2 md:justify-self-end">
            Consulter <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </Link>
      </section>

      <aside className="wrap pb-20">
        <div className="border-t border-line pt-8 text-[0.875rem] text-ink-muted">
          Gestion 360 n&apos;est pas un service d&apos;inscription. Pour candidater, consulte les informations officielles
          de l&apos;ESP et la plateforme d&apos;admission de l&apos;UCAD indiquées sur chaque fiche officielle.
        </div>
      </aside>
    </>
  );
}

/** Rendu sans JavaScript (et pendant le chargement) : la liste complète. */
function StaticList({ programs }: { programs: ReturnType<typeof toCard>[] }) {
  return (
    <ul>
      {programs.map((p) => (
        <li key={p.slug} className="border-b border-line py-6">
          <Link href={`/formations/${p.slug}`} className="font-serif text-[1.5rem] text-navy">
            {p.acronym}
          </Link>
          <p className="font-semibold text-navy">{p.name}</p>
        </li>
      ))}
    </ul>
  );
}
