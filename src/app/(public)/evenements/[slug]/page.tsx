import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight, CalendarDays, Clock, MapPin, Users } from "lucide-react";
import { getEvent, getEvents } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ShareButton } from "@/components/ui/ShareButton";
import { EventStatus } from "@/components/editorial/EventStatus";
import { Media } from "@/components/editorial/Media";
import { formatDate } from "@/lib/format";
import { JsonLd } from "@/lib/seo/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getEvents()).map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/evenements/[slug]">): Promise<Metadata> {
  const e = await getEvent((await params).slug);
  if (!e) return {};
  return pageMetadata({ title: e.title, description: e.summary, path: `/evenements/${e.slug}` });
}

const schemaStatus: Record<string, string> = {
  annule: "https://schema.org/EventCancelled",
  reporte: "https://schema.org/EventPostponed",
};

export default async function EventPage({ params }: PageProps<"/evenements/[slug]">) {
  const { slug } = await params;
  const e = await getEvent(slug);
  if (!e) notFound();

  const info = [
    { icon: CalendarDays, label: "Date", value: e.date ? formatDate(e.date) : e.period ? `${e.period} (date à confirmer)` : "Date à confirmer" },
    { icon: Clock, label: "Heure", value: e.time },
    { icon: MapPin, label: "Lieu", value: e.place },
    { icon: Users, label: "Organisation", value: e.organizer },
  ].filter((i) => i.value);

  const cancelled = e.eventStatus === "annule";
  const postponed = e.eventStatus === "reporte";

  return (
    <article>
      {e.date && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Event",
            name: e.title,
            description: e.summary,
            startDate: e.date,
            eventStatus: schemaStatus[e.eventStatus] ?? "https://schema.org/EventScheduled",
            organizer: { "@type": "Organization", name: e.organizer },
            ...(e.place ? { location: { "@type": "Place", name: e.place } } : {}),
          }}
        />
      )}
      <header className="wrap pt-8 pb-12">
        <Breadcrumb items={[{ label: "Événements", href: "/evenements" }, { label: e.title }]} />
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <EventStatus status={e.eventStatus} />
            <h1 className={`t-h1 mt-6 ${cancelled ? "text-ink-muted line-through decoration-2" : ""}`}>{e.title}</h1>
            <p className="t-lead mt-6 max-w-[56ch]">{e.summary}</p>
            {(cancelled || postponed) && (
              <p role="note" className="mt-6 border-l-2 border-error pl-4 font-semibold text-error">
                {cancelled ? "Cet événement est annulé." : "Cet événement est reporté. La nouvelle date sera publiée ici."}
              </p>
            )}
          </div>
          <dl className="space-y-5 border-t-2 border-navy pt-6 lg:col-span-4">
            {info.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex gap-3">
                <Icon aria-hidden="true" strokeWidth={1.5} className="mt-0.5 size-5 shrink-0 text-navy" />
                <div>
                  <dt className="t-kicker text-ink-muted">{label}</dt>
                  <dd className="mt-1 font-medium text-navy">{value}</dd>
                </div>
              </div>
            ))}
            {e.participation && (
              <div>
                <dt className="t-kicker text-ink-muted">Participation</dt>
                <dd className="mt-1">{e.participation}</dd>
              </div>
            )}
            {e.registrationUrl && e.eventStatus === "inscriptions-ouvertes" && (
              <a
                href={e.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 bg-navy px-5 font-semibold text-white hover:bg-[#13305a]"
              >
                S&apos;inscrire <ArrowUpRight aria-hidden="true" className="size-4" />
                <span className="sr-only">(site externe, nouvelle fenêtre)</span>
              </a>
            )}
            <ShareButton title={e.title} path={`/evenements/${e.slug}`} />
          </dl>
        </div>
      </header>

      {e.cover && (
        <div className="wrap">
          <Media media={e.cover} sizes="100vw" priority caption />
        </div>
      )}

      {(e.description.length > 0 || e.programme.length > 0) && (
        <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-12">
          {e.description.length > 0 && (
            <div className="prose-g360 lg:col-span-7">
              {e.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          )}
          {e.programme.length > 0 && (
            <section aria-labelledby="programme" className="lg:col-span-4 lg:col-start-9">
              <h2 id="programme" className="t-h3">
                Programme
              </h2>
              <ol className="mt-5 border-t border-line">
                {e.programme.map((s) => (
                  <li key={`${s.time}-${s.label}`} className="grid grid-cols-[4.5rem_1fr] gap-3 border-b border-line py-3">
                    <span className="text-[0.875rem] font-semibold tabular-nums text-navy">{s.time}</span>
                    <span>{s.label}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      )}
    </article>
  );
}
