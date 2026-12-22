import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/lib/seo/JsonLd";
import { absoluteUrl } from "@/lib/seo/metadata";
import { cn } from "@/lib/cn";

export type Crumb = { label: string; href?: string };

/** Fil d'Ariane accessible + données structurées BreadcrumbList. */
export function Breadcrumb({ items, light = false, className }: { items: Crumb[]; light?: boolean; className?: string }) {
  const all = [{ label: "Accueil", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Fil d'Ariane" className={cn("text-[0.8125rem]", className)}>
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.label} className="flex items-center gap-1.5">
                {c.href && !last ? (
                  <Link
                    href={c.href}
                    className={cn("inline-flex min-h-6 items-center underline-offset-4 hover:underline", light ? "text-on-navy-muted hover:text-white" : "text-ink-muted hover:text-navy")}
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current={last ? "page" : undefined} className={cn("font-medium", light ? "text-white" : "text-navy")}>
                    {c.label}
                  </span>
                )}
                {!last && <ChevronRight aria-hidden="true" className={cn("size-3.5", light ? "text-gold" : "text-ink-muted")} />}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: absoluteUrl(c.href) } : {}),
          })),
        }}
      />
    </>
  );
}
