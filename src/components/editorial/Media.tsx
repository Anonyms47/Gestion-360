import Image from "next/image";
import type { Media as MediaT } from "@/lib/content/schema";
import { cn } from "@/lib/cn";

/**
 * Image éditoriale : proportions respectées, formats AVIF/WebP via next/image,
 * chargement différé par défaut (priority pour l'image principale).
 */
export function Media({
  media,
  sizes,
  priority = false,
  className,
  ratio,
  caption = false,
}: {
  media: MediaT;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Force un cadrage (ex. "aspect-[4/3]") ; sinon proportions d'origine. */
  ratio?: string;
  caption?: boolean;
}) {
  const unoptimized = media.src.startsWith("data:");
  const img = ratio ? (
    <div className={cn("relative overflow-hidden bg-mist", ratio)}>
      <Image src={media.src} alt={media.alt} fill sizes={sizes} priority={priority} className="object-cover" unoptimized={unoptimized} />
    </div>
  ) : (
    <Image
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      sizes={sizes}
      priority={priority}
      className="h-auto w-full bg-mist"
      unoptimized={unoptimized}
    />
  );
  if (!caption || (!media.caption && !media.credit)) return <div className={className}>{img}</div>;
  return (
    <figure className={className}>
      {img}
      <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-[0.8125rem] text-ink-muted">
        {media.caption && <span>{media.caption}</span>}
        {media.credit && <span>Photo : {media.credit}</span>}
      </figcaption>
    </figure>
  );
}
