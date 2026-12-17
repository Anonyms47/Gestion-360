import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getProject, getProjects } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { ShareButton } from "@/components/ui/ShareButton";
import { Media } from "@/components/editorial/Media";
import { GalleryLightbox } from "@/components/editorial/GalleryLightbox";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projets/[slug]">): Promise<Metadata> {
  const p = await getProject((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.name, description: p.tagline, path: `/projets/${p.slug}` });
}

export default async function ProjectPage({ params }: PageProps<"/projets/[slug]">) {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) notFound();

  return (
    <article>
      <div aria-hidden="true" className="read-progress" />
      <header className="on-navy bg-navy text-white">
        <div className="wrap pt-8 pb-14">
          <Breadcrumb items={[{ label: "Projets", href: "/projets" }, { label: p.name }]} light />
          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Kicker light>
                {p.sector} · {p.stage}
              </Kicker>
              <h1 className="t-display mt-6 text-white">{p.name}</h1>
              <p className="t-lead mt-6 max-w-[50ch] text-on-navy-muted">{p.tagline}</p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <ShareButton title={p.name} path={`/projets/${p.slug}`} />
            </div>
          </div>
        </div>
      </header>
      {p.cover && (
        <div className="wrap -mt-px">
          <Media media={p.cover} sizes="100vw" priority caption />
        </div>
      )}
      <div className="wrap grid gap-14 py-16 md:py-20 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-7">
          {p.problem && (
            <section>
              <h2 className="t-kicker text-ink-muted">Le problème</h2>
              <p className="mt-4 font-serif text-[1.6rem] leading-snug text-navy">{p.problem}</p>
            </section>
          )}
          {p.solution && (
            <section>
              <h2 className="t-kicker text-ink-muted">La réponse</h2>
              <p className="prose-g360 mt-4">{p.solution}</p>
            </section>
          )}
          {p.achievements.length > 0 && (
            <section>
              <h2 className="t-kicker text-ink-muted">Réalisations</h2>
              <ul className="prose-g360 mt-4 space-y-2">
                {p.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
          {p.team.length > 0 && (
            <section>
              <h2 className="t-kicker text-navy">L&apos;équipe</h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {p.team.map((m) => (
                  <li key={m.name} className="py-3">
                    <span className="font-semibold text-navy">{m.name}</span>
                    {m.role && <span className="block text-[0.875rem] text-ink-muted">{m.role}</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {p.links.length > 0 && (
            <section>
              <h2 className="t-kicker text-navy">Liens</h2>
              <ul className="mt-4 space-y-2">
                {p.links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-navy underline decoration-gold underline-offset-4">
                      {l.label} <ArrowUpRight aria-hidden="true" className="size-4" />
                      <span className="sr-only">(nouvelle fenêtre)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
      {p.gallery.length > 0 && (
        <section aria-label="Photos du projet" className="wrap pb-20">
          <GalleryLightbox photos={p.gallery} title={p.name} />
        </section>
      )}
    </article>
  );
}
