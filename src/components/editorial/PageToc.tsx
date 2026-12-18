"use client";

import { useMemo } from "react";
import { useActiveSection } from "@/lib/hooks/useActiveSection";
import { cn } from "@/lib/cn";

/**
 * Sommaire d'une fiche : collé en haut de la colonne latérale sur grand écran,
 * il suit la lecture (section en cours marquée du trait diagonal or).
 */
export function PageToc({ items, title = "Dans cette fiche" }: { items: { id: string; label: string }[]; title?: string }) {
  const key = items.map((i) => i.id).join("|");
  const ids = useMemo(() => key.split("|"), [key]);
  const active = useActiveSection(ids);

  if (items.length < 3) return null;
  return (
    <nav aria-label={title} className="hidden lg:block">
      <p className="t-kicker text-navy">{title}</p>
      <ol className="mt-4 border-l border-line">
        {items.map((item, i) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative flex min-h-10 items-center gap-3 py-1.5 pl-5 text-[0.875rem] transition-colors duration-200",
                  isActive ? "font-semibold text-navy" : "text-ink-muted hover:text-navy",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -left-[2px] top-1/2 h-0 w-[3px] -translate-y-1/2 skew-x-[-22deg] bg-gold transition-all duration-200 ease-out",
                    isActive && "h-5",
                  )}
                />
                <span aria-hidden="true" className="w-5 text-[0.75rem] tabular-nums text-ink-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
