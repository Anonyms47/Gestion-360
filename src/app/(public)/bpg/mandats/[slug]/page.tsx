import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getMandate, getMandates } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { Tag } from "@/components/ui/Tag";
import { TextLink } from "@/components/ui/TextLink";
import { SourceNote } from "@/components/ui/SourceNote";
import { AnnualRoadmap } from "@/components/editorial/AnnualRoadmap";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getMandates()).map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/bpg/mandats/[slug]">): Promise<Metadata> {
  const m = await getMandate((await params).slug);
  if (!m) return {};
  return pageMetadata({ title: `BPG — ${m.label}`, description: `${m.label} du BPG : « ${m.theme} »`, path: `/bpg/mandats/${m.slug}` });
}

export default async function MandatePage({ params }: PageProps<"/bpg/mandats/[slug]">) {
  const m = await getMandate((await params).slug);
  if (!m) notFound();

  return (
    <article>
      <header className="wrap pt-8 pb-14">
        <Breadcrumb items={[{ label: "Le BPG", href: "/bpg" }, { label: m.label }]} />
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3">
              <Kicker>Mandat du BPG</Kicker>
              {m.current && <Tag>En cours</Tag>}
            </div>
            <h1 className="t-display mt-6 text-navy">
              {m.startYear}–{m.endYear}
            </h1>
            <p className="t-quote mt-6 text-navy">« {m.theme} »</p>
          </div>
          <p className="text-ink lg:col-span-4">{m.intro}</p>
        </div>
      </header>
      {m.roadmap.length > 0 && (
        <section aria-labelledby="fdr" className="border-t border-line">
          <div className="wrap py-16">
            <h2 id="fdr" className="t-h2">
              {m.roadmapLabel ?? "Feuille de route"}
            </h2>
            {m.roadmapNote && <p className="mt-3 max-w-[60ch] text-ink-muted">{m.roadmapNote}</p>}
            <div className="mt-10">
              <AnnualRoadmap activities={m.roadmap} />
            </div>
          </div>
        </section>
      )}
      <footer className="wrap flex flex-col gap-8 border-t border-line py-12 md:flex-row md:justify-between">
        <SourceNote sources={m.sources} />
        <TextLink href="/bpg">Retour à la page du BPG</TextLink>
      </footer>
    </article>
  );
}
