import type { Source } from "@/lib/content/schema";
import { formatDate } from "@/lib/format";

/** Liste des sources d'un contenu, avec la date de vérification. */
export function SourceNote({ sources, title = "Sources et vérification" }: { sources: Source[]; title?: string }) {
  return (
    <div className="text-[0.8125rem] leading-relaxed text-ink-muted">
      <p className="t-kicker mb-3 text-navy">{title}</p>
      <ul className="space-y-2">
        {sources.map((s) => (
          <li key={`${s.label}-${s.url ?? ""}`}>
            {s.url ? (
              <a href={s.url} className="text-navy underline decoration-gold decoration-2 underline-offset-2" rel="noopener noreferrer" target="_blank">
                {s.label}
                <span className="sr-only"> (nouvelle fenêtre)</span>
              </a>
            ) : (
              <span className="text-navy">{s.label}</span>
            )}
            <span> — vérifié le {formatDate(s.checkedAt)}</span>
            {s.note && <span className="block">{s.note}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
