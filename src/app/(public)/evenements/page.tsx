import type { Metadata } from "next";
import { getCurrentMandate, getEvents, isPastEvent } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { EmptyState } from "@/components/ui/EmptyState";
import { EventCard } from "@/components/editorial/EventCard";
import { TextLink } from "@/components/ui/TextLink";
import { groupByMonth } from "@/features/bpg/roadmap";
import { monthName } from "@/lib/format";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Événements",
  description:
    "L'agenda des gestionnaires de l'ESP : événements confirmés, programme prévisionnel du BPG et rendez-vous passés.",
  path: "/evenements",
});

export default async function EvenementsPage() {
  const [events, mandate] = await Promise.all([getEvents(), getCurrentMandate()]);
  const upcoming = events.filter((e) => !isPastEvent(e)).reverse();
  const past = events.filter((e) => isPastEvent(e));
  const pending = (mandate?.roadmap ?? []).filter((a) => a.status !== "realisee" && a.status !== "confirmee");
  const months = groupByMonth(pending);
  const total = pending.length;

  return (
    <>
      <header className="border-b border-line">
        <div className="wrap pt-8 pb-12 md:pb-16">
          <Breadcrumb items={[{ label: "Vie étudiante", href: "/vie-etudiante" }, { label: "Événements" }]} />
          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Kicker>Agenda</Kicker>
              <h1 className="t-h1 mt-6">
                Où se retrouver, <span className="italic">et quand.</span>
              </h1>
            </div>
            <p className="text-ink-muted lg:col-span-4">
              Un événement apparaît ici avec un statut clair : prévu, date confirmée, inscriptions ouvertes, reporté ou
              annulé. Rien n&apos;est annoncé comme confirmé avant de l&apos;être.
            </p>
          </div>
        </div>
      </header>

      <section aria-labelledby="a-venir" className="wrap py-14 md:py-20">
        <h2 id="a-venir" className="t-h2">
          À venir
        </h2>
        <div className="mt-8">
          {upcoming.length > 0 ? (
            <div className="border-b border-line">
              {upcoming.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          ) : (
            <EmptyState title="Aucune date confirmée pour le moment.">
              Les dates des activités du BPG seront publiées ici dès leur confirmation, avec leur lieu et leurs
              modalités.
            </EmptyState>
          )}
        </div>
      </section>

      {months.length > 0 && (
        <section aria-labelledby="en-attente" className="border-t border-line bg-mist">
          <div className="wrap grid gap-10 py-16 md:py-20 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Kicker>{mandate?.roadmapLabel ?? "Programme du BPG"}</Kicker>
              <h2 id="en-attente" className="t-h2 mt-5">
                En attente <span className="italic">de date</span>
              </h2>
              <p className="mt-4 max-w-[40ch] text-ink-muted">
                {total} rendez-vous sont prévus par le BPG entre {monthName(months[0].month)} et{" "}
                {monthName(months[months.length - 1].month)}. Chacun rejoindra l&apos;agenda ci-dessus dès que sa date sera
                confirmée.
              </p>
              <TextLink href="/bpg#feuille-de-route" className="mt-8">
                Voir le programme détaillé
              </TextLink>
            </div>
            <ol className="grid grid-cols-3 gap-px self-end bg-line sm:grid-cols-6 lg:col-span-8" aria-label="Rendez-vous prévus par mois">
              {months.map((m) => (
                <li key={m.month} className="bg-mist px-3 py-5">
                  <span className="t-kicker block text-ink-muted">{monthName(m.month)}</span>
                  <span className="mt-3 block font-serif text-[2.5rem] leading-none text-navy tabular-nums">{m.items.length}</span>
                  <span className="mt-1 block text-[0.8125rem] text-ink-muted">prévu{m.items.length > 1 ? "s" : ""}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section aria-labelledby="passes" className="wrap py-14 md:py-20">
          <h2 id="passes" className="t-h2">
            Ils ont eu lieu
          </h2>
          <div className="mt-8 border-b border-line">
            {past.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
