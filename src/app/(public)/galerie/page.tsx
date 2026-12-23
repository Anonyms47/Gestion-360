import Link from "next/link";
import type { Metadata } from "next";
import { getAlbums } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { RubricWaiting } from "@/components/editorial/RubricWaiting";
import { Media } from "@/components/editorial/Media";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Galerie",
    description: "Les albums photo des événements de la communauté des gestionnaires de l'ESP.",
    path: "/galerie",
    noindex: (await getAlbums()).length === 0,
  });
}

export default async function GaleriePage() {
  const albums = await getAlbums();
  return (
    <>
      <header className="on-navy bg-navy text-white">
        <div className="wrap pt-8 pb-14">
          <Breadcrumb items={[{ label: "Vie étudiante", href: "/vie-etudiante" }, { label: "Galerie" }]} light />
          <div className="mt-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Kicker light>Reportages</Kicker>
              <h1 className="t-h1 mt-6 text-white">En images</h1>
            </div>
            <p className="max-w-[40ch] text-on-navy-muted">
              Chaque album raconte un moment. Les photos sont publiées avec l&apos;accord des personnes photographiées et
              le crédit de leur auteur.
            </p>
          </div>
        </div>
      </header>
      <section aria-label="Albums" className="wrap py-14 md:py-20">
        {albums.length === 0 ? (
          <RubricWaiting
            statement={<>Aucun album pour l&apos;instant. <span className="italic">Les premiers reportages suivront la saison 2027.</span></>}
            promises={[
              "Un album par activité, avec une courte introduction et des légendes.",
              "Des photos publiées uniquement avec l'accord des personnes photographiées.",
              "Aucune image générée ni retouchée pour faire illusion.",
            ]}
            proposeTitle="Tu as photographié un événement ?"
            proposeText="Si tu acceptes de partager tes images, écris-nous : elles seront créditées à ton nom."
            proposeLabel="Partager mes photos"
            meanwhile={[
              { label: "Les prochains rendez-vous", href: "/evenements" },
              { label: "La saison 2027, mois par mois", href: "/vie-etudiante#saison" },
              { label: "L'histoire du département", href: "/departement" },
            ]}
          />
        ) : (
          <ul className="sr-stagger grid gap-x-8 gap-y-14 md:grid-cols-2">
            {albums.map((a, i) => (
              <li key={a.id} className={i === 0 ? "md:col-span-2" : ""}>
                <Link href={`/galerie/${a.slug}`} className="group grid gap-5 md:grid-cols-12 md:items-end">
                  <Media
                    media={a.cover}
                    ratio={i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"}
                    sizes={i === 0 ? "100vw" : "50vw"}
                    className={i === 0 ? "md:col-span-8" : "md:col-span-12"}
                    priority={i === 0}
                  />
                  <div className={i === 0 ? "md:col-span-4" : "md:col-span-12"}>
                    <p className="t-kicker text-ink-muted">
                      <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.photos.length} photo{a.photos.length > 1 ? "s" : ""}
                    </p>
                    <h2 className="t-h3 mt-2 group-hover:underline group-hover:decoration-gold group-hover:decoration-2">{a.title}</h2>
                    <p className="mt-2 text-ink-muted">{a.intro}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
