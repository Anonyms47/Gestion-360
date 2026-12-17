import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getPrograms } from "@/lib/content/repository";
import { FormationExplorer } from "@/features/formations/FormationExplorer";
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
              <p className="mt-4 text-[0.875rem] text-ink-muted">
                {active} formations ont des classes en cours en 2026-2027. Pour les autres, une fiche officielle existe
                mais l&apos;ouverture reste à confirmer.
              </p>
            </div>
          </div>
        </div>
        {/* Le mur des sigles : tous ceux du catalogue, en contour, qui glissent au défilement. Décoratif. */}
        <div aria-hidden="true" className="overflow-hidden border-t border-line py-6 md:py-8">
          <p className="sr-slide flex w-max gap-[0.35em] whitespace-nowrap pl-[6vw] text-[clamp(3rem,1.5rem+6vw,7rem)]">
            {programs.map((p, i) => (
              <span key={p.slug} className={i % 3 === 1 ? "outline-numeral [--numeral-stroke:var(--bpg-primary)]" : "outline-numeral"}>
                {p.acronym}
              </span>
            ))}
          </p>
        </div>
      </header>

      <section aria-label="Explorer les formations" className="wrap py-12 md:py-16">
        <Suspense fallback={<StaticList programs={programs} />}>
          <FormationExplorer programs={programs} />
        </Suspense>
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
