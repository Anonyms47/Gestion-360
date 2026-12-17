"use client";

import { useMemo } from "react";
import { useActiveSection } from "@/lib/hooks/useActiveSection";
import { cn } from "@/lib/cn";

export type Chapter = { id: string; label: string; dark?: boolean };

/**
 * Sommaire de la page d'accueil, en marge gauche sur grand écran : un fil qui
 * se remplit au défilement, un repère par chapitre, le chapitre en cours écrit
 * à la verticale. Chaque repère est un lien vers sa section.
 */
export function ChapterRail({ chapters }: { chapters: readonly Chapter[] }) {
  const key = chapters.map((c) => c.id).join("|");
  const ids = useMemo(() => key.split("|"), [key]);
  const active = useActiveSection(ids);
  const index = chapters.findIndex((c) => c.id === active);
  // Sur une section bleu nuit, le sommaire passe en clair pour rester lisible.
  const dark = chapters[index]?.dark ?? false;

  return (
    <nav
      aria-label="Sommaire de la page"
      className={cn(
        "chapter-rail fixed left-[max(0.75rem,calc((100vw-82rem)/2-3.5rem))] top-1/2 z-30 hidden -translate-y-1/2 transition-opacity duration-300 min-[1360px]:block",
        index < 0 && "invisible opacity-0",
      )}
    >
      <div className="relative flex gap-3">
        <ol className="relative flex flex-col gap-5 py-1">
          <span aria-hidden="true" className={cn("absolute inset-y-0 left-[3px] w-px transition-colors", dark ? "bg-white/25" : "bg-line-strong")} />
          <span aria-hidden="true" className="rail-fill absolute inset-y-0 left-[3px] w-px origin-top bg-gold" />
          {chapters.map((c, i) => {
            const isActive = i === index;
            return (
              <li key={c.id} className="relative">
                <a
                  href={`#${c.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className="group flex size-7 -translate-x-[10px] items-center justify-center"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block w-[3px] skew-x-[-22deg] transition-all duration-200 ease-out",
                      isActive
                        ? "h-5 bg-gold"
                        : dark
                          ? "h-2.5 bg-white/50 group-hover:bg-white"
                          : i < index
                            ? "h-2.5 bg-navy"
                            : "h-2.5 bg-line-strong group-hover:bg-navy",
                    )}
                  />
                  <span className="sr-only">{c.label}</span>
                </a>
              </li>
            );
          })}
        </ol>
        <p
          aria-hidden="true"
          className={cn(
            "t-kicker pointer-events-none self-center whitespace-nowrap transition-colors [writing-mode:vertical-rl] rotate-180",
            dark ? "text-white" : "text-navy",
          )}
        >
          <span className={cn("tabular-nums", dark ? "text-on-navy-muted" : "text-ink-muted")}>{String(Math.max(index, 0) + 1).padStart(2, "0")}</span>
          <span className="mx-2 inline-block h-3 w-px bg-gold align-middle" />
          <span key={active ?? "none"} className="rail-label inline-block">
            {chapters[Math.max(index, 0)]?.label}
          </span>
        </p>
      </div>
    </nav>
  );
}
