import Link from "next/link";
import type { Portrait } from "@/lib/content/schema";
import { Media } from "./Media";

export function PortraitCard({ portrait }: { portrait: Portrait }) {
  return (
    <article className="group relative">
      {portrait.photo && <Media media={portrait.photo} ratio="aspect-[4/5]" sizes="(min-width: 1024px) 30vw, 100vw" className="mb-5" />}
      <blockquote className="font-serif text-[1.35rem] italic leading-snug text-navy">« {portrait.quote} »</blockquote>
      <h3 className="mt-4 font-sans text-[1rem] font-semibold text-navy">
        <Link href={`/alumni/portraits/${portrait.slug}`} className="after:absolute after:inset-0 group-hover:underline">
          {portrait.name}
        </Link>
      </h3>
      <p className="text-[0.875rem] text-ink-muted">{[portrait.programLabel, portrait.promotion, portrait.role].filter(Boolean).join(" · ")}</p>
    </article>
  );
}
