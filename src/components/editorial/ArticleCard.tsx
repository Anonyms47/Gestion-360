import Link from "next/link";
import type { Article } from "@/lib/content/schema";
import { articleCategories } from "@/content/taxonomy";
import { formatDate } from "@/lib/format";
import { Media } from "./Media";
import { cn } from "@/lib/cn";

/** Carte article. `lead` : format dominant (« à la une »). */
export function ArticleCard({ article, lead = false, headingLevel = "h3" }: { article: Article; lead?: boolean; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <article className={cn("group relative", lead && "grid gap-6 md:grid-cols-12 md:items-end")}>
      {article.cover && (
        <Media
          media={article.cover}
          ratio={lead ? "aspect-[16/10]" : "aspect-[3/2]"}
          sizes={lead ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
          className={lead ? "md:col-span-7" : "mb-5"}
        />
      )}
      <div className={lead ? "md:col-span-5" : ""}>
        <p className="t-kicker text-ink-muted">
          {articleCategories[article.category]} · <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        </p>
        <H className={cn("mt-3", lead ? "t-h2" : "t-h3")}>
          <Link href={`/actualites/${article.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-gold group-hover:decoration-2 group-hover:underline-offset-4">
            {article.title}
          </Link>
        </H>
        <p className={cn("mt-3 text-ink-muted", lead && "t-lead")}>{article.excerpt}</p>
      </div>
    </article>
  );
}
