import Link from "next/link";
import type { Metadata } from "next";
import { getMilestones, getPrograms } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { Diag } from "@/components/ui/Diag";
import { TextLink } from "@/components/ui/TextLink";
import { SourceNote } from "@/components/ui/SourceNote";
import { Curve } from "@/components/editorial/Curve";
import { domains } from "@/content/taxonomy";
import type { DomainId } from "@/lib/content/schema";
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

/** Un verbe par domaine, tiré de sa description : la phrase remplace une grille de cartes. */
const metiers: [DomainId, string][] = [
  ["comptabilite-audit", "tenir et vérifier les comptes"],
  ["finance-banque", "financer et mesurer les risques"],
  ["ressources-humaines", "recruter et accompagner les équipes"],
  ["marketing-commerce", "vendre et faire grandir une offre"],
  ["management", "diriger et décider"],
  ["recherche", "étudier les organisations en profondeur"],
];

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
          <div className="self-end lg:col-span-3">
            {/* Les trois noms vérifiés : les deux premiers se barrent, le dernier reste. */}
            <p className="sr-only">Les trois noms successifs : ENSUT, ISG, puis département Gestion de l&apos;ESP.</p>
            <ul aria-hidden="true" className="mb-8 space-y-1 font-serif text-[2.25rem] leading-none tracking-[-0.01em]">
              <li className="relative w-fit text-ink-muted">
                ENSUT
                <span className="ink-underline absolute left-0 top-1/2 h-[2px] w-full bg-navy" />
              </li>
              <li className="relative w-fit text-ink-muted">
                ISG
                <span className="ink-underline absolute left-0 top-1/2 h-[2px] w-full bg-navy [animation-delay:650ms]" />
              </li>
              <li className="w-fit text-navy">
                ESP <span className="italic text-[0.55em] text-ink">· département Gestion</span>
                <span className="ink-underline mt-2 block h-[3px] w-full bg-gold [animation-delay:950ms]" />
              </li>
            </ul>
            <p className="t-lead text-ink">
              Former des gestionnaires : techniciens supérieurs, licenciés, cadres. Une histoire qui se poursuit avec
              chaque promotion.
            </p>
          </div>
        </div>
      </header>

      {/* Notre histoire : frise */}
      <section aria-labelledby="histoire" className="on-navy relative overflow-hidden bg-navy text-white">
        <Curve variant="arc" className="sr-curve absolute inset-x-0 bottom-0 h-48 w-full opacity-60" />
        <span
          aria-hidden="true"
          className="sr-drift outline-numeral absolute right-[2%] top-10 hidden text-[clamp(10rem,6rem+14vw,22rem)] [--numeral-stroke:color-mix(in_srgb,var(--bpg-accent)_20%,transparent)] md:block"
        >
          2005
        </span>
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

          <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-0">
            {/* Le fil de la frise se déroule au défilement */}
            <span aria-hidden="true" className="sr-unroll absolute left-0 right-10 top-[5px] hidden h-px bg-gold/60 md:block" />
            {milestones.map((m, i) => (
              <li key={m.id} className="sr-rise relative md:pr-10" style={{ animationRangeStart: `entry ${i * 10}%` }}>
                <div className="relative flex items-center gap-4">
                  <span
                    className={`block size-3 shrink-0 border border-gold bg-navy ${i === milestones.length - 1 ? "sr-fill" : ""}`}
                    aria-hidden="true"
                  />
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
          <p className="mt-12 max-w-[34ch] font-serif text-[clamp(1.6rem,1.1rem+2.2vw,2.75rem)] leading-[1.3] text-navy">
            Ici, on apprend à{" "}
            {metiers.map(([id, verb], i) => (
              <span key={id}>
                <Link
                  href={`/formations?domaine=${id}`}
                  className="italic underline decoration-gold decoration-2 underline-offset-[0.18em] transition-colors hover:text-gold"
                  title={domains[id].label}
                >
                  {verb}
                </Link>
                {i < metiers.length - 2 ? ", " : i === metiers.length - 2 ? " et à " : "."}
              </span>
            ))}
          </p>
          <p className="mt-8 max-w-[56ch] text-ink-muted">
            Six domaines, une même base : comprendre comment une organisation vit, décide et rend des comptes. Chaque mot
            ci-dessus ouvre les formations qui y mènent.
          </p>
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
          <ol className="sr-stagger lg:col-span-7 lg:col-start-6">
            {values.map(([t, d], i) => (
              <li key={t} className="grid gap-2 border-t border-line py-7 sm:grid-cols-[3rem_14rem_1fr] sm:gap-6">
                <span aria-hidden="true" className="font-serif text-[2rem] italic leading-none tabular-nums text-navy">0{i + 1}</span>
                <h3 className="font-serif text-[1.5rem] font-normal italic leading-tight text-navy">{t}</h3>
                <p className="text-ink">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Les générations et la suite : une seule bande de sortie */}
      <section aria-labelledby="generations" className="border-t border-line">
        <div className="wrap grid gap-10 py-16 md:py-20 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Kicker>Les générations</Kicker>
            <h2 id="generations" className="t-h2 mt-5 max-w-[20ch]">
              Des anciens qui reviennent, <span className="italic">des étudiants qui prennent le relais.</span>
            </h2>
          </div>
          <nav aria-label="La suite" className="lg:col-span-6 lg:col-start-7">
            <p className="t-kicker text-ink-muted">La suite</p>
            <ul className="mt-4 border-t border-navy">
              {[
                { href: "/formations", label: "Choisir une formation", text: "Du Bac+2 au Bac+5, par sigle ou par ambition." },
                { href: "/vie-etudiante", label: "Voir la vie hors des cours", text: "La saison 2027 du BPG, univers par univers." },
                { href: "/alumni", label: "Rejoindre les anciens", text: "Portraits, transmission, contribution." },
              ].map((l) => (
                <li key={l.href} className="border-b border-line">
                  <Link href={l.href} className="row-sweep group grid grid-cols-[1fr_auto] items-center gap-x-4 py-5">
                    <span className="row-shift">
                      <span className="block font-serif text-[1.375rem] leading-tight text-navy">{l.label}</span>
                      <span className="mt-1 block text-[0.9375rem] text-ink-muted">{l.text}</span>
                    </span>
                    <span aria-hidden="true" className="text-[1.25rem] text-navy transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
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
