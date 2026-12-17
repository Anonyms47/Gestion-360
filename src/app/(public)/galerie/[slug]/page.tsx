import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAlbum, getAlbums, getEvent } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { ShareButton } from "@/components/ui/ShareButton";
import { GalleryLightbox } from "@/components/editorial/GalleryLightbox";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAlbums()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/galerie/[slug]">): Promise<Metadata> {
  const a = await getAlbum((await params).slug);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: a.intro, path: `/galerie/${a.slug}` });
}

export default async function AlbumPage({ params }: PageProps<"/galerie/[slug]">) {
  const { slug } = await params;
  const album = await getAlbum(slug);
  if (!album) notFound();
  const event = album.eventSlug ? await getEvent(album.eventSlug) : undefined;

  return (
    <article>
      <header className="wrap pt-8 pb-12">
        <Breadcrumb items={[{ label: "Galerie", href: "/galerie" }, { label: album.title }]} />
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Kicker>
              <time dateTime={album.date}>{formatDate(album.date)}</time> · {album.photos.length} photos
            </Kicker>
            <h1 className="t-h1 mt-6">{album.title}</h1>
          </div>
          <div className="space-y-4 lg:col-span-4">
            <p className="text-ink">{album.intro}</p>
            {event && (
              <p className="text-[0.875rem]">
                Événement :{" "}
                <Link href={`/evenements/${event.slug}`} className="font-semibold text-navy underline decoration-gold underline-offset-4">
                  {event.title}
                </Link>
              </p>
            )}
            <ShareButton title={album.title} path={`/galerie/${album.slug}`} />
          </div>
        </div>
      </header>
      <section aria-label="Photographies" className="wrap pb-24">
        <GalleryLightbox photos={album.photos} title={album.title} />
      </section>
    </article>
  );
}
