import Link from "next/link";
import type { Metadata } from "next";
import { getCurrentMandate, getMandates } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { TextLink } from "@/components/ui/TextLink";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ComingSoon } from "@/components/editorial/ComingSoon";
import { Diag } from "@/components/ui/Diag";
import { AnnualRoadmap } from "@/components/editorial/AnnualRoadmap";
import { Curve } from "@/components/editorial/Curve";
import { Media } from "@/components/editorial/Media";
import { roadmapStatusIds } from "@/lib/content/schema";
import { roadmapStatuses } from "@/content/taxonomy";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Le BPG — Bureau des Gestionnaires",
  description:
    "Le Bureau des Gestionnaires : son rôle, le mandat 2026-2027 « L'innovation dans la continuité », sa feuille de route et ses actions.",
  path: "/bpg",
});

/** Une phrase plutôt qu'un tableau de zéros : « 20 activités au programme, aucune encore confirmée. » */
function roadmapSummary(counts: readonly (readonly [string, number])[]) {
  const get = (id: string) => counts.find(([s]) => s === id)?.[1] ?? 0;
  const total = counts.reduce((t, [, n]) => t + n, 0);
  const done = get("realisee");
  const confirmed = get("confirmee") + done;
  const plural = (n: number, w: string) => `${n} ${w}${n > 1 ? "s" : ""}`;
  if (confirmed === 0) return `${plural(total, "activité")} au programme, aucune encore confirmée.`;
  if (done === 0) return `${plural(total, "activité")} au programme, dont ${confirmed} confirmée${confirmed > 1 ? "s" : ""}.`;
  return `${plural(total, "activité")} au programme, dont ${done} réalisée${done > 1 ? "s" : ""}.`;
}

