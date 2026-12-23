import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Page de rubrique sans contenu publié : ce qu'elle publiera, comment y contribuer,
 * et où aller en attendant. Jamais de contenu factice.
 */
export function RubricWaiting({
  statement,
  promises,
  proposeTitle,
  proposeText,
  proposeLabel,
  meanwhile,
}: {
  statement: React.ReactNode;
  promises: string[];
  proposeTitle: string;
  proposeText: string;
  proposeLabel: string;
  meanwhile: { label: string; href: string }[];
}) {
  return (
    <div className="grid gap-14 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p role="status" className="max-w-[24ch] font-serif text-[clamp(1.9rem,1.3rem+2.4vw,3.1rem)] leading-[1.15] text-navy">
          {statement}
        </p>
        <p className="t-kicker mt-12 text-ink-muted">Ce que tu trouveras ici</p>
        <ol className="mt-4 border-t border-navy">
          {promises.map((p, i) => (
            <li key={p} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-4 border-b border-line py-4">
              <span aria-hidden="true" className="font-serif text-[1.25rem] italic tabular-nums text-navy">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-ink">{p}</span>
            </li>
          ))}
        </ol>
      </div>
      <aside className="lg:col-span-4 lg:col-start-9">
        <div className="on-navy bg-navy p-7 text-white md:p-8">
          <p className="font-serif text-[1.5rem] leading-snug">{proposeTitle}</p>
          <p className="mt-3 text-[0.9375rem] text-on-navy-muted">{proposeText}</p>
          <div className="mt-6">
            <ButtonLink href="/contact" variant="gold">
              {proposeLabel}
            </ButtonLink>
          </div>
        </div>
        <p className="t-kicker mt-10 text-ink-muted">En attendant</p>
        <ul className="mt-3">
          {meanwhile.map((m) => (
            <li key={m.href} className="border-b border-line">
              <Link href={m.href} className="group flex items-center justify-between gap-4 py-3.5 font-semibold text-navy">
                <span className="link-underline">{m.label}</span>
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
