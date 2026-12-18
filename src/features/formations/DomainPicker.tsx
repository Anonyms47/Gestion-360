"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export type DomainEntry = {
  id: string;
  label: string;
  text: string;
  programs: { slug: string; acronym: string }[];
};

/**
 * « Trouve ta voie » : la liste des domaines à droite, et à gauche l'aperçu
 * des sigles du domaine survolé ou ciblé au clavier. L'aperçu complète le lien,
 * il ne le remplace pas : sur téléphone, il n'est pas affiché.
 */
export function DomainPicker({ intro, entries }: { intro: ReactNode; entries: DomainEntry[] }) {
  const [active, setActive] = useState(0);
  const current = entries[active];

  return (
    <>
      <div className="lg:col-span-4">
        {intro}
        {current && (
          <div aria-hidden="true" className="mt-12 hidden border-t border-white/15 pt-6 lg:block">
            <p className="t-kicker text-on-navy-muted">
              <span className="tabular-nums text-gold">{String(active + 1).padStart(2, "0")}</span> · Dans ce domaine
            </p>
            <ul key={current.id} className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
              {current.programs.map((p, i) => (
                <li
                  key={p.slug}
                  className="picker-sigle font-serif text-[1.9rem] leading-tight text-white"
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  {p.acronym}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <ul className="lg:col-span-8">
        {entries.map((d, i) => {
          const count = d.programs.length;
          const isActive = i === active;
          return (
            <li key={d.id} className="sr-rise border-t border-white/15 last:border-b">
              <Link
                href={`/formations?domaine=${d.id}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "row-sweep group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-6 sm:grid-cols-[3rem_1fr_auto] md:py-7",
                  
                )}
              >
                <span className="text-[0.8125rem] font-semibold tabular-nums text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="row-shift">
                  <span
                    className={cn(
                      "block font-serif text-[1.6rem] leading-tight transition-colors duration-200 group-hover:text-gold sm:text-[2rem]",
                      isActive && "lg:text-gold",
                    )}
                  >
                    {d.label}
                  </span>
                  <span className="mt-2 block max-w-[52ch] text-[0.9375rem] text-on-navy-muted">{d.text}</span>
                </span>
                <span className="flex items-center gap-2 text-[0.8125rem] text-on-navy-muted">
                  <span className="hidden sm:inline">
                    {count} formation{count > 1 ? "s" : ""}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 text-gold transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
