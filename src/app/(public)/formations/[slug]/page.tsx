import { ViewTransition } from "react";
import { PageToc } from "@/components/editorial/PageToc";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight, Info } from "lucide-react";
import { getCatalogueEntriesFor, getProgram, getPrograms } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { Tag } from "@/components/ui/Tag";
import { SourceNote } from "@/components/ui/SourceNote";
import { ShareButton } from "@/components/ui/ShareButton";
import { domains, modalities } from "@/content/taxonomy";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPrograms()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/formations/[slug]">): Promise<Metadata> {
  const p = await getProgram((await params).slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.acronym} — ${p.name}`,
    description: p.summary.slice(0, 158),
    path: `/formations/${p.slug}`,
  });
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0">
      <h2 id={`${id}-t`} className="t-h3">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="prose-g360 space-y-2">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export default async function ProgramPage({ params }: PageProps<"/formations/[slug]">) {
  const { slug } = await params;
  const p = await getProgram(slug);
  if (!p) notFound();

  const all = await getPrograms();
  const recorded = await getCatalogueEntriesFor(p.slug);
  const related = p.related.map((s) => all.find((x) => x.slug === s)).filter((x) => x !== undefined);

  const facts: Array<[string, string | undefined]> = [
    ["Niveau", p.levelLabel],
    ["Durée", p.duration],
    ["Accès", p.entry],
    ["Régime", p.modalities.length ? p.modalities.map((m) => modalities[m]).join(" · ") : undefined],
    ["Options", p.options.length ? p.options.join(" · ") : undefined],
    ["Partenariat", p.deliveredBy],
  ];
  const shownFacts = facts.filter(([, v]) => v);

  const sections = [
    { id: "apprendre", title: "Ce que l'on apprend", items: p.learn },
    { id: "competences", title: "Compétences développées", items: p.skills },
    { id: "domaines", title: "Domaines étudiés", items: p.subjects },
    { id: "debouches", title: "Débouchés possibles", items: p.careers },
    { id: "poursuites", title: "Poursuites d'études", items: p.furtherStudies },
    { id: "admission", title: "Comment y accéder", items: p.admission },
  ].filter((s) => s.items.length > 0);

  return (
    <article>
      <header className="relative overflow-hidden border-b border-line">
        <div className="pattern-diag-light absolute inset-y-0 right-0 hidden w-[38%] lg:block" aria-hidden="true" />
        <div className="wrap relative pt-8 pb-12 md:pb-16">
          <Breadcrumb items={[{ label: "Formations", href: "/formations" }, { label: p.acronym }]} />
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <Kicker>{p.domains.map((d) => domains[d].short).join(" · ")}</Kicker>
              </div>
              <ViewTransition name={`sigle-${p.slug}`} share="morph" default="none">
                <p className="mt-6 w-fit font-serif text-[clamp(3.5rem,2rem+7vw,7.5rem)] leading-[0.9] tracking-[-0.02em] text-navy" aria-hidden="true">
                  {p.acronym}
                </p>
              </ViewTransition>
              <h1 className="mt-5 max-w-[30ch] font-sans text-[1.25rem] font-semibold leading-snug text-navy sm:text-[1.5rem]">
                <span className="sr-only">{p.acronym} — </span>
                {p.name}
              </h1>
              <p className="t-lead mt-6 max-w-[58ch] text-ink">{p.summary}</p>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end lg:justify-end">
              <Tag tone={p.offer === "classes-actives" ? "neutral" : "muted"}>
                {p.offer === "classes-actives" ? "Classes en cours en 2026-2027" : "Ouverture 2026-2027 à confirmer"}
              </Tag>
              {p.officialUrl && (
                <a
                  href={p.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 border border-navy px-5 text-[0.9375rem] font-semibold text-navy hover:bg-navy hover:text-white"
                >
                  Fiche officielle sur esp.sn
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                  <span className="sr-only">(nouvelle fenêtre)</span>
                </a>
              )}
              <ShareButton title={`${p.acronym} — ${p.name}`} path={`/formations/${p.slug}`} />
            </div>
          </div>
        </div>
      </header>

      {shownFacts.length > 0 && (
        <section aria-label="Informations essentielles" className="on-navy bg-navy text-white">
          <dl className="wrap grid gap-px py-2 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]">
            {shownFacts.map(([k, v]) => (
              <div key={k} className="border-white/15 py-5 sm:pr-6 lg:border-l lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
                <dt className="t-kicker text-gold">{k}</dt>
                <dd className="mt-2 text-[0.9375rem] leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {p.classes.length > 0 && (
            <Section id="classes" title="Les classes cette année">
              <p className="text-ink-muted">D&apos;après le BPG, les classes suivantes existent en 2026-2027 :</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.classes.map((c) => (
                  <li key={c} className="border border-line-strong px-3 py-1.5 text-[0.875rem] font-medium text-navy">
                    {c}
                  </li>
                ))}
              </ul>
            </Section>
          )}
          {sections.map((s) => (
            <Section key={s.id} id={s.id} title={s.title}>
              <Bullets items={s.items} />
            </Section>
          ))}
          {sections.length === 0 && (
            <Section id="a-venir" title="Fiche en cours de documentation">
              <p className="measure text-ink">
                Nous n&apos;avons pas encore de source officielle à jour pour détailler le programme, les compétences et
                les débouchés de cette formation. Plutôt que de les inventer, nous les publierons dès qu&apos;ils seront
                vérifiés.
              </p>
            </Section>
          )}
        </div>

        <aside className="space-y-10 lg:col-span-4 lg:col-start-9">

          {p.missing.length > 0 && (
            <div className="border-l-2 border-gold bg-mist p-6">
              <p className="flex items-center gap-2 font-semibold text-navy">
                <Info aria-hidden="true" className="size-4" /> Encore à vérifier
              </p>
              <ul className="mt-3 space-y-1.5 text-[0.875rem] text-ink">
                {p.missing.map((m) => (
                  <li key={m}>— {m}</li>
                ))}
              </ul>
              <p className="mt-4 text-[0.8125rem] text-ink-muted">
                Tu as une information officielle ?{" "}
                <Link href="/contact" className="text-navy underline decoration-gold underline-offset-2">
                  Écris-nous
                </Link>
                .
              </p>
            </div>
          )}

          {recorded.length > 0 && (
            <div>
              <p className="t-kicker text-navy">Dans le grand livre</p>
              <p className="mt-3 text-[0.875rem] text-ink">
                {recorded.length > 1
                  ? `Le recensement indépendant cite cette formation sous ${recorded.length} intitulés, rapprochés ici :`
                  : "Le recensement indépendant la cite sous cet intitulé :"}
              </p>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {recorded.map((e) => (
                  <li key={e.id}>
                    <Link href={`/formations/registre#${e.id}`} className="group flex items-baseline gap-4 py-3">
                      <span className="w-8 shrink-0 font-serif text-[1.05rem] text-navy tabular-nums">{String(e.number).padStart(2, "0")}</span>
                      <span className="text-[0.875rem] text-ink group-hover:text-navy group-hover:underline">
                        {e.title}
                        {e.standing === "doublon" && <span className="text-ink-muted"> · doublon fusionné</span>}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {related.length > 0 && (
            <div>
              <p className="t-kicker text-navy">Formations proches</p>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/formations/${r.slug}`} className="group flex items-baseline gap-4 py-4">
                      <span className="w-24 shrink-0 font-serif text-[1.2rem] text-navy">{r.acronym}</span>
                      <span className="text-[0.875rem] text-ink group-hover:text-navy group-hover:underline">{r.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <SourceNote sources={p.sources} />

          {/* Le sommaire reste visible pendant la lecture, une fois les encadrés passés. */}
          <div className="sticky top-[calc(var(--header-height)+2rem)]">
            <PageToc
              items={[
                ...(p.classes.length > 0 ? [{ id: "classes", label: "Les classes cette année" }] : []),
                ...sections.map((s) => ({ id: s.id, label: s.title })),
              ]}
            />
          </div>
        </aside>
      </div>
    </article>
  );
}
