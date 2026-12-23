import Link from "next/link";
import type { Metadata } from "next";
import { getArticles } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { EmptyState } from "@/components/ui/EmptyState";
import { RubricWaiting } from "@/components/editorial/RubricWaiting";
import { TextLink } from "@/components/ui/TextLink";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import { articleCategories } from "@/content/taxonomy";
import { articleCategoryIds, type ArticleCategory } from "@/lib/content/schema";
import { pageMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/cn";

export async function generateMetadata(): Promise<Metadata> {
  const articles = await getArticles();
  return pageMetadata({
    title: "Actualités",
    description: "Les actualités de la communauté des gestionnaires de l'ESP, écrites par et pour les étudiants.",
    path: "/actualites",
    noindex: articles.length === 0,
  });
}

export default async function ActualitesPage({ searchParams }: PageProps<"/actualites">) {
  const { categorie } = await searchParams;
  const active = articleCategoryIds.includes(categorie as ArticleCategory) ? (categorie as ArticleCategory) : undefined;
  const all = await getArticles();
  const articles = active ? all.filter((a) => a.category === active) : all;
  const used = articleCategoryIds.filter((c) => all.some((a) => a.category === c));

  return (
    <>
      <header className="wrap pt-8 pb-12">
        <Breadcrumb items={[{ label: "Vie étudiante", href: "/vie-etudiante" }, { label: "Actualités" }]} />
        <div className="mt-12 border-b-2 border-navy pb-8">
          <Kicker>Le fil des gestionnaires</Kicker>
          <h1 className="t-h1 mt-6">Actualités</h1>
        </div>
        {used.length > 0 && (
          <nav aria-label="Catégories" className="mt-6">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
              <li>
                <Link href="/actualites" aria-current={!active ? "page" : undefined} className={cn("link-underline py-1", !active ? "font-semibold text-navy" : "text-ink")}>
                  Tout
                </Link>
              </li>
              {used.map((c) => (
                <li key={c}>
                  <Link
                    href={`/actualites?categorie=${c}`}
                    aria-current={active === c ? "page" : undefined}
                    className={cn("link-underline py-1", active === c ? "font-semibold text-navy" : "text-ink")}
                  >
                    {articleCategories[c]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <section aria-label="Articles" className="wrap pb-24">
        {articles.length === 0 ? (
          active ? (
            <div className="max-w-2xl py-8">
              <EmptyState title="Aucun article dans cette catégorie.">
                Les autres catégories ont peut-être déjà de quoi lire.
              </EmptyState>
              <div className="mt-6 pl-6">
                <TextLink href="/actualites">Voir toutes les actualités</TextLink>
              </div>
            </div>
          ) : (
            <RubricWaiting
              statement={<>Le premier article n&apos;est pas encore écrit. <span className="italic">Il pourrait être le tien.</span></>}
              promises={[
                "Les comptes rendus des activités du BPG, écrits par ceux qui y étaient.",
                "Des portraits d'étudiants et d'anciens, publiés avec leur accord.",
                "Les coulisses du département : projets, concours, initiatives.",
              ]}
              proposeTitle="Tu as un sujet en tête ?"
              proposeText="Chaque article est rédigé par des étudiants et relu par le BPG avant publication."
              proposeLabel="Proposer un sujet"
              meanwhile={[
                { label: "La saison 2027, mois par mois", href: "/vie-etudiante#saison" },
                { label: "Trouver sa formation", href: "/formations" },
                { label: "Le mandat du BPG", href: "/bpg" },
              ]}
            />
          )
        ) : (
          <>
            <ArticleCard article={articles[0]} lead headingLevel="h2" />
            {articles.length > 1 && (
              <div className="sr-stagger mt-16 grid gap-x-10 gap-y-14 border-t border-line pt-12 md:grid-cols-2 lg:grid-cols-3">
                {articles.slice(1).map((a) => (
                  <ArticleCard key={a.id} article={a} headingLevel="h2" />
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
