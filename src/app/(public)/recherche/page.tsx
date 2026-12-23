import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { Diag } from "@/components/ui/Diag";
import { buildSearchIndex } from "@/features/search/index";
import { groupHits, search, suggestions } from "@/features/search/engine";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Recherche",
  description: "Retrouver une formation, une actualité, un événement ou une page de Gestion 360.",
  path: "/recherche",
  noindex: true,
});

export default async function SearchPage({ searchParams }: PageProps<"/recherche">) {
  const raw = (await searchParams).q;
  const q = (Array.isArray(raw) ? raw[0] : raw)?.slice(0, 100).trim() ?? "";
  const hits = q ? search(await buildSearchIndex(), q) : [];
  const groups = groupHits(hits);

  return (
    <div className="wrap pt-8 pb-24">
      <Breadcrumb items={[{ label: "Recherche" }]} />
      <div className="mt-14 max-w-4xl">
        <Kicker>Rechercher</Kicker>
        <h1 className="t-h1 mt-7">{q ? <>Résultats pour « {q} »</> : "Que cherches-tu ?"}</h1>

        <form action="/recherche" role="search" className="mt-10">
          <label htmlFor="q" className="sr-only">
            Rechercher sur Gestion 360
          </label>
          <div className="flex border-b-2 border-navy">
            <input
              id="q"
              name="q"
              type="search"
              defaultValue={q}
              autoFocus={!q}
              maxLength={100}
              placeholder="Un sigle, une formation, un événement…"
              className="min-h-14 w-full bg-transparent py-3 pr-3 font-serif text-[1.375rem] text-navy placeholder:text-ink-muted/60 focus:outline-none md:text-[1.75rem]"
            />
            <button type="submit" className="flex min-w-14 items-center justify-center text-navy hover:text-gold" aria-label="Lancer la recherche">
              <Search className="size-6" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-3 text-[0.875rem] text-ink-muted">
            Les accents et majuscules n&apos;ont pas d&apos;importance&nbsp;: «&nbsp;dsecg&nbsp;», «&nbsp;D.S.E.C.G&nbsp;» et «&nbsp;DSECG&nbsp;» donnent le même
            résultat.
          </p>
        </form>
      </div>

      {q && (
        <div className="mt-16" aria-live="polite">
          <p className="text-[0.9375rem] text-ink-muted">
            {hits.length === 0
              ? "Aucun résultat."
              : `${hits.length} résultat${hits.length > 1 ? "s" : ""} parmi les contenus publiés.`}
          </p>

          {groups.length > 0 ? (
            <div className="mt-10 space-y-14">
              {groups.map((g) => (
                <section key={g.kind} aria-labelledby={`g-${g.kind}`} className="grid gap-6 md:grid-cols-12">
                  <h2 id={`g-${g.kind}`} className="t-kicker flex items-center gap-3 text-navy md:col-span-3 md:pt-2">
                    <Diag />
                    {g.label} <span className="text-ink-muted">({g.hits.length})</span>
                  </h2>
                  <ul className="divide-y divide-line border-y border-line md:col-span-9">
                    {g.hits.map((h) => (
                      <li key={h.href}>
                        <Link href={h.href} className="group block py-5 focus-visible:outline-offset-4">
                          {h.code ? (
                            // Formations : le sigle en titre, l'intitulé complet en dessous (lisible sur téléphone).
                            <p>
                              <span className="block font-serif text-[1.375rem] leading-tight text-navy group-hover:underline group-hover:underline-offset-4">
                                {h.code}
                              </span>
                              <span className="mt-0.5 block text-[0.9375rem] font-medium text-navy">{h.title}</span>
                            </p>
                          ) : (
                            <p className="font-serif text-[1.25rem] text-navy group-hover:underline group-hover:underline-offset-4">{h.title}</p>
                          )}
                          <p className="mt-1 line-clamp-2 max-w-[70ch] text-[0.9375rem] text-ink-muted">{h.summary}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ) : (
            <div className="mt-10 max-w-2xl border-l-2 border-navy pl-6">
              <p className="t-h3 text-navy">Rien ne correspond, pour l&apos;instant.</p>
              <p className="mt-3">
                Essaie un mot plus court, un sigle (DUT, BFA…) ou un domaine. Seuls les contenus publiés sont cherchés :
                certaines rubriques sont encore vides.
              </p>
            </div>
          )}
        </div>
      )}

      <div className="mt-16">
        <p className="t-kicker text-ink-muted">{q && hits.length === 0 ? "Essaie plutôt" : "Recherches utiles"}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <li key={s}>
              <Link
                href={`/recherche?q=${encodeURIComponent(s)}`}
                className="inline-flex min-h-11 items-center rounded-xs border border-line-strong px-4 text-[0.9375rem] text-navy transition-colors duration-150 hover:border-navy hover:bg-navy hover:text-white"
              >
                {s}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
