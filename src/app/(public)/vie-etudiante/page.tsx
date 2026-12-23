import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getAlbums, getArticles, getCurrentMandate, getEvents, getProjects, isPastEvent } from "@/lib/content/repository";
import { articleCategories } from "@/content/taxonomy";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { TextLink } from "@/components/ui/TextLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { ComingSoon } from "@/components/editorial/ComingSoon";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import { EventCard } from "@/components/editorial/EventCard";
import { ProjectCard } from "@/components/editorial/ProjectCard";
import { Media } from "@/components/editorial/Media";
import { SeasonBoard } from "@/features/vie-etudiante/SeasonBoard";
import { formatDate, monthName } from "@/lib/format";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Vie étudiante",
  description:
    "Actualités, agenda, projets étudiants et albums photo : la vie des gestionnaires de l'ESP au-delà des salles de cours.",
  path: "/vie-etudiante",
});

/** Ce que chaque rubrique accueille : une invitation à écrire, pas un contenu. */
const pitches: { id: keyof typeof articleCategories; text: string }[] = [
  { id: "actualites", text: "Une annonce, une décision, une rencontre qui concerne les gestionnaires." },
  { id: "coulisses", text: "Comment s'organise une soirée, un tournoi, une semaine des gestionnaires." },
  { id: "talents", text: "Un concours gagné, un stage marquant, une prise de parole remarquée." },
  { id: "ils-entreprennent", text: "Un projet lancé, une idée testée, une équipe qui se forme." },
  { id: "retour-sur", text: "Le récit d'un événement passé, avec ses photos et leurs légendes." },
];

