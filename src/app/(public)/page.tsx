import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import campusPhoto from "@/assets/campus-esp.webp";
import { ButtonLink } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { Kicker } from "@/components/ui/Kicker";
import { Diag } from "@/components/ui/Diag";
import { Tag } from "@/components/ui/Tag";
import { Curve } from "@/components/editorial/Curve";
import { CurveEdge } from "@/components/editorial/CurveEdge";
import { ChapterRail, type Chapter } from "@/components/editorial/ChapterRail";
import { DomainPicker, type DomainEntry } from "@/features/formations/DomainPicker";
import { UniverseIcon } from "@/components/editorial/UniverseIcon";
import {
  getAlbums,
  getArticles,
  getCurrentMandate,
  getEvents,
  getPortraits,
  getPrograms,
  getProjects,
} from "@/lib/content/repository";
import { domains, universes } from "@/content/taxonomy";
import { domainIds } from "@/lib/content/schema";
import { groupByUniverse, upcomingMonth } from "@/features/bpg/roadmap";
import { capitalize, formatDate, formatMonth, monthName } from "@/lib/format";
import { spaces } from "@/lib/navigation";
import { JsonLd } from "@/lib/seo/JsonLd";
import { SITE_URL } from "@/lib/seo/metadata";

export default async function HomePage() {
  const [programs, mandate, articles, events, projects, albums, portraits] = await Promise.all([
    getPrograms(),
    getCurrentMandate(),
    getArticles(),
    getEvents(),
    getProjects(),
    getAlbums(),
    getPortraits(),
  ]);

  const roadmap = mandate?.roadmap ?? [];
  const next = upcomingMonth(roadmap);
  const byUniverse = groupByUniverse(roadmap);
  const universeIndex = [...byUniverse.entries()]
    .map(([id, items]) => {
      const months = [...new Set(items.map((a) => a.month))].sort();
      const first = monthName(months[0]);
      const last = monthName(months[months.length - 1]);
      const span = months.length === 1 ? `En ${first}` : `${/^[aeiouy]/i.test(first) ? "D'" : "De "}${first} à ${last}`;
      return { id, count: items.length, span };
    })
    .sort((x, y) => y.count - x.count);
  const leadArticle = articles[0];
  const nextEvent = events.find((e) => e.eventStatus !== "termine" && e.eventStatus !== "annule");
  const featuredPortrait = portraits[0];
  const latestAlbum = albums[0];
  const latestProject = projects[0];
  const domainEntries: DomainEntry[] = domainIds
    .map((id) => ({
      id,
      label: domains[id].label,
      text: domains[id].text,
      programs: programs.filter((p) => p.domains.includes(id)).map((p) => ({ slug: p.slug, acronym: p.acronym })),
    }))
    .filter((d) => d.programs.length > 0);

  const chapters: Chapter[] = [
    { id: "en-ce-moment", label: "En ce moment" },
    { id: "adn", label: "Notre ADN" },
    { id: "trouve-ta-voie", label: "Trouve ta voie", dark: true },
    { id: "au-dela-des-salles", label: "Au-delà des salles" },
    ...(featuredPortrait ? [{ id: "visage", label: "Un visage" }] : []),
    { id: "generations", label: "Les générations", dark: true },
    { id: "bpg-en-action", label: "Le BPG en action" },
    { id: "ton-espace", label: "Ton espace" },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Gestion 360",
          url: SITE_URL,
          inLanguage: "fr",
          publisher: { "@type": "Organization", name: "BPG — Bureau des Gestionnaires" },
          potentialAction: {
            "@type": "SearchAction",
            target: `${SITE_URL}/recherche?q={q}`,
            "query-input": "required name=q",
          },
        }}
      />

      <ChapterRail chapters={chapters} />

      {/* 1 — HERO ------------------------------------------------------- */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden">
        <div className="wrap grid gap-0 lg:grid-cols-12">
          <div className="relative z-10 pt-12 pb-12 sm:pt-16 lg:col-span-7 lg:pt-24 lg:pb-24 lg:pr-24">
            <Kicker>Gestion 360 · Département Gestion de l&apos;ESP</Kicker>
            <h1 id="hero-title" className="t-display mt-7 text-navy">
              On n&apos;apprend pas seulement la gestion.
              <span className="mt-2 block italic text-navy">
                On apprend à construire{" "}
                <span className="relative inline-block whitespace-nowrap">
                  demain.
                  <span aria-hidden="true" className="ink-underline absolute -bottom-1 left-0 h-[0.09em] w-full bg-gold" />
                </span>
              </span>
            </h1>
            <p className="t-lead mt-8 max-w-[40ch] text-ink">
              Découvre les formations, les étudiants, les projets et les générations qui font vivre la communauté des
              gestionnaires de l&apos;ESP.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/formations">Découvrir les formations</ButtonLink>
              <ButtonLink href="/connexion" variant="outline">
                Accéder à mon espace
              </ButtonLink>
            </div>
          </div>

          {/* La photo du campus, posée sur l'aplat bleu nuit et cadrée par la courbe de la charte */}
          <figure className="hero-figure on-navy relative -mx-[clamp(1.125rem,0.6rem+2.6vw,3rem)] bg-navy text-white lg:col-span-5 lg:mx-0 lg:-mr-[max(clamp(1.125rem,0.6rem+2.6vw,3rem),calc((100vw-82rem)/2+clamp(1.125rem,0.6rem+2.6vw,3rem)))] lg:flex lg:flex-col lg:justify-center lg:py-16 lg:pr-[max(clamp(1.125rem,0.6rem+2.6vw,3rem),calc((100vw-82rem)/2+clamp(1.125rem,0.6rem+2.6vw,3rem)))]">
            <div className="pattern-diag absolute inset-y-0 right-0 hidden w-1/3 opacity-40 lg:block" aria-hidden="true" />
            <span aria-hidden="true" className="stroke-grow absolute right-[18%] top-0 hidden h-24 w-[3px] bg-gold lg:block" />
            <span aria-hidden="true" className="stroke-grow absolute right-[calc(18%+1.25rem)] top-0 hidden h-14 w-px bg-gold/60 [animation-delay:120ms] lg:block" />

            <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/10] lg:-ml-16 lg:aspect-[4/3]">
              <div className="hero-photo absolute inset-0">
                <Image
                  src={campusPhoto}
                  alt="Un bâtiment blanc à galeries du campus de l'ESP, entre palmiers et massifs fleuris."
                  fill
                  preload
                  placeholder="blur"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-[58%_50%]"
                />
              </div>
              {/* Le trait diagonal de la charte traverse la photo une fois, au chargement */}
              <span aria-hidden="true" className="hero-sweep pointer-events-none absolute inset-y-[-10%] left-0 w-[14%] bg-gold/85" />
              <Curve variant="frame" className="absolute -bottom-px left-0 h-[44%] w-[76%]" />
            </div>
            <figcaption className="relative flex items-center gap-3 px-[clamp(1.125rem,0.6rem+2.6vw,3rem)] pt-4 text-[0.75rem] font-medium tracking-[0.12em] text-on-navy-muted uppercase lg:pl-10 lg:pr-0">
              <span aria-hidden="true" className="h-px w-6 bg-gold" />
              Campus de l&apos;ESP, Dakar
            </figcaption>

            <div className="relative px-[clamp(1.125rem,0.6rem+2.6vw,3rem)] pt-8 pb-10 lg:pr-0 lg:pl-10 lg:pt-10 lg:pb-0">
              <p className="t-kicker text-gold">Depuis août 2005</p>
              <p className="mt-3 max-w-[26ch] font-serif text-[1.3rem] leading-snug">
                Le département Gestion de l&apos;École Supérieure Polytechnique de Dakar.
              </p>
              <div className="mt-6 border-t border-white/20 pt-5">
                <p className="t-kicker text-on-navy-muted">{mandate?.label ?? "Mandat en cours"} · BPG</p>
                <p className="mt-2 font-serif text-[1.7rem] italic leading-tight text-gold">
                  {mandate?.theme ?? "L'innovation dans la continuité."}
                </p>
              </div>
            </div>
          </figure>
        </div>
      </section>

      {/* 2 — LE CAMPUS EN CE MOMENT ------------------------------------ */}
      <section id="en-ce-moment" aria-labelledby="now-title" className="border-y border-line bg-mist">
        <div className="wrap grid gap-10 py-16 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Kicker>Le campus en ce moment</Kicker>
            <h2 id="now-title" className="t-h2 mt-5">
              Ce qui se prépare chez les gestionnaires
            </h2>
            <p className="mt-5 max-w-[38ch] text-ink-muted">
              Les rendez-vous ci-contre viennent du programme du BPG. Tant que leurs dates ne sont pas fixées, nous les
              présentons comme prévisionnels.
            </p>
          </div>

          <div className="sr-rise grid gap-px bg-line lg:col-span-8 lg:grid-cols-5">
            {leadArticle ? (
              <Link href={`/actualites/${leadArticle.slug}`} className="group bg-white p-8 lg:col-span-3">
                <Tag>À la une</Tag>
                <p className="t-h3 mt-5 group-hover:underline group-hover:decoration-gold group-hover:decoration-2">{leadArticle.title}</p>
                <p className="mt-3 text-ink-muted">{leadArticle.excerpt}</p>
                <p className="mt-6 text-[0.8125rem] text-ink-muted">{formatDate(leadArticle.publishedAt)}</p>
              </Link>
            ) : next ? (
              <div className="bg-white p-8 lg:col-span-3">
                <div className="flex items-center gap-3">
                  <Tag>Prévisionnel</Tag>
                  <span className="text-[0.8125rem] text-ink-muted">Programme du BPG</span>
                </div>
                <p className="mt-6 font-serif text-[3rem] leading-none text-navy sm:text-[3.75rem]">{capitalize(formatMonth(next.month))}</p>
                <ul className="mt-8 divide-y divide-line border-y border-line">
                  {next.items.map((a) => (
                    <li key={a.id} className="flex items-center gap-4 py-3.5">
                      <UniverseIcon id={a.universe} className="size-5 shrink-0 text-navy" />
                      <span className="font-medium">{a.title}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <TextLink href="/bpg#feuille-de-route">Toute la feuille de route</TextLink>
                </div>
              </div>
            ) : null}

            <div className="grid gap-px bg-line lg:col-span-2">
              {nextEvent && (
                <Link href={`/evenements/${nextEvent.slug}`} className="group bg-white p-7">
                  <p className="t-kicker text-ink-muted">Prochain événement</p>
                  <p className="mt-3 font-serif text-[1.35rem] leading-snug text-navy group-hover:underline group-hover:decoration-gold">{nextEvent.title}</p>
                  <p className="mt-2 text-[0.875rem] text-ink-muted">{nextEvent.date ? formatDate(nextEvent.date) : nextEvent.period}</p>
                </Link>
              )}
              {latestProject && (
                <Link href={`/projets/${latestProject.slug}`} className="group bg-white p-7">
                  <p className="t-kicker text-ink-muted">Projet étudiant</p>
                  <p className="mt-3 font-serif text-[1.35rem] leading-snug text-navy group-hover:underline group-hover:decoration-gold">{latestProject.name}</p>
                  <p className="mt-2 text-[0.875rem] text-ink-muted">{latestProject.tagline}</p>
                </Link>
              )}
              {latestAlbum && (
                <Link href={`/galerie/${latestAlbum.slug}`} className="group relative block min-h-48 overflow-hidden bg-navy">
                  <Image
                    src={latestAlbum.cover.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 100vw"
                    className="object-cover opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                    unoptimized={latestAlbum.cover.src.startsWith("data:")}
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-navy/85 p-5 text-white">
                    <span className="t-kicker block text-gold">Retour en images</span>
                    <span className="mt-1 block font-serif text-[1.2rem]">{latestAlbum.title}</span>
                  </span>
                </Link>
              )}
              {!nextEvent && !latestProject && !latestAlbum && (
                <div className="on-navy flex flex-col justify-between gap-8 bg-navy p-7 text-white">
                  <p className="font-serif text-[1.35rem] leading-snug">
                    Un événement à annoncer, un projet à montrer, des photos à partager ?
                  </p>
                  <TextLink href="/contact" light>
                    Écris à la rédaction
                  </TextLink>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3 — NOTRE ADN -------------------------------------------------- */}
      <section id="adn" aria-labelledby="adn-title" className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker>Notre ADN</Kicker>
          <h2 id="adn-title" className="t-h1 mt-6">
            Trois noms, <span className="italic">une même maison.</span>
          </h2>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ol className="relative">
            <span aria-hidden="true" className="sr-unroll-y absolute inset-y-0 left-0 w-px bg-line-strong" />
            {[
              ["Au départ", "La subdivision Tertiaire de l'ex-ENSUT."],
              ["Ensuite", "L'Institut Supérieur de Gestion, l'ISG."],
              ["Août 2005", "Le département Gestion de l'ESP, tel qu'on le connaît aujourd'hui."],
            ].map(([when, what], i) => (
              <li key={when} className="sr-rise relative pb-9 pl-8 last:pb-0">
                <span aria-hidden="true" className={`absolute -left-[4px] top-2 size-[9px] ${i === 2 ? "sr-fill border border-gold bg-gold" : "bg-navy"}`} />
                <p className="t-kicker text-ink-muted">{when}</p>
                <p className="mt-2 font-serif text-[1.4rem] leading-snug text-navy">{what}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-[52ch] text-ink">
            Comptabilité, finance, banque, ressources humaines, marketing, management : au fil des générations, le
            département a formé des gestionnaires pour tous ces métiers. Gestion 360 raconte leur histoire, et la tienne.
          </p>
          <div className="mt-6">
            <TextLink href="/departement">Découvrir le département</TextLink>
          </div>
        </div>
      </section>

      {/* 4 — TROUVE TA VOIE -------------------------------------------- */}
      <section id="trouve-ta-voie" aria-labelledby="voie-title" className="on-navy relative overflow-hidden bg-navy text-white">
        <div className="pattern-diag absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="wrap relative grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <DomainPicker
            entries={domainEntries}
            intro={
              <>
                <Kicker light>Trouve ta voie</Kicker>
                <h2 id="voie-title" className="t-h1 mt-6 text-white">
                  Commence par ce qui <span className="italic text-gold">t&apos;attire.</span>
                </h2>
                <p className="mt-6 max-w-[36ch] text-on-navy-muted">
                  {programs.length} formations documentées, rangées par grands domaines. Choisis un domaine, on te
                  montre les cursus qui y mènent.
                </p>
                <div className="mt-8">
                  <ButtonLink href="/formations" variant="gold">
                    Voir toutes les formations
                  </ButtonLink>
                </div>
              </>
            }
          />
        </div>
      </section>

      <CurveEdge />

      {/* 5 — AU-DELÀ DES SALLES ---------------------------------------- */}
      <section id="au-dela-des-salles" aria-labelledby="salles-title" className="wrap pt-12 pb-20 md:pt-16 md:pb-28">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>Au-delà des salles</Kicker>
            <h2 id="salles-title" className="t-h1 mt-6">
              Ici, on ne vient pas <span className="italic">seulement</span> en cours.
            </h2>
          </div>
          <p className="max-w-[44ch] text-ink-muted lg:col-span-4 lg:col-start-9">
            Ateliers, tournois, concours, projets d&apos;entreprise : six univers rythment la saison 2027 du BPG. Le détail,
            mois par mois, se trouve dans la vie étudiante.
          </p>
        </div>

        <ol className="mt-14 border-t-2 border-navy" aria-label="Les univers de la saison 2027">
          {universeIndex.map(({ id, count, span }, i) => (
            <li key={id}>
              <Link
                href="/vie-etudiante#saison"
                className="row-sweep group/u relative grid grid-cols-[2.25rem_1fr] items-baseline gap-x-4 gap-y-1 border-b border-line py-5 [--row-sweep-color:var(--bpg-background)] sm:grid-cols-[3rem_1fr_10rem_9rem] md:py-6"
              >
                <span className="relative text-[0.8125rem] font-semibold tabular-nums text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="relative flex items-center gap-3">
                  <UniverseIcon id={id} className="size-5 shrink-0 text-navy transition-colors duration-200 group-hover/u:text-gold sm:size-6" />
                  <span className="font-serif text-[1.5rem] leading-tight text-navy sm:text-[2rem] lg:text-[2.5rem]">{universes[id]}</span>
                </span>
                <span className="relative col-start-2 text-[0.9375rem] text-ink-muted sm:col-start-auto">
                  {span}
                  <span className="sm:hidden"> · {count} rendez-vous</span>
                </span>
                <span className="relative hidden whitespace-nowrap text-right text-[0.9375rem] font-semibold text-navy sm:block">
                  {count} rendez-vous
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.9375rem] text-ink-muted">
            <Diag className="mr-2" /> Programme prévisionnel : chaque date sera confirmée sur la page Événements.
          </p>
          <TextLink href="/vie-etudiante">Entrer dans la vie étudiante</TextLink>
        </div>
      </section>

      {/* 6 — LE VISAGE DU GESTIONNAIRE (uniquement avec un portrait autorisé) */}
      {featuredPortrait && (
        <section id="visage" aria-labelledby="visage-title" className="border-y border-line bg-mist">
          <div className="wrap grid gap-10 py-20 md:py-24 lg:grid-cols-12 lg:items-center">
            {featuredPortrait.photo && (
              <div className="relative aspect-[4/5] overflow-hidden bg-navy lg:col-span-5">
                <Image
                  src={featuredPortrait.photo.src}
                  alt={featuredPortrait.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                  unoptimized={featuredPortrait.photo.src.startsWith("data:")}
                />
              </div>
            )}
            <div className={featuredPortrait.photo ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-9"}>
              <Kicker>Le visage du gestionnaire</Kicker>
              <h2 id="visage-title" className="sr-only">
                Portrait : {featuredPortrait.name}
              </h2>
              <blockquote className="t-quote mt-6 text-navy">« {featuredPortrait.quote} »</blockquote>
              <p className="mt-6 font-semibold text-navy">{featuredPortrait.name}</p>
              <p className="text-[0.9375rem] text-ink-muted">
                {[featuredPortrait.programLabel, featuredPortrait.promotion, featuredPortrait.role].filter(Boolean).join(" · ")}
              </p>
              <div className="mt-6">
                <TextLink href={`/alumni/portraits/${featuredPortrait.slug}`}>Lire son histoire</TextLink>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7 — LES GÉNÉRATIONS QUI NOUS RELIENT ------------------------- */}
      <section id="generations" aria-labelledby="gen-title" className="on-navy relative overflow-hidden bg-navy text-white">
        <Curve className="sr-curve absolute -right-40 -top-24 h-[26rem] w-[26rem] opacity-50" />
        <div className="wrap relative grid gap-10 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Kicker light>Alumni</Kicker>
            <h2 id="gen-title" className="sr-rise t-h1 mt-6 text-white">
              Ils étaient à notre place.{" "}
              <span className="italic text-gold">Aujourd&apos;hui, ils ouvrent la voie.</span>
            </h2>
          </div>
          <div className="flex flex-col justify-end lg:col-span-4">
            <p className="text-on-navy-muted">
              Après le département, les parcours se dispersent : cabinets, banques, entreprises, projets personnels.
              Gestion 360 veut redonner aux anciens une place dans la vie des gestionnaires.
            </p>
            <div className="mt-6">
              <TextLink href="/alumni" light>
                Rejoindre le fil des générations
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* 8 — LE BPG EN ACTION ------------------------------------------ */}
      <section id="bpg-en-action" aria-labelledby="bpg-title" className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker>Le BPG en action</Kicker>
          <h2 id="bpg-title" className="t-h1 mt-6">
            Un bureau, <span className="italic">une action collective.</span>
          </h2>
          <p className="mt-6 max-w-[42ch] text-ink-muted">
            Le BPG, le Bureau des Gestionnaires, anime la vie du département. Chaque mandat reprend le flambeau du
            précédent ; celui de 2026-2027 a choisi une ligne claire.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="font-serif text-[2.25rem] italic leading-tight text-navy sm:text-[2.75rem]">
            « {mandate?.theme ?? "L'innovation dans la continuité."} »
          </p>
          <dl className="sr-stagger mt-10 grid gap-px bg-line sm:grid-cols-2">
            {[
              ["Accompagner", "Ateliers CV, photos professionnelles, visites d'entreprise, conférences."],
              ["Entreprendre", "Un projet entrepreneuriat lancé en février, accompagné jusqu'à la foire de mai."],
              ["Rassembler", "Tournois, Picnic Day, Ndogou gestionnaire, Semaine des gestionnaires."],
              ["Transmettre", "Gestion 360 : un outil que les prochains bureaux pourront reprendre."],
            ].map(([t, d]) => (
              <div key={t} className="bg-white p-6">
                <dt className="flex items-center gap-2 font-semibold text-navy">
                  <Diag /> {t}
                </dt>
                <dd className="mt-2 text-[0.9375rem] text-ink-muted">{d}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            <TextLink href="/bpg">Voir le mandat et la feuille de route</TextLink>
          </div>
        </div>
      </section>

      {/* 9 — UNE PORTE, TROIS UNIVERS ---------------------------------- */}
      <section id="ton-espace" aria-labelledby="porte-title" className="border-t border-line bg-mist">
        <div className="wrap py-20 md:py-24">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Kicker>Une porte, trois univers</Kicker>
              <h2 id="porte-title" className="t-h2 mt-5">
                Bientôt, ton espace à toi.
              </h2>
            </div>
            <p className="max-w-[40ch] text-[0.9375rem] text-ink-muted">
              Les espaces membres sont en préparation. Aucun compte n&apos;est encore ouvert : on te préviendra ici.
            </p>
          </div>
          <ul className="mt-12 grid md:grid-cols-3">
            {spaces.map((s, i) => (
              <li key={s.id} className={i > 0 ? "border-t border-line-strong md:border-t-0 md:border-l" : ""}>
                <Link href={s.href} className="door group flex h-full flex-col gap-4 px-5 py-8 md:px-8">
                  <span className="flex items-center justify-between">
                    <span className="door-text t-kicker text-ink-muted">{String(i + 1).padStart(2, "0")} · Espace</span>
                    <Tag className="door-tag">En préparation</Tag>
                  </span>
                  <span className="door-title font-serif text-[2.25rem] leading-none text-navy">{s.short}</span>
                  <span className="door-text font-serif text-[1.2rem] italic text-navy">{s.tagline}</span>
                  <span className="door-text mt-auto inline-flex items-center gap-2 pt-4 text-[0.9375rem] font-semibold text-navy">
                    <span className="link-underline">En savoir plus</span>
                    <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
