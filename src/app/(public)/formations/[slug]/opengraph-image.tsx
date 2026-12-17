import { getProgram, getPrograms } from "@/lib/content/repository";
import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Fiche formation — Gestion 360";

export async function generateStaticParams() {
  return (await getPrograms()).map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getProgram((await params).slug);
  return renderOgImage({ kicker: p ? `Formation · ${p.acronym}` : "Formation", title: p?.name ?? "Gestion 360" });
}
