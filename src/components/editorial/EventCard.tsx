import Link from "next/link";
import type { GEvent } from "@/lib/content/schema";
import { formatDate } from "@/lib/format";
import { EventStatus } from "./EventStatus";

/** Ligne d'agenda : la date domine, comme dans un programme culturel. */
export function EventCard({ event }: { event: GEvent }) {
  const [y, , d] = event.date ? event.date.split("-") : [];
  const muted = event.eventStatus === "annule" || event.eventStatus === "termine";
  return (
    <article className="group relative grid grid-cols-[5.5rem_1fr] gap-5 border-t border-line py-7 sm:grid-cols-[8rem_1fr_auto] sm:gap-8">
      <div className="text-navy">
        {event.date ? (
          <time dateTime={event.date} className="block">
            <span className="block font-serif text-[2.75rem] leading-none">{d}</span>
            <span className="mt-1 block text-[0.8125rem] font-semibold uppercase tracking-[0.12em]">
              {formatDate(event.date).split(" ")[1]} {y}
            </span>
          </time>
        ) : (
          <span className="block font-serif text-[1.2rem] italic leading-tight">{event.period ?? "Date à venir"}</span>
        )}
      </div>
      <div>
        <h3 className={`t-h3 ${muted ? "text-ink-muted" : ""}`}>
          <Link href={`/evenements/${event.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-gold group-hover:decoration-2 group-hover:underline-offset-4">
            {event.title}
          </Link>
        </h3>
        <p className="mt-2 text-[0.9375rem] text-ink-muted">{event.summary}</p>
        <p className="mt-3 text-[0.8125rem] text-ink">{[event.time, event.place].filter(Boolean).join(" · ")}</p>
      </div>
      <div className="col-start-2 sm:col-start-auto">
        <EventStatus status={event.eventStatus} />
      </div>
    </article>
  );
}
