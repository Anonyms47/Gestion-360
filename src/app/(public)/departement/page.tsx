import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getMilestones, getPrograms } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { Diag } from "@/components/ui/Diag";
import { TextLink } from "@/components/ui/TextLink";
import { SourceNote } from "@/components/ui/SourceNote";
import { Curve } from "@/components/editorial/Curve";
import { domains } from "@/content/taxonomy";
import { domainIds } from "@/lib/content/schema";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Le département Gestion",
  description:
    "De la subdivision Tertiaire de l'ENSUT au département Gestion de l'ESP depuis 2005 : l'histoire, les univers et la communauté des gestionnaires.",
  path: "/departement",
});

const values = [
  ["L'entraide", "On partage les cours, les bons plans de stage, les adresses de cabinets. Personne ne devrait réussir seul."],
  ["L'ambition", "Expertise comptable, banque, RH, création d'entreprise : les projets sont aussi variés que les parcours."],
  ["La professionnalisation", "Stages, ateliers CV, visites d'entreprise : le monde du travail entre tôt dans la formation."],
  ["La transmission", "Ce qu'une promotion apprend, la suivante en profite. C'est le sens même de Gestion 360."],
] as const;

export default async function DepartementPage() {
  const [milestones, programs] = await Promise.all([getMilestones(), getPrograms()]);
  const sources = Array.from(new Map(milestones.flatMap((m) => m.sources).map((s) => [s.label, s])).values());

  return (
    <>
      <header className="wrap pt-8 pb-16 md:pb-24">
        <Breadcrumb items={[{ label: "Département" }]} />
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <Kicker>Notre ADN</Kicker>
            <h1 className="t-display mt-7 text-navy">
              Un département qui a changé de nom,{" "}
              <span className="italic">jamais de vocation.</span>
            </h1>
          </div>
          <p className="t-lead self-end text-ink lg:col-span-3">
            Former des gestionnaires : techniciens supérieurs, licenciés, cadres. Une histoire qui se poursuit avec
            chaque promotion.
          </p>
        </div>
      </header>

      {/* Notre histoire : frise */}
      <section aria-labelledby="histoire" className="on-navy relative overflow-hidden bg-navy text-white">
        <Curve variant="arc" className="absolute inset-x-0 bottom-0 h-48 w-full opacity-60" />
        <div className="wrap relative py-20 md:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Kicker light>Notre histoire</Kicker>
              <h2 id="histoire" className="t-h1 mt-6 text-white">
                Trois étapes, <span className="italic text-gold">une continuité.</span>
              </h2>
            </div>
            <p className="max-w-[38ch] text-[0.9375rem] text-on-navy-muted">
              Seules les étapes vérifiées figurent ici. Les dates manquantes seront ajoutées quand une source les
              confirmera.
            </p>
          </div>

          <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-0">
            {milestones.map((m, i) => (
              <li key={m.id} className="relative md:pr-10">
                <div className="flex items-center gap-4">
                  <span className={`block size-3 shrink-0 ${i === milestones.length - 1 ? "bg-gold" : "border border-gold"}`} aria-hidden="true" />
                  <span className="hidden h-px flex-1 bg-white/25 md:block" aria-hidden="true" />
                </div>
                <p className="t-kicker mt-6 text-gold">{m.when}</p>
                <h3 className="mt-3 font-serif text-[1.75rem] leading-tight text-white">{m.title}</h3>
                <p className="mt-3 max-w-[36ch] text-[0.9375rem] text-on-navy-muted">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Qui nous sommes */}
      <section aria-labelledby="qui" className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker>Qui nous sommes</Kicker>
          <h2 id="qui" className="t-h2 mt-6">
            Du DUT au master, de jour comme de soir.
          </h2>
        </div>
        <div className="space-y-5 text-[1.0625rem] leading-relaxed lg:col-span-6 lg:col-start-7">
          <p>
            Les gestionnaires de l&apos;ESP ne se ressemblent pas. Certains arrivent juste après le bac, d&apos;autres
            reprennent leurs études en cours du soir après quelques années de travail, d&apos;autres encore suivent leur
            formation en ligne.
          </p>
          <p>
            Ce qui les relie : un même département, des cours exigeants, et l&apos;envie de faire de la gestion un
            métier. {programs.length} formations sont documentées sur Gestion 360, du premier cycle technologique aux
            masters.
          </p>
          <TextLink href="/formations">Parcourir les formations</TextLink>
        </div>
      </section>

      {/* Nos univers */}
      <section aria-labelledby="univers" className="border-y border-line bg-mist">
        <div className="wrap py-20 md:py-24">
          <Kicker>Nos univers</Kicker>
          <h2 id="univers" className="t-h2 mt-6 max-w-[20ch]">
            La gestion, ce sont plusieurs métiers.
          </h2>
          <ul className="mt-12 grid gap-px bg-line-strong sm:grid-cols-2 lg:grid-cols-3">
            {domainIds.map((id) => (
              <li key={id} className="bg-mist">
                <Link href={`/formations?domaine=${id}`} className="group flex h-full flex-col gap-3 p-7 transition-colors hover:bg-white">
                  <span className="flex items-start justify-between gap-4">
                    <span className="font-serif text-[1.4rem] leading-snug text-navy">{domains[id].label}</span>
                    <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 text-navy transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span className="text-[0.9375rem] text-ink-muted">{domains[id].text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ce qui nous rassemble */}
      <section aria-labelledby="rassemble" className="wrap py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Kicker>Ce qui nous rassemble</Kicker>
            <h2 id="rassemble" className="t-h2 mt-6">
              Quatre mots qu&apos;on entend souvent dans les couloirs.
            </h2>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {values.map(([t, d], i) => (
              <li key={t} className="grid gap-2 border-t border-line py-7 sm:grid-cols-[3rem_14rem_1fr] sm:gap-6">
                <span aria-hidden="true" className="text-[0.8125rem] font-semibold tabular-nums text-ink-muted">0{i + 1}</span>
                <h3 className="font-serif text-[1.5rem] font-normal italic leading-tight text-navy">{t}</h3>
                <p className="text-ink">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Les générations + la suite */}
      <section aria-labelledby="generations" className="border-t border-line">
        <div className="wrap grid gap-px py-0 md:grid-cols-2">
          <div className="py-16 md:pr-12">
            <Kicker>Les générations</Kicker>
            <h2 id="generations" className="t-h3 mt-5 max-w-[24ch]">
              Des anciens qui reviennent, des étudiants qui prennent le relais.
            </h2>
            <div className="mt-6">
              <TextLink href="/alumni">Découvrir l&apos;univers Alumni</TextLink>
            </div>
          </div>
          <div className="border-t border-line py-16 md:border-t-0 md:border-l md:pl-12">
            <Kicker>La suite</Kicker>
            <h2 className="t-h3 mt-5 max-w-[24ch]">Choisir une formation, ou voir ce qui se passe hors des cours.</h2>
            <div className="mt-6 flex flex-col gap-2">
              <TextLink href="/formations">Les formations</TextLink>
              <TextLink href="/vie-etudiante">La vie étudiante</TextLink>
            </div>
          </div>
        </div>
      </section>

      <aside className="wrap pb-16">
        <div className="flex items-start gap-3 border-t border-line pt-8">
          <Diag className="mt-1" />
          <SourceNote sources={sources} title="Sources de l'historique" />
        </div>
      </aside>
    </>
  );
}
