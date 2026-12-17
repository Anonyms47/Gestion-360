import type { Metadata } from "next";
import { getCurrentMandate, getEvents, isPastEvent } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { EmptyState } from "@/components/ui/EmptyState";
import { EventCard } from "@/components/editorial/EventCard";
import { AnnualRoadmap } from "@/components/editorial/AnnualRoadmap";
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
              Les dates des activités du BPG seront publiées ici dès leur confirmation. En attendant, voici le
              programme prévisionnel de l&apos;année.
            </EmptyState>
          )}
        </div>
      </section>

      {mandate && mandate.roadmap.length > 0 && (
        <section aria-labelledby="previsionnel" className="on-navy bg-navy text-white">
          <div className="wrap py-16 md:py-24">
            <Kicker light>{mandate.roadmapLabel ?? "Programme du BPG"}</Kicker>
            <h2 id="previsionnel" className="t-h2 mt-5 text-white">
              Le programme prévisionnel du BPG
            </h2>
            {mandate.roadmapNote && <p className="mt-4 max-w-[60ch] text-on-navy-muted">{mandate.roadmapNote}</p>}
            <div className="mt-10">
              <AnnualRoadmap activities={mandate.roadmap} light />
            </div>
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