export default async function BpgPage() {
  const [mandate, mandates] = await Promise.all([getCurrentMandate(), getMandates()]);
  const previous = mandates.filter((m) => !m.current);
  const counts = roadmapStatusIds.map((s) => [s, mandate?.roadmap.filter((a) => a.status === s).length ?? 0] as const);
  const members = mandate?.members.filter((m) => m.consent) ?? [];

  return (
    <>
      {/* Couverture de rapport */}
      <header className="on-navy relative overflow-hidden bg-navy text-white">
        <Curve className="curve-draw absolute -right-16 top-10 hidden h-[34rem] w-[34rem] opacity-70 md:block" />
        {mandate && (
          <span
            aria-hidden="true"
            className="outline-numeral absolute bottom-10 right-[4%] leading-[0.8] hidden text-[clamp(8rem,4rem+12vw,17rem)] [--numeral-stroke:color-mix(in_srgb,var(--bpg-accent)_34%,transparent)] lg:block"
          >
            {mandate.startYear}
          </span>
        )}
        <div className="pattern-diag absolute inset-y-0 left-0 w-24 opacity-40" aria-hidden="true" />
        <div className="wrap relative pt-8 pb-20 md:pb-28">
          <Breadcrumb items={[{ label: "Le BPG" }]} light />
          <div className="mt-16 max-w-[56rem]">
            <Kicker light>BPG — Bureau des Gestionnaires</Kicker>
            <h1 className="t-display mt-7 text-white">
              De l&apos;engagement{" "}
              <span className="relative inline-block italic text-gold">
                à l&apos;action.
                <span aria-hidden="true" className="ink-underline absolute -bottom-1 left-0 h-[0.07em] w-full bg-gold" />
              </span>
            </h1>
          </div>
          {mandate && (
            <dl className="mt-16 grid max-w-[56rem] gap-8 border-t border-white/20 pt-8 sm:grid-cols-3">
              <div>
                <dt className="t-kicker text-on-navy-muted">Mandat</dt>
                <dd className="mt-2 font-serif text-[1.6rem]">
                  {mandate.startYear}–{mandate.endYear}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="t-kicker text-on-navy-muted">Thème</dt>
                <dd className="mt-2 font-serif text-[1.6rem] italic text-gold">{mandate.theme}</dd>
              </div>
            </dl>
          )}
        </div>
      </header>

      {/* Raison d'être + engagement */}
      <section aria-labelledby="raison" className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker>Notre raison d&apos;être</Kicker>
          <h2 id="raison" className="t-h2 mt-6">
            Faire vivre la communauté, et la transmettre.
          </h2>
        </div>
        <div className="space-y-5 text-[1.0625rem] leading-relaxed lg:col-span-6 lg:col-start-7">
          <p>
            Le BPG réunit des étudiants du département Gestion qui s&apos;engagent, le temps d&apos;un mandat, pour
            leurs camarades : accueillir, accompagner vers l&apos;emploi, encourager l&apos;entrepreneuriat, organiser
            les moments qui font une promotion.
          </p>
          {mandate && <p className="text-ink">{mandate.intro}</p>}
        </div>
      </section>

      {/* Ceux qui s'engagent + nos équipes : un seul encart tant que rien n'est publié */}
      {members.length === 0 && (!mandate || mandate.commissions.length === 0) ? (
        <section aria-labelledby="equipe" className="border-y border-line bg-mist">
          <div className="wrap grid gap-10 py-16 md:py-20 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Kicker>Ceux qui s&apos;engagent</Kicker>
              <h2 id="equipe" className="t-h3 mt-5">
                L&apos;équipe du mandat
              </h2>
              <p className="mt-4 max-w-[34ch] text-[0.9375rem] text-ink-muted">
                Rien n&apos;est inventé : l&apos;équipe sera présentée telle que le bureau la transmettra.
              </p>
            </div>
            <div className="lg:col-span-8">
              <ComingSoon
                items={[
                  { label: "Les membres", text: "Noms, fonctions et photos, publiés avec l'accord de chacun." },
                  { label: "Les commissions", text: "Leurs missions, présentées dès leur confirmation par le bureau." },
                ]}
              />
            </div>
          </div>
        </section>
      ) : (
        <section aria-label="L'équipe du mandat" className="border-y border-line bg-mist">
          <div className="wrap grid gap-14 py-20 md:py-24 lg:grid-cols-2">
            <div>
              <Kicker>Ceux qui s&apos;engagent</Kicker>
              <h2 className="t-h3 mt-5">Les membres du bureau</h2>
              <div className="mt-8">
                {members.length > 0 ? (
                  <ul className="grid gap-6 sm:grid-cols-2">
                    {members.map((m) => (
                      <li key={m.id}>
                        {m.photo && <Media media={m.photo} ratio="aspect-square" sizes="25vw" className="mb-3" />}
                        <p className="font-semibold text-navy">{m.name}</p>
                        <p className="text-[0.875rem] text-ink-muted">{m.role}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <EmptyState title="Présentation de l'équipe à venir.">
                    Les noms, fonctions et photos des membres seront publiés une fois transmis par le BPG, avec
                    l&apos;accord de chacun.
                  </EmptyState>
                )}
              </div>
            </div>
            <div>
              <Kicker>Nos équipes</Kicker>
              <h2 className="t-h3 mt-5">Les commissions</h2>
              <div className="mt-8">
                {mandate && mandate.commissions.length > 0 ? (
                  <dl className="divide-y divide-line border-y border-line">
                    {mandate.commissions.map((c) => (
                      <div key={c.id} className="py-4">
                        <dt className="font-semibold text-navy">{c.name}</dt>
                        <dd className="mt-1 text-[0.9375rem] text-ink-muted">{c.mission}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <EmptyState title="Organisation en cours de documentation.">
                    Les commissions du mandat et leurs missions seront présentées dès leur confirmation.
                  </EmptyState>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Nos ambitions : feuille de route vivante */}
      {mandate && mandate.roadmap.length > 0 && (
        <section id="feuille-de-route" aria-labelledby="ambitions" className="scroll-mt-24">
          <div className="wrap py-20 md:py-28">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <Kicker>Nos ambitions</Kicker>
                <h2 id="ambitions" className="t-h1 mt-6">
                  {mandate.roadmapLabel ?? "Feuille de route"}
                </h2>
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                {mandate.roadmapNote && <p className="text-ink-muted">{mandate.roadmapNote}</p>}
                <p className="mt-6 border-t-2 border-navy pt-4 font-serif text-[1.35rem] leading-snug text-navy">
                  {roadmapSummary(counts)}
                </p>
                {counts.filter(([, n]) => n > 0).length > 1 && (
                <dl className="mt-3">
                  {counts.filter(([, n]) => n > 0).map(([s, n]) => (
                    <div key={s} className="flex items-baseline justify-between border-b border-line py-2">
                      <dt className="text-[0.8125rem] text-ink-muted">{roadmapStatuses[s]}</dt>
                      <dd className="font-serif text-[1.25rem] leading-none text-navy">{n}</dd>
                    </div>
                  ))}
                </dl>
                )}
              </div>
            </div>
            <div className="mt-14">
              <AnnualRoadmap activities={mandate.roadmap} />
            </div>
          </div>
        </section>
      )}

      {/* De la parole aux actes + héritage */}
      <section aria-label="Réalisations et héritage" className="on-navy bg-navy text-white">
        <div className="wrap grid gap-14 py-20 md:py-24 lg:grid-cols-2">
          <div>
            <Kicker light>De la parole aux actes</Kicker>
            <h2 className="t-h2 mt-6 text-white">Ce qui a été fait</h2>
            <div className="mt-8">
              {mandate && mandate.achievements.length > 0 ? (
                <ul className="space-y-4">
                  {mandate.achievements.map((a) => (
                    <li key={a} className="flex gap-3">
                      <Diag className="mt-1.5 shrink-0" /> {a}
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState light title="Le compteur démarre avec le mandat.">
                  Une activité ne sera inscrite ici qu&apos;une fois réellement réalisée, pas avant.
                </EmptyState>
              )}
            </div>
          </div>
          <div>
            <Kicker light>Notre héritage</Kicker>
            <h2 className="t-h2 mt-6 text-white">Les mandats</h2>
            {/* Le relais : ce qui précède (à documenter), le mandat en cours, celui qui suivra. */}
            <ol className="relative mt-10">
              <span aria-hidden="true" className="sr-unroll-y absolute bottom-3 left-[5px] top-3 w-px bg-gold/50" />
              {previous.length === 0 && (
                <li className="relative pb-8 pl-9">
                  <span aria-hidden="true" className="absolute left-0 top-1.5 size-[11px] border border-dashed border-white/50 bg-navy" />
                  <p className="t-kicker text-on-navy-muted">Avant</p>
                  <p className="mt-1 text-[0.9375rem] text-on-navy-muted">
                    Les mandats précédents, à mesure que leurs archives (thèmes, bureaux, réalisations) seront retrouvées
                    et vérifiées.
                  </p>
                </li>
              )}
              {mandates.map((m) => (
                <li key={m.id} className="relative pb-8 pl-9">
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-2 size-[11px] ${m.current ? "bg-gold" : "border border-gold bg-navy"}`}
                  />
                  <Link href={`/bpg/mandats/${m.slug}`} className="group block">
                    <span className="t-kicker block text-gold">{m.current ? "Mandat en cours" : "Mandat"}</span>
                    <span className="mt-1 block font-serif text-[1.75rem] leading-tight transition-colors group-hover:text-gold">
                      {m.label}
                    </span>
                    <span className="mt-1 block italic text-on-navy-muted">{m.theme}</span>
                  </Link>
                </li>
              ))}
              {mandate && (
                <li className="relative pl-9">
                  <span aria-hidden="true" className="absolute left-0 top-1.5 size-[11px] border border-dashed border-gold bg-navy" />
                  <p className="t-kicker text-on-navy-muted">Ensuite</p>
                  <p className="mt-1 font-serif text-[1.35rem] italic text-white">
                    {mandate.endYear}–{mandate.endYear + 1} : le prochain bureau reprendra le flambeau.
                  </p>
                  <p className="mt-1 text-[0.9375rem] text-on-navy-muted">Gestion 360 est conçu pour lui être transmis.</p>
                </li>
              )}
            </ol>
          </div>
        </div>
      </section>

      {/* Participer */}
      <section aria-labelledby="participer" className="wrap grid gap-8 py-20 md:grid-cols-12 md:items-center md:py-24">
        <div className="md:col-span-8">
          <Kicker>Participer</Kicker>
          <h2 id="participer" className="t-h2 mt-5">
            Une idée d&apos;activité, l&apos;envie de donner un coup de main ?
          </h2>
        </div>
        <div className="flex flex-col gap-4 md:col-span-4 md:items-end">
          <ButtonLink href="/contact">Écrire au BPG</ButtonLink>
          <TextLink href="/connexion/bpg">L&apos;espace BPG (en préparation)</TextLink>
        </div>
      </section>
    </>
  );
}
