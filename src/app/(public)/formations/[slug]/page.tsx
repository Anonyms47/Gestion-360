import { ViewTransition } from "react";
import { PageToc } from "@/components/editorial/PageToc";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { getCatalogueEntriesFor, getProgram, getPrograms } from "@/lib/content/repository";
import type { Program } from "@/lib/content/schema";
import { levelIds } from "@/lib/content/ids";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { Tag } from "@/components/ui/Tag";
import { SourceNote } from "@/components/ui/SourceNote";
import { ShareButton } from "@/components/ui/ShareButton";
import { domains, modalities } from "@/content/taxonomy";
import { pageMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/cn";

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

const stepLabels = { "bac-2": "Bac+2", "bac-3": "Bac+3", "bac-5": "Bac+5" } as const;

function Section({ id, index, title, children }: { id: string; index: number; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="sr-rise scroll-mt-28 border-t border-line py-12 first:border-t-0 first:pt-0">
      <div className="flex items-baseline gap-4">
        <span aria-hidden="true" className="font-serif text-[0.9375rem] text-gold tabular-nums">
          {String(index).padStart(2, "0")}
        </span>
        <h2 id={`${id}-t`} className="t-h3">
          {title}
        </h2>
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

/* Quatre manières d'afficher une liste, selon ce qu'elle contient. */

/** Ce que l'on apprend : des phrases, numérotées en grand. */
function Numbered({ items }: { items: string[] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {items.map((t, i) => (
        <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5">
          <span aria-hidden="true" className="font-serif text-[1.75rem] leading-none text-navy/25 tabular-nums">
            {i + 1}
          </span>
          <p className="text-[1.0625rem] leading-relaxed text-ink">{t}</p>
        </li>
      ))}
    </ol>
  );
}

/** Compétences et matières : des mots-clés, en pavés. */
function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="border border-line-strong bg-white px-3.5 py-2 text-[0.9375rem] text-navy">
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Débouchés : des métiers, composés en grand comme une affiche. */
function Careers({ items }: { items: string[] }) {
  const short = items.filter((t) => t.length <= 40);
  const long = items.filter((t) => t.length > 40);
  return (
    <div>
      {short.length > 0 && (
        <ul className="sr-stagger grid gap-x-8 sm:grid-cols-2">
          {short.map((t) => (
            <li key={t} className="flex items-baseline gap-3 border-b border-line py-3">
              <span aria-hidden="true" className="h-[0.8em] w-[2px] shrink-0 skew-x-[-22deg] bg-gold" />
              <span className="font-serif text-[clamp(1.25rem,1.05rem+0.6vw,1.6rem)] leading-tight text-navy">{t}</span>
            </li>
          ))}
        </ul>
      )}
      {long.length > 0 && (
        <ul className="mt-5 space-y-2 text-ink">
          {long.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Admission : des étapes ou des cas, dans des encadrés. */
function Cases({ items }: { items: string[] }) {
  return (
    <ol className={cn("grid gap-px bg-line", items.length > 1 && "md:grid-cols-2")}>
      {items.map((t, i) => (
        <li key={t} className="bg-mist p-5">
          <span className="t-kicker text-ink-muted">Cas {i + 1}</span>
          <p className="mt-2 text-ink">{t}</p>
        </li>
      ))}
    </ol>
  );
}

/** Où se place la formation, d'où l'on y arrive et où elle mène (sources : fiches officielles). */
function Route({ p, from, to }: { p: Program; from: Program[]; to: Program[] }) {
  const reached = p.level ? levelIds.indexOf(p.level) : -1;
  return (
    <section aria-labelledby="parcours" className="border-b border-line bg-mist">
      <div className="wrap grid gap-10 py-10 md:py-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <h2 id="parcours" className="t-kicker text-navy">
            Sa place dans le cursus
          </h2>
          {p.level ? (
            <ol className="mt-5 flex items-end gap-1.5" aria-label="Niveaux">
              {levelIds.map((id, i) => (
                <li key={id} className="flex flex-col items-start gap-2">
                  <span
                    aria-hidden="true"
                    className={cn("block w-14 sm:w-16", i < reached ? "bg-navy/80" : i === reached ? "bg-gold" : "bg-line-strong")}
                    style={{ height: `${(i + 1) * 14}px` }}
                  />
                  <span className={cn("text-[0.8125rem]", i === reached ? "font-semibold text-navy" : "text-ink-muted")}>
                    {stepLabels[id]}
                    {i === reached && <span className="sr-only"> (niveau de cette formation)</span>}
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-4 text-[0.9375rem] text-ink-muted">Niveau non documenté par une source officielle.</p>
          )}
        </div>
        {from.length === 0 && to.length === 0 ? (
          <p className="max-w-[52ch] text-[0.9375rem] text-ink-muted lg:col-span-7 lg:col-start-6">
            Aucune passerelle avec une autre formation du département n&apos;est documentée à ce jour. Les poursuites
            d&apos;études connues figurent plus bas dans la fiche.
          </p>
        ) : (
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center lg:col-span-8">
            <RouteGroup label="On y arrive depuis" items={from} />
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="hidden h-px w-10 bg-gold sm:block" />
              <span className="border border-navy bg-navy px-4 py-2 font-serif text-[1.5rem] text-white">{p.acronym}</span>
              <span aria-hidden="true" className="hidden h-px w-10 bg-gold sm:block" />
            </div>
            <RouteGroup label="Elle mène vers" items={to} />
          </div>
        )}
      </div>
    </section>
  );
}

function RouteGroup({ label, items }: { label: string; items: Program[] }) {
  if (items.length === 0) return <div className="hidden flex-1 sm:block" />;
  return (
    <div className="flex-1">
      <p className="text-[0.8125rem] text-ink-muted">{label}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {items.map((r) => (
          <li key={r.slug}>
            <Link
              href={`/formations/${r.slug}`}
              className="sweep inline-flex min-h-11 items-center gap-2 border border-navy px-3 font-serif text-[1.125rem] text-navy [--sweep-color:var(--bpg-primary)] hover:text-white"
            >
              {r.acronym}
              <span className="sr-only"> — {r.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProgramPage({ params }: PageProps<"/formations/[slug]">) {
  const { slug } = await params;
  const p = await getProgram(slug);
  if (!p) notFound();

  const all = await getPrograms();
  const recorded = await getCatalogueEntriesFor(p.slug);
  const related = p.related.map((s) => all.find((x) => x.slug === s)).filter((x) => x !== undefined);
  const to = p.leadsTo.map((s) => all.find((x) => x.slug === s)).filter((x) => x !== undefined);
  const from = all.filter((x) => x.leadsTo.includes(p.slug));
  const index = all.findIndex((x) => x.slug === p.slug);
  const prev = all[(index - 1 + all.length) % all.length];
  const next = all[(index + 1) % all.length];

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
    { id: "apprendre", title: "Ce que l'on apprend", items: p.learn, view: Numbered },
    { id: "competences", title: "Compétences développées", items: p.skills, view: Chips },
    { id: "domaines", title: "Domaines étudiés", items: p.subjects, view: Chips },
    { id: "debouches", title: "Débouchés possibles", items: p.careers, view: Careers },
    { id: "poursuites", title: "Poursuites d'études", items: p.furtherStudies, view: Numbered },
    { id: "admission", title: "Comment y accéder", items: p.admission, view: Cases },
  ].filter((s) => s.items.length > 0);

  const toc = [
    ...(p.classes.length > 0 ? [{ id: "classes", label: "Les classes cette année" }] : []),
    ...sections.map((s) => ({ id: s.id, label: s.title })),
  ];

  return (
    <article>
      <header className="relative overflow-hidden border-b border-line">
        <div className="pattern-diag-light absolute inset-y-0 right-0 hidden w-[38%] lg:block" aria-hidden="true" />
        {/* Le sigle, en contour géant, comme un filigrane qui dépasse du cadre. */}
        <p
          aria-hidden="true"
          className="outline-numeral sr-drift pointer-events-none absolute -right-[4vw] bottom-[-0.18em] hidden text-[clamp(8rem,4rem+14vw,18rem)] leading-none [--numeral-stroke:color-mix(in_srgb,var(--bpg-primary)_10%,transparent)] lg:block"
        >
          {p.acronym.split(" ")[0]}
        </p>
        <div className="wrap relative pt-8 pb-12 md:pb-16">
          <Breadcrumb items={[{ label: "Formations", href: "/formations" }, { label: p.acronym }]} />
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Kicker>{p.domains.map((d) => domains[d].short).join(" · ")}</Kicker>
              <ViewTransition name={`sigle-${p.slug}`} share="morph" default="none">
                <p className="mt-6 w-fit font-serif text-[clamp(3.5rem,2rem+7vw,7.5rem)] leading-[0.9] tracking-[-0.02em] text-navy" aria-hidden="true">
                  {p.acronym}
                </p>
              </ViewTransition>
              <span aria-hidden="true" className="ink-underline mt-4 block h-[3px] w-24 bg-gold" />
              <h1 className="mt-5 max-w-[30ch] font-sans text-[1.25rem] font-semibold leading-snug text-navy sm:text-[1.5rem]">
                <span className="sr-only">{p.acronym} — </span>
                {p.name}
              </h1>
              <p className="t-lead mt-6 max-w-[58ch] text-ink">{p.summary}</p>
            </div>
            <div className="relative flex flex-col gap-4 lg:col-span-4 lg:items-end lg:justify-end">
              <Tag tone={p.offer === "classes-actives" ? "neutral" : "muted"}>
                {p.offer === "classes-actives" ? "Classes en cours en 2026-2027" : "Ouverture 2026-2027 à confirmer"}
              </Tag>
              {p.officialUrl && (
                <a
                  href={p.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sweep inline-flex min-h-12 items-center gap-2 border border-navy bg-white px-5 text-[0.9375rem] font-semibold text-navy [--sweep-color:var(--bpg-primary)] hover:text-white"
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

      <Route p={p} from={from} to={to} />

      <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-8 xl:col-span-7">
          {p.classes.length > 0 && (
            <Section id="classes" index={1} title="Les classes cette année">
              <p className="text-ink-muted">D&apos;après le BPG, ces classes existent en 2026-2027 :</p>
              <ul className="mt-5 grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
                {p.classes.map((c) => (
                  <li key={c} className="bg-white px-4 py-4 font-serif text-[1.25rem] leading-tight text-navy">
                    {c}
                  </li>
                ))}
              </ul>
            </Section>
          )}
          {sections.map((s, i) => (
            <Section key={s.id} id={s.id} index={i + (p.classes.length > 0 ? 2 : 1)} title={s.title}>
              <s.view items={s.items} />
            </Section>
          ))}
          {sections.length === 0 && (
            <section className="border-l-2 border-gold bg-mist p-6 md:p-8">
              <h2 className="t-h3">Fiche en cours de documentation</h2>
              <p className="measure mt-4 text-ink">
                Nous n&apos;avons pas encore de source officielle à jour pour détailler le programme, les compétences et
                les débouchés de cette formation. Plutôt que de les inventer, nous les publierons dès qu&apos;ils seront
                vérifiés.
              </p>
              <p className="mt-4 text-[0.9375rem] text-ink">
                Tu as une information officielle ?{" "}
                <Link href="/contact" className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-2">
                  Écris-nous
                </Link>
                .
              </p>
            </section>
          )}
        </div>

        <aside className="hidden lg:col-span-3 lg:col-start-10 lg:block">
          <div className="sticky top-[calc(var(--header-height)+2rem)]">
            <PageToc items={toc} />
          </div>
        </aside>
      </div>

      {/* Le dossier : ce qu'il reste à vérifier, les rapprochements, les sources. */}
      <section aria-labelledby="dossier" className="border-t border-line bg-mist">
        <div className="wrap py-14 md:py-16">
          <h2 id="dossier" className="t-kicker text-navy">
            Le dossier de la fiche
          </h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {p.missing.length > 0 && (
              <div className="border-l-2 border-gold pl-5">
                <p className="flex items-center gap-2 font-semibold text-navy">
                  <Info aria-hidden="true" className="size-4" /> Encore à vérifier
                </p>
                <ul className="mt-3 space-y-1.5 text-[0.875rem] text-ink">
                  {p.missing.map((m) => (
                    <li key={m}>— {m}</li>
                  ))}
                </ul>
                <p className="mt-4 text-[0.875rem] text-ink-muted">
                  Tu as une information officielle ?{" "}
                  <Link href="/contact" className="text-navy underline decoration-gold underline-offset-2">
                    Écris-nous
                  </Link>
                  .
                </p>
              </div>
            )}

            {related.length > 0 && (
              <div>
                <p className="font-semibold text-navy">Formations proches</p>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/formations/${r.slug}`} className="group flex items-baseline gap-4 py-3">
                        <span className="w-24 shrink-0 font-serif text-[1.15rem] text-navy">{r.acronym}</span>
                        <span className="text-[0.8125rem] text-ink group-hover:text-navy group-hover:underline">{r.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {recorded.length > 0 && (
              <div>
                <p className="font-semibold text-navy">Dans le grand livre</p>
                <p className="mt-3 text-[0.9375rem] text-ink">
                  {recorded.length > 1
                    ? `Le recensement indépendant cite cette formation sous ${recorded.length} intitulés :`
                    : "Le recensement indépendant la cite sous cet intitulé :"}
                </p>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {recorded.map((e) => (
                    <li key={e.id}>
                      <Link href={`/formations/registre#${e.id}`} className="group flex items-baseline gap-4 py-3">
                        <span className="w-8 shrink-0 font-serif text-[1.05rem] text-navy tabular-nums">{String(e.number).padStart(2, "0")}</span>
                        <span className="text-[0.8125rem] text-ink group-hover:text-navy group-hover:underline">
                          {e.title}
                          {e.standing === "doublon" && <span className="text-ink-muted"> · doublon fusionné</span>}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <SourceNote sources={p.sources} />
          </div>
        </div>
      </section>

      {/* D'une fiche à l'autre, sans repasser par la liste. */}
      <nav aria-label="Autres formations" className="on-navy bg-navy text-white">
        <div className="wrap grid md:grid-cols-2">
          <Link
            href={`/formations/${prev.slug}`}
            className="row-sweep group flex flex-col gap-3 border-b border-white/15 py-10 md:border-r md:border-b-0 md:pr-10"
          >
            <span className="flex items-center gap-2 text-[0.8125rem] text-on-navy-muted">
              <ArrowLeft aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:-translate-x-1" /> Formation précédente
            </span>
            <span className="row-shift font-serif text-[clamp(2rem,1.4rem+2vw,3.25rem)] leading-none">{prev.acronym}</span>
            <span className="text-[0.875rem] text-on-navy-muted">{prev.name}</span>
          </Link>
          <Link href={`/formations/${next.slug}`} className="row-sweep group flex flex-col items-end gap-3 py-10 text-right md:pl-10">
            <span className="flex items-center gap-2 text-[0.8125rem] text-on-navy-muted">
              Formation suivante <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
            <span className="row-shift font-serif text-[clamp(2rem,1.4rem+2vw,3.25rem)] leading-none text-gold">{next.acronym}</span>
            <span className="text-[0.875rem] text-on-navy-muted">{next.name}</span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
