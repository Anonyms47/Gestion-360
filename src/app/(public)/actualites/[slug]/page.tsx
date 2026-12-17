import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticle, getArticles } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ShareButton } from "@/components/ui/ShareButton";
import { Kicker } from "@/components/ui/Kicker";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import { Media } from "@/components/editorial/Media";
import { articleCategories } from "@/content/taxonomy";
import { formatDate } from "@/lib/format";
import { JsonLd } from "@/lib/seo/JsonLd";
import { absoluteUrl, pageMetadata } from "@/lib/seo/metadata";
import type { ArticleBlock } from "@/lib/content/schema";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/actualites/[slug]">): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: a.excerpt, path: `/actualites/${a.slug}`, type: "article" });
}

/** Rendu des blocs : texte brut uniquement, React échappe tout (pas de HTML injecté). */
function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "heading":
      return <h2>{block.text}</h2>;
    case "quote":
      return (
        <blockquote>
          « {block.text} »{block.author && <footer className="mt-2 font-sans text-[0.875rem] not-italic text-ink-muted">— {block.author}</footer>}
        </blockquote>
      );
    case "list":
      return (
        <ul>
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    case "image":
      return <Media media={block.media} sizes="(min-width: 768px) 680px, 100vw" caption className="!my-10" />;
  }
}

export default async function ArticlePage({ params }: PageProps<"/actualites/[slug]">) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  const related = (await getArticles()).filter((a) => a.slug !== slug && a.category === article.category).slice(0, 3);

  return (
    <article>
      <div aria-hidden="true" className="read-progress" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.excerpt,
          datePublished: article.publishedAt,
          dateModified: article.updatedAt,
          author: { "@type": "Person", name: article.author },
          publisher: { "@type": "Organization", name: "BPG — Bureau des Gestionnaires" },
          mainEntityOfPage: absoluteUrl(`/actualites/${article.slug}`),
          inLanguage: "fr",
        }}
      />
      <header className="wrap pt-8">
        <Breadcrumb items={[{ label: "Actualités", href: "/actualites" }, { label: article.title }]} />
        <div className="mx-auto mt-14 max-w-[52rem]">
          <Kicker>{articleCategories[article.category]}</Kicker>
          <h1 className="t-h1 mt-6">{article.title}</h1>
          <p className="t-lead mt-6 text-ink">{article.excerpt}</p>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4 text-[0.875rem] text-ink-muted">
            <p>
              Par <span className="font-semibold text-navy">{article.author}</span> ·{" "}
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
              {article.updatedAt > article.publishedAt && (
                <>
                  {" "}
                  · mis à jour le <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
                </>
              )}
            </p>
            <ShareButton title={article.title} path={`/actualites/${article.slug}`} />
          </div>
        </div>
      </header>

      {article.cover && (
        <div className="wrap mt-10">
          <Media media={article.cover} sizes="(min-width: 1312px) 1216px, 100vw" priority caption className="mx-auto max-w-[76rem]" />
        </div>
      )}

      <div className="wrap py-14 md:py-20">
        <div className="prose-g360 mx-auto">
          {article.body.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </div>
      </div>

      {related.length > 0 && (
        <aside aria-labelledby="related" className="border-t border-line bg-mist">
          <div className="wrap py-16">
            <h2 id="related" className="t-h3">
              À lire aussi
            </h2>
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </aside>
      )}
    </article>
  );
}
