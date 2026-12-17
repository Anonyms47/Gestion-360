import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPortrait, getPortraits, getProgram } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { ShareButton } from "@/components/ui/ShareButton";
import { Media } from "@/components/editorial/Media";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPortraits()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/alumni/portraits/[slug]">): Promise<Metadata> {
  const p = await getPortrait((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: `Portrait : ${p.name}`, description: p.quote, path: `/alumni/portraits/${p.slug}` });
}

export default async function PortraitPage({ params }: PageProps<"/alumni/portraits/[slug]">) {
  const { slug } = await params;
  const p = await getPortrait(slug);
  if (!p) notFound();
  const program = p.programSlug ? await getProgram(p.programSlug) : undefined;

  return (
    <article>
      <div aria-hidden="true" className="read-progress" />
      <div className="wrap pt-8">
        <Breadcrumb items={[{ label: "Alumni", href: "/alumni" }, { label: p.name }]} />
      </div>
      <header className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-12 lg:items-end">
        {p.photo && (
          <Media media={p.photo} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 40vw, 100vw" priority className="lg:col-span-5" />
        )}
        <div className={p.photo ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-10"}>
          <Kicker>{p.kind === "alumni" ? "Portrait Alumni" : "Portrait étudiant"}</Kicker>
          <blockquote className="t-quote mt-6 text-navy">« {p.quote} »</blockquote>
          <h1 className="mt-8 font-sans text-[1.25rem] font-semibold text-navy">{p.name}</h1>
          <p className="text-ink-muted">
            {program ? (
              <Link href={`/formations/${program.slug}`} className="underline decoration-gold underline-offset-4">
                {p.programLabel ?? program.acronym}
              </Link>
            ) : (
              p.programLabel
            )}
            {[p.promotion, p.role].filter(Boolean).map((x) => ` · ${x}`)}
          </p>
          <div className="mt-6">
            <ShareButton title={`Portrait : ${p.name}`} path={`/alumni/portraits/${p.slug}`} />
          </div>
        </div>
      </header>
      <div className="wrap border-t border-line py-14 md:py-20">
        <div className="prose-g360 mx-auto">
          {p.story.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
