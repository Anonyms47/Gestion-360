import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type ComingSoonItem = { label: string; text: string; href?: string; linkLabel?: string };

/**
 * Regroupe plusieurs rubriques encore vides en une seule liste courte,
 * au lieu d'empiler un état vide par rubrique.
 */
export function ComingSoon({
  items,
  light = false,
  className,
}: {
  items: ComingSoonItem[];
  light?: boolean;
  className?: string;
}) {
  return (
    <ul className={cn("border-t", light ? "border-gold/60" : "border-navy", className)}>
      {items.map((it) => (
        <li
          key={it.label}
          className={cn(
            "grid gap-2 border-b py-5 sm:grid-cols-[minmax(0,13rem)_1fr_auto] sm:items-baseline sm:gap-8",
            light ? "border-white/15" : "border-line",
          )}
        >
          <span className={cn("font-serif text-[1.4rem] leading-tight", light ? "text-white" : "text-navy")}>{it.label}</span>
          <span className={cn("max-w-[56ch] text-[0.9375rem]", light ? "text-on-navy-muted" : "text-ink-muted")}>{it.text}</span>
          {it.href && (
            <Link
              href={it.href}
              className={cn(
                "group inline-flex items-center gap-1.5 whitespace-nowrap py-1 text-[0.875rem] font-semibold",
                light ? "text-white" : "text-navy",
              )}
            >
              <span className="link-underline">{it.linkLabel ?? "Voir"}</span>
              <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