const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`;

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
  const season = mandate?.roadmap ?? [];
  const first = season[0];
  const last = season[season.length - 1];
  const seasonMonths = [...new Set(season.map((a) => a.month))].sort();
  const firstMonth = seasonMonths[0] ?? "";
  const lastMonth = seasonMonths[seasonMonths.length - 1] ?? "";
  const universeCount = new Set(season.map((a) => a.universe)).size;

  const sommaire = [
    {
      href: "/actualites",
      label: "Actualités",
      state: articles.length > 0 ? plural(articles.length, "article", "articles") : "Premier article à écrire",
    },
    {
      href: "/evenements",
      label: "Agenda",
      state: upcoming.length > 0 ? plural(upcoming.length, "date confirmée", "dates confirmées") : "Dates à confirmer",
    },
    {
      href: "/projets",
      label: "Ils entreprennent",
      state: projects.length > 0 ? plural(projects.length, "projet", "projets") : "Projets à venir",
    },
    {
      href: "/galerie",
      label: "En images",
      state: albums.length > 0 ? plural(albums.length, "album", "albums") : "Albums à venir",
    },
  ];

  return (
    <>
      {/* Couverture du magazine ------------------------------------------ */}
      <header className="on-navy relative overflow-hidden bg-navy text-white">
        <div className="pattern-diag absolute inset-y-0 left-0 w-1/4 opacity-30" aria-hidden="true" />
        <div className="wrap relative pt-8">
          <Breadcrumb items={[{ label: "Vie étudiante" }]} light />
          <div className="mt-8 flex items-center justify-between gap-4 border-y border-white/20 py-2.5 text-[0.75rem] font-semibold tracking-[0.14em] uppercase">
            <span className="text-gold">
              Le magazine<span className="hidden sm:inline"> des gestionnaires</span>
            </span>
            <span className="whitespace-nowrap text-on-navy-muted">Saison 2026-2027</span>
          </div>

          <div className="grid gap-10 pt-10 pb-12 lg:grid-cols-12 lg:gap-0 lg:pt-14 lg:pb-16">
            <div className="relative z-10 lg:col-span-7 lg:pr-12">
              <h1 className="font-serif text-[clamp(3.4rem,1.4rem+8vw,8.5rem)] leading-[0.88] tracking-[-0.025em] text-white">
                <span className="block">Au-delà</span>
                <span className="relative inline-block italic text-gold">
                  des salles.
                  <span aria-hidden="true" className="ink-underline absolute -bottom-1 left-0 h-[0.05em] w-full bg-gold" />
                </span>
              </h1>
              <p className="mt-8 max-w-[38ch] text-[1.0625rem] text-on-navy-muted">
                Ce qu&apos;on organise, ce qu&apos;on construit, ce qu&apos;on vit ensemble quand le cours est fini.
              </p>

              {/* Titres de couverture : chacun mène à sa page du magazine */}
              <ul className="mt-10 border-t border-white/20">
                {season.length > 0 && (
                  <li className="border-b border-white/20">
                    <a
                      href="#saison"
                      className="row-sweep group flex items-baseline gap-4 py-4 [--row-sweep-color:color-mix(in_srgb,white_7%,transparent)]"
                    >
                      <span className="w-[3.2rem] shrink-0 font-serif text-[2.6rem] leading-none tabular-nums text-gold">
                        {season.length}
                      </span>
                      <span className="row-shift text-[0.95rem] text-white">
                        rendez-vous au programme 2027, de « {first?.title} » au « {last?.title} »
                      </span>
                    </a>
                  </li>
                )}
                <li className="border-b border-white/20">
                  <a
                    href="#ecrire"
                    className="row-sweep group flex items-baseline gap-4 py-4 [--row-sweep-color:color-mix(in_srgb,white_7%,transparent)]"
                  >
                    <span aria-hidden="true" className="w-[3.2rem] shrink-0 font-serif text-[2.6rem] leading-none text-gold">
                      /
                    </span>
                    <span className="row-shift text-[0.95rem] text-white">
                      {lead ? "À la une cette saison" : "Une rubrique t'attend : propose ton premier sujet"}
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Couverture typographique : la saison en grand, entamée par le trait diagonal de la charte */}
            <div className="cover-type relative flex flex-col justify-end overflow-hidden border-t border-white/20 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
              <span aria-hidden="true" className="stroke-grow absolute top-0 right-6 hidden h-40 w-[3px] -skew-x-[22deg] bg-gold lg:block" />
              <span aria-hidden="true" className="stroke-grow absolute top-6 right-12 hidden h-28 w-px -skew-x-[22deg] bg-gold/50 [animation-delay:120ms] lg:block" />
              <p className="t-kicker relative text-gold">La saison</p>
              <p aria-hidden="true" className="outline-numeral relative mt-4 text-[clamp(6rem,3rem+12vw,11.5rem)] [--numeral-stroke:color-mix(in_srgb,white_55%,transparent)]">
                2027
              </p>
              {universeCount > 0 && (
                <p className="relative mt-10 max-w-[30ch] font-serif text-[1.35rem] leading-snug text-white">
                  {universeCount} univers, de {monthName(firstMonth)} à {monthName(lastMonth)}.
                </p>
              )}
              <p className="relative mt-3 text-[0.875rem] text-on-navy-muted">Programme prévisionnel du BPG, mandat 2026-2027.</p>
            </div>
          </div>
        </div>

        {/* Sommaire : quatre rubriques, et ce qu'elles contiennent aujourd'hui */}
        <nav aria-label="Sommaire du magazine" className="relative border-t border-white/20">
          <ol className="wrap grid sm:grid-cols-2 lg:grid-cols-4">
            {sommaire.map((r, i) => (
              <li
                key={r.href}
                className="border-b border-white/15 last:border-b-0 sm:[&:nth-child(-n+2)]:border-b sm:odd:border-r lg:border-r lg:border-b-0 lg:[&:nth-child(-n+2)]:border-b-0 lg:last:border-r-0"
              >
                <Link
                  href={r.href}
                  className="row-sweep group flex items-start gap-4 py-6 sm:px-5 [--row-sweep-color:color-mix(in_srgb,white_7%,transparent)]"
                >
                  <span className="pt-1.5 text-[0.8125rem] font-semibold tabular-nums text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="row-shift min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-serif text-[1.45rem] leading-tight text-white group-hover:text-gold">
                      {r.label}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 text-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                    <span className="mt-1 block text-[0.8125rem] text-on-navy-muted">{r.state}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </header>

      {/* À la une, ou la page blanche ------------------------------------ */}
      <section id="ecrire" aria-labelledby="une" className="wrap scroll-mt-24 py-16 md:py-24">
        {lead ? (
          <>
            <Kicker>À la une</Kicker>
            <h2 id="une" className="sr-only">
              À la une
            </h2>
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
          </>
        ) : (
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Kicker>À la une</Kicker>
              <h2 id="une" className="t-h1 mt-6 text-navy">
                Cette page attend <span className="italic">ton premier article.</span>
              </h2>
              <p className="mt-6 max-w-[42ch] text-ink">
                Rien n&apos;est encore publié : la rédaction se met en place avec le BPG. Chaque texte est relu avant
                publication, et chaque personne citée ou photographiée donne son accord.
              </p>
              <div className="mt-8">
                <TextLink href="/contact">Proposer un sujet</TextLink>
              </div>
            </div>
            {/* Le chemin de fer du magazine : les rubriques à remplir */}
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="t-kicker text-ink-muted">Le chemin de fer · rubriques à écrire</p>
              <ol className="mt-5">
                {pitches.map((p, i) => (
                  <li key={p.id} className="sr-rise grid grid-cols-[2.5rem_1fr] gap-4 border-t border-line py-5 last:border-b">
                    <span className="pt-1.5 text-[0.8125rem] font-semibold tabular-nums text-navy">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block font-serif text-[1.45rem] leading-tight text-navy">{articleCategories[p.id]}</span>
                      <span className="mt-1.5 block text-[0.9375rem] text-ink-muted">{p.text}</span>
                      <span aria-hidden="true" className="pitch-rule mt-4 block h-px w-full" />
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </section>

      {/* La saison, mois par mois ----------------------------------------- */}
      {season.length > 0 && (
        <section id="saison" aria-labelledby="saison-title" className="scroll-mt-24 border-y border-line bg-mist">
          <div className="wrap py-16 md:py-24">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <Kicker>La saison</Kicker>
                <h2 id="saison-title" className="t-h1 mt-6 text-navy">
                  Six mois, <span className="italic">six univers.</span>
                </h2>
              </div>
              <p className="max-w-[46ch] text-ink lg:col-span-5">
                Le programme prévisionnel 2027 du BPG. Choisis un univers pour voir où tombent ses rendez-vous. Les dates
                précises paraîtront dans l&apos;agenda dès qu&apos;elles seront confirmées.
              </p>
            </div>
            <div className="mt-12">
              <SeasonBoard activities={season} />
            </div>
            <div className="mt-10">
              <TextLink href="/bpg#feuille-de-route">La feuille de route du BPG</TextLink>
            </div>
          </div>
        </section>
      )}

      {upcoming.length === 0 && projects.length === 0 && albums.length === 0 ? (
        /* Trois rubriques encore vides : un seul bloc, pas trois états vides à la suite. */
        <section aria-labelledby="bientot" className="wrap grid gap-10 py-16 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="bientot" className="font-serif text-[clamp(1.9rem,1.4rem+1.8vw,2.6rem)] leading-tight text-navy">
              Ce qui arrive <span className="italic">bientôt.</span>
            </h2>
            <p className="mt-4 max-w-[34ch] text-[0.9375rem] text-ink-muted">
              Rien n&apos;est publié avant d&apos;être confirmé, réalisé ou autorisé. Ces rubriques se rempliront au fil
              de la saison.
            </p>
          </div>
          <div className="lg:col-span-8">
            <ComingSoon
              items={[
                {
                  label: "L'agenda",
                  text: "Les rendez-vous du programme 2027, avec leur date, leur lieu et leurs modalités, dès leur confirmation.",
                  href: "/evenements",
                  linkLabel: "Agenda",
                },
                {
                  label: "Les projets",
                  text: "Les équipes du projet entrepreneuriat, prévu en février 2027, présentées avec leur accord.",
                  href: "/projets",
                  linkLabel: "Projets",
                },
                {
                  label: "Les albums",
                  text: "Les photos de chaque activité, publiées avec l'accord des personnes photographiées.",
                  href: "/galerie",
                  linkLabel: "Galerie",
                },
              ]}
            />
          </div>
        </section>
      ) : (
        <>
        {/* À l'agenda --------------------------------------------------------- */}
        <section aria-labelledby="agenda" className="wrap grid gap-10 py-16 md:py-20 lg:grid-cols-12">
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
            ) : (
              <EmptyState title="Aucune date confirmée pour l'instant.">
                Les rendez-vous du programme 2027 apparaîtront ici avec leur date, leur lieu et leurs modalités, dès que le
                BPG les aura confirmés.
              </EmptyState>
            )}
          </div>
        </section>

        {/* Ils entreprennent + En images : deux colonnes de largeurs différentes */}
        <section aria-label="Projets et photos" className="border-t border-line">
          <div className="wrap grid gap-16 py-16 md:py-24 lg:grid-cols-12">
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
          </div>
        </section>
        </>
      )}
    </>
  );
}
