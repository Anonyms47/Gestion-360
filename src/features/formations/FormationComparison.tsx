"use client";

import Link from "next/link";
import { Modal } from "@/components/ui/Modal";
import { domains } from "@/content/taxonomy";
import type { ProgramCard } from "./filter";

const MISSING = "Non documenté à ce jour";

function List({ items }: { items: string[] }) {
  if (items.length === 0) return <span className="text-ink-muted italic">{MISSING}</span>;
  return (
    <ul className="space-y-1">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

/**
 * Comparateur de deux formations. Il ne classe pas : il juxtapose les
 * informations vérifiées et signale ce qui manque, sans rien compléter.
 */
export function FormationComparison({ open, onClose, programs }: { open: boolean; onClose: () => void; programs: ProgramCard[] }) {
  if (programs.length < 2) return null;
  const rows: Array<[string, (p: ProgramCard) => React.ReactNode]> = [
    ["Niveau", (p) => p.levelLabel ?? <span className="italic text-ink-muted">{MISSING}</span>],
    ["Durée", (p) => p.duration ?? <span className="italic text-ink-muted">{MISSING}</span>],
    ["Domaines", (p) => <List items={p.domains.map((d) => domains[d].label)} />],
    ["Domaines étudiés", (p) => <List items={p.subjects} />],
    ["Compétences", (p) => <List items={p.skills} />],
    ["Débouchés", (p) => <List items={p.careers} />],
  ];
  return (
    <Modal open={open} onClose={onClose} title="Comparer deux formations">
      <div className="px-5 pb-8 sm:px-8">
        <table className="w-full table-fixed border-collapse text-left text-[0.9375rem]">
          <caption className="sr-only">Comparaison de {programs.map((p) => p.acronym).join(" et ")}</caption>
          <thead>
            <tr>
              <th scope="col" className="w-[28%] py-5 align-bottom text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-ink-muted sm:w-[22%]">
                Critère
              </th>
              {programs.map((p) => (
                <th key={p.slug} scope="col" className="py-5 pl-4 align-bottom">
                  <span className="block font-serif text-[1.6rem] leading-none text-navy">{p.acronym}</span>
                  <Link href={`/formations/${p.slug}`} className="mt-2 block text-[0.8125rem] font-normal text-navy underline decoration-gold underline-offset-4">
                    Voir la fiche
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, render]) => (
              <tr key={label} className="border-t border-line align-top">
                <th scope="row" className="py-4 pr-2 text-[0.8125rem] font-semibold text-navy">
                  {label}
                </th>
                {programs.map((p) => (
                  <td key={p.slug} className="break-words py-4 pl-4">
                    {render(p)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 text-[0.8125rem] text-ink-muted">
          Ce comparateur ne classe pas les formations. Les cases « non documenté » attendent une source officielle.
        </p>
      </div>
    </Modal>
  );
}
