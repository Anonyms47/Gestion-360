import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { getPortraits } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { ButtonLink } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { Tag } from "@/components/ui/Tag";
import { EmptyState } from "@/components/ui/EmptyState";
import { PortraitCard } from "@/components/editorial/PortraitCard";
import { Curve } from "@/components/editorial/Curve";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Alumni",
  description:
    "Anciens étudiants du département Gestion de l'ESP : témoigner, transmettre, garder le lien avec les nouvelles générations de gestionnaires.",
  path: "/alumni",
});

const contributions = [
  ["Raconter ton parcours", "Un portrait sur Gestion 360, avec ton accord, pour montrer aux étudiants où mène la gestion."],
  ["Intervenir", "Un atelier CV, une conférence, un panel : le programme 2027 du BPG en compte plusieurs."],
  ["Ouvrir une porte", "Un stage, une visite d'entreprise, un premier contact professionnel."],
] as const;

export default async function AlumniPage() {
  const portraits = await getPortraits("alumni");

  return (
    <>
      <header className="relative overflow-hidden">
        <div className="wrap pt-8 pb-16 md:pb-24">
          <Breadcrumb items={[{ label: "Alumni" }]} />
          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-10">
              <Kicker>Ceux qui ouvrent la voie</Kicker>
              <h1 className="t-h1 mt-7">
                Ton passage à l&apos;ESP est peut-être terminé.{" "}
                <span className="italic">Ton histoire avec les gestionnaires, elle, continue.</span>
              </h1>
            </div>
          </div>
          {/* Le fil des générations : un même trait relie les trois temps. Décoratif. */}
          <div aria-hidden="true" className="relative mt-14 md:mt-20">
            <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="curve-draw block h-16 w-full md:h-20">
              <path d="M0 70 C 300 70, 420 18, 640 22 S 1000 60, 1200 8" fill="none" stroke="#C9A35A" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <ol className="mt-4 grid gap-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-ink-muted md:grid-cols-3 md:gap-4">
              <li>Hier, étudiant</li>
              <li className="md:text-center">Aujourd&apos;hui, alumni</li>
              <li className="text-navy md:text-right">Demain, celui qui ouvre la voie</li>
            </ol>
          </div>
        </div>
      </header>

      {/* Le réseau et la transmission */}
      <section aria-labelledby="reseau" className="on-navy relative overflow-hidden bg-navy text-white">
        <Curve className="sr-curve absolute -right-24 bottom-0 h-full w-[34rem] opacity-60" />
        <div className="wrap relative grid gap-12 py-20 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Kicker light>Le réseau</Kicker>
            <h2 id="reseau" className="t-h2 mt-6 text-white">
              Une génération qui tend la main à la suivante.
            </h2>
          </div>
          <div className="space-y-5 text-on-navy-muted lg:col-span-6 lg:col-start-7">
            <p>
              Chaque année, des gestionnaires quittent le département pour un cabinet, une banque, une entreprise ou leur
              propre projet. Le lien se perd souvent, alors qu&apos;il vaut beaucoup pour ceux qui arrivent.
            </p>
            <p className="text-white">
              L&apos;espace Alumni de Gestion 360 veut retisser ce lien : retrouver sa promotion, partager des
              opportunités, et un jour accompagner un étudiant.
            </p>
          </div>
        </div>
      </section>

      {/* Histoires et portraits */}
      <section aria-labelledby="histoires" className="wrap py-20 md:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Kicker>Histoires Alumni</Kicker>
            <h2 id="histoires" className="t-h2 mt-5">
              Portraits
            </h2>
          </div>
          <p className="max-w-[44ch] text-[0.9375rem] text-ink-muted">
            Les portraits sont publiés uniquement avec l&apos;accord écrit des personnes. Aucune coordonnée personnelle
            n&apos;est affichée.
          </p>
        </div>
        <div className="mt-12">
          {portraits.length > 0 ? (
            <div className="grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {portraits.map((p) => (
                <PortraitCard key={p.id} portrait={p} />
              ))}
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <EmptyState title="Les premiers portraits sont en cours de collecte.">
                  Nous préférons attendre de vraies histoires, racontées par celles et ceux qui les ont vécues, plutôt
                  que de remplir cette page.
                </EmptyState>
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <p className="font-serif text-[clamp(1.75rem,1.3rem+1.6vw,2.4rem)] leading-tight text-navy">
                  Tu es passé par le département ?
                </p>
                <p className="mt-3 text-ink-muted">Ton parcours peut aider quelqu&apos;un à choisir le sien.</p>
                <div className="mt-7">
                  <ButtonLink href="/contact">Proposer mon portrait</ButtonLink>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Contribuer : titre en marge, liste numérotée verticale */}
      <section aria-labelledby="contribuer" className="border-y border-line bg-mist">
        <div className="wrap grid gap-10 py-20 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Kicker>Contribuer</Kicker>
              <h2 id="contribuer" className="t-h2 mt-5 max-w-[14ch]">
                Trois façons de rester dans l&apos;histoire.
              </h2>
              <div className="mt-8 hidden lg:block">
                <TextLink href="/contact">Proposer une contribution</TextLink>
              </div>
            </div>
          </div>
          <ol className="sr-stagger lg:col-span-7 lg:col-start-6">
            {contributions.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[4.5rem_1fr] items-start gap-6 border-t border-line-strong py-8 last:border-b sm:grid-cols-[7rem_1fr] sm:gap-10">
                <span className="outline-numeral block text-[5rem] leading-[0.8] sm:text-[7.5rem] [--numeral-stroke:var(--bpg-primary)]" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="pt-2">
                  <h3 className="font-serif text-[1.6rem] leading-tight text-navy sm:text-[2rem]">{t}</h3>
                  <p className="mt-3 max-w-[46ch] text-ink-muted">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="lg:hidden">
            <TextLink href="/contact">Proposer une contribution</TextLink>
          </div>
        </div>
      </section>

      {/* À venir : deux pistes, puis l'accès à l'espace en bande */}
      <section aria-labelledby="a-venir" className="wrap py-20 md:py-24">
        <h2 id="a-venir" className="t-kicker text-ink-muted">À venir pour les Alumni</h2>
        <dl className="mt-6 border-t border-navy">
          <div className="grid gap-3 border-b border-line py-7 md:grid-cols-[19rem_1fr_auto] md:items-baseline md:gap-10">
            <dt className="flex flex-wrap items-center gap-3">
              <span className="font-serif text-[1.75rem] text-navy">Mentorat</span>
              <Tag tone="muted" className="whitespace-nowrap">Pas encore actif</Tag>
            </dt>
            <dd className="max-w-[60ch] text-ink-muted">
              Mettre en relation un étudiant et un ancien du même domaine. Le dispositif sera conçu avec les Alumni
              volontaires ; il n&apos;est pas encore ouvert.
            </dd>
          </div>
          <div className="grid gap-3 border-b border-line py-7 md:grid-cols-[19rem_1fr_auto] md:items-baseline md:gap-10">
            <dt className="font-serif text-[1.75rem] text-navy">Rencontres</dt>
            <dd className="max-w-[60ch] text-ink-muted">
              Conférences professionnelles, panels, Semaine des gestionnaires : les rendez-vous ouverts aux anciens
              seront signalés dans l&apos;agenda.
            </dd>
            <dd>
              <TextLink href="/evenements">Voir l&apos;agenda</TextLink>
            </dd>
          </div>
        </dl>
        <Link
          href="/connexion/alumni"
          className="door group mt-12 flex flex-col gap-3 border border-navy px-6 py-6 sm:flex-row sm:items-center sm:justify-between md:px-8"
        >
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Lock aria-hidden="true" className="door-title size-4 text-gold" />
            <span className="door-title font-serif text-[1.35rem] text-navy">Espace Alumni</span>
            <span className="door-text basis-full text-[0.9375rem] italic text-ink-muted sm:basis-auto">Mon réseau, mon parcours, mon héritage.</span>
          </span>
          <span className="door-text inline-flex items-center gap-2 text-[0.875rem] font-semibold text-navy">
            En préparation · en savoir plus
            <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </section>
    </>
  );
}
