import { Curve } from "@/components/editorial/Curve";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getAlbums, getArticles, getCurrentMandate, getEvents, getProjects, isPastEvent } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { TextLink } from "@/components/ui/TextLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import { EventCard } from "@/components/editorial/EventCard";
import { ProjectCard } from "@/components/editorial/ProjectCard";
import { Media } from "@/components/editorial/Media";
import { UniverseIcon } from "@/components/editorial/UniverseIcon";
import { upcomingMonth } from "@/features/bpg/roadmap";
import { formatDate, formatMonth } from "@/lib/format";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Vie étudiante",
  description:
    "Actualités, agenda, projets étudiants et albums photo : la vie des gestionnaires de l'ESP au-delà des salles de cours.",
  path: "/vie-etudiante",
});

const rubrics = [
  { href: "/actualites", label: "Actualités", text: "Ce qui se passe au département et autour." },
  { href: "/evenements", label: "Agenda", text: "Les rendez-vous à venir, et ceux qui ont eu lieu." },
  { href: "/projets", label: "Ils entreprennent", text: "Les projets portés par des étudiants." },
  { href: "/galerie", label: "En images", text: "Les albums photo des événements." },
];

export default async function VieEtudiantePage() {
  const [articles, events, projects, albums, mandate] = await Promise.all([
    getArticles(),
    getEvents(),
    getProjects(),
    getAlbums(),
    getCurrentMandate(),
  ]);
  const [lead, ...others] = articles;
  const upcoming = events.filter((e) => !isPastEvent(e)).slice(0, 3);
  const next = upcomingMonth(mandate?.roadmap ?? []);

  return (
    <>
      {/* Bandeau de magazine */}
      <header className="on-navy relative overflow-hidden bg-navy text-white">
        <Curve className="curve-draw absolute -right-10 top-6 hidden h-[24rem] w-[30rem] opacity-80 [mask-image:linear-gradient(to_top,transparent,black_40%)] md:block" />
        <div className="wrap relative pt-8 pb-12 md:pb-16">
          <Breadcrumb items={[{ label: "Vie étudiante" }]} light />
          <div className="mt-12 flex flex-col justify-between gap-6 border-b border-white/20 pb-8 md:flex-row md:items-end">
            <h1 className="font-serif text-[clamp(3rem,1.6rem+6vw,7rem)] leading-[0.92] tracking-[-0.02em] text-white">
              Au-delà
              <br />
              <span className="relative inline-block italic text-gold">
                des salles.
                <span aria-hidden="true" className="ink-underline absolute -bottom-1 left-0 h-[0.06em] w-full bg-gold" />
              </span>
            </h1>
            <p className="max-w-[34ch] text-on-navy-muted">
              Le magazine des gestionnaires : ce qu&apos;on organise, ce qu&apos;on construit, ce qu&apos;on vit ensemble.
            </p>
          </div>
          <nav aria-label="Rubriques" className="mt-6">
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
              {rubrics.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="row-sweep group block py-2">
                    <span className="row-shift flex items-center gap-2 font-semibold text-white group-hover:text-gold">
                      {r.label}{" "}
                      <ArrowUpRight aria-hidden="true" className="size-4 text-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                    <span className="mt-1 block text-[0.8125rem] text-on-navy-muted">{r.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* À la une */}
      <section aria-labelledby="une" className="wrap py-16 md:py-24">
        <Kicker>À la une</Kicker>
        <h2 id="une" className="sr-only">
          À la une
        </h2>
        {lead ? (
          <div className="mt-8">
            <ArticleCard article={lead} lead headingLevel="h3" />
            {others.length > 0 && (
              <div className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
                {others.slice(0, 3).map((a) => (
                  <ArticleCard key={a.id} article={a} />
                ))}
              </div>
            )}
            <div className="mt-10">
              <TextLink href="/actualites">Toutes les actualités</TextLink>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <p className="t-h2 lg:col-span-7">
              Les premiers articles arrivent. <span className="italic">Écris le tien.</span>
            </p>
            <div className="lg:col-span-5">
              <EmptyState title="Aucun article publié pour l'instant.">
                La rédaction de Gestion 360 se met en place avec le BPG. Une idée de sujet, un événement à raconter, un
                parcours à partager ? Propose-le, il sera relu avant publication.
              </EmptyState>
              <div className="mt-6 pl-6">
                <TextLink href="/contact">Proposer un sujet</TextLink>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* À l'agenda */}
      <section aria-labelledby="agenda" className="border-y border-line bg-mist">
        <div className="wrap grid gap-10 py-16 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Kicker>À l&apos;agenda</Kicker>
            <h2 id="agenda" className="t-h2 mt-5">
              Les prochains rendez-vous
            </h2>
            <div className="mt-6">
              <TextLink href="/evenements">Tout l&apos;agenda</TextLink>
            </div>
          </div>
          <div className="lg:col-span-8">
            {upcoming.length > 0 ? (
              <div className="border-b border-line">
                {upcoming.map((e) => (
                  <EventCard key={e.id} event={e} />
                ))}
              </div>
            ) : next ? (
              <div className="bg-white p-7 md:p-10">
                <p className="text-[0.875rem] text-ink-muted">
                  Aucune date n&apos;est encore confirmée. Au programme prévisionnel du BPG pour{" "}
                  <strong className="font-semibold text-navy">{formatMonth(next.month)}</strong> :
                </p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {next.items.map((a) => (
                    <li key={a.id} className="flex items-start gap-3">
                      <UniverseIcon id={a.universe} className="mt-0.5 size-5 shrink-0 text-navy" />
                      <span className="font-serif text-[1.2rem] leading-snug text-navy">{a.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <EmptyState title="Aucun événement annoncé." />
            )}
          </div>
        </div>
      </section>

      {/* Ils entreprennent + En images : deux colonnes de largeurs différentes */}
      <section aria-label="Projets et photos" className="wrap grid gap-16 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Kicker>Ils entreprennent</Kicker>
          <h2 className="t-h2 mt-5">Projets étudiants</h2>
          <div className="mt-8">
            {projects.length > 0 ? (
              <div className="grid gap-10 sm:grid-cols-2">
                {projects.slice(0, 2).map((p, i) => (
                  <ProjectCard key={p.id} project={p} large={i === 0} />
                ))}
              </div>
            ) : (
              <EmptyState title="Aucun projet présenté pour le moment.">
                Le projet entrepreneuriat du BPG est prévu pour février 2027. Les équipes qui le souhaitent pourront
                présenter leur projet ici, avec leur accord.
              </EmptyState>
            )}
            <div className="mt-8">
              <TextLink href="/projets">Voir les projets</TextLink>
            </div>
          </div>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <Kicker>En images</Kicker>
          <h2 className="t-h2 mt-5">Albums</h2>
          <div className="mt-8">
            {albums.length > 0 ? (
              <ul className="space-y-8">
                {albums.slice(0, 2).map((a) => (
                  <li key={a.id}>
                    <Link href={`/galerie/${a.slug}`} className="group block">
                      <Media media={a.cover} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 30vw, 100vw" />
                      <span className="mt-3 block font-serif text-[1.25rem] text-navy group-hover:underline">{a.title}</span>
                      <span className="text-[0.8125rem] text-ink-muted">{formatDate(a.date)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState title="Pas encore d'album.">
                Les photos seront publiées après chaque événement, uniquement avec l&apos;accord des personnes
                photographiées.
              </EmptyState>
            )}
            <div className="mt-8">
              <TextLink href="/galerie">Ouvrir la galerie</TextLink>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
