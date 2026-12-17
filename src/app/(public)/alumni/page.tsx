import type { Metadata } from "next";
import { Lock } from "lucide-react";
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
                <p className="font-serif text-[1.4rem] leading-snug text-navy">Tu es passé par le département ?</p>
                <p className="mt-2 text-ink-muted">Ton parcours peut aider quelqu&apos;un à choisir le sien.</p>
                <div className="mt-5">
                  <TextLink href="/contact">Proposer mon portrait</TextLink>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Contribuer */}
      <section aria-labelledby="contribuer" className="border-y border-line bg-mist">
        <div className="wrap py-20 md:py-24">
          <Kicker>Contribuer</Kicker>
          <h2 id="contribuer" className="t-h2 mt-5 max-w-[22ch]">
            Trois façons de rester dans l&apos;histoire.
          </h2>
          <ol className="sr-stagger mt-12 grid gap-px bg-line-strong md:grid-cols-3">
            {contributions.map(([t, d], i) => (
              <li key={t} className="bg-mist p-7 md:p-8">
                <span className="outline-numeral block text-[5rem] [--numeral-stroke:var(--bpg-primary)]" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="t-h3 mt-4">{t}</h3>
                <p className="mt-3 text-[0.9375rem] text-ink-muted">{d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <ButtonLink href="/contact">Proposer une contribution</ButtonLink>
          </div>
        </div>
      </section>

      {/* Mentorat + rencontres + espace */}
      <section aria-label="À venir pour les Alumni" className="wrap grid gap-12 py-20 md:py-24 lg:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="t-h3">Mentorat</h2>
            <Tag tone="muted">Pas encore actif</Tag>
          </div>
          <p className="mt-4 text-ink-muted">
            Mettre en relation un étudiant et un ancien du même domaine. Le dispositif sera conçu avec les Alumni
            volontaires ; il n&apos;est pas encore ouvert.
          </p>
        </div>
        <div>
          <h2 className="t-h3">Rencontres</h2>
          <p className="mt-4 text-ink-muted">
            Conférences professionnelles, panels, Semaine des gestionnaires : les rendez-vous ouverts aux anciens
            seront signalés dans l&apos;agenda.
          </p>
          <div className="mt-4">
            <TextLink href="/evenements">Voir l&apos;agenda</TextLink>
          </div>
        </div>
        <div className="on-navy bg-navy p-7 text-white">
          <p className="flex items-center gap-2 text-gold">
            <Lock aria-hidden="true" className="size-4" /> <span className="t-kicker">Espace Alumni</span>
          </p>
          <p className="mt-4 font-serif text-[1.4rem] leading-snug">Mon réseau, mon parcours, mon héritage.</p>
          <p className="mt-3 text-[0.9375rem] text-on-navy-muted">En préparation. Aucun compte n&apos;est encore ouvert.</p>
          <div className="mt-6">
            <TextLink href="/connexion/alumni" light>
              En savoir plus
            </TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
