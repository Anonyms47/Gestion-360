"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Media } from "@/lib/content/schema";

/**
 * Album photo : grille responsive + visionneuse plein écran.
 * Navigation au clavier (← → Échap), boutons tactiles, focus rendu au déclencheur.
 * Aucun zoom agressif : la photo est simplement affichée en entier.
 */
export function GalleryLightbox({ photos, title }: { photos: Media[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggers = useRef<Array<HTMLButtonElement | null>>([]);

  const open = index !== null;
  const close = useCallback(() => setIndex(null), []);
  const go = useCallback((delta: number) => setIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  const [lastIndex, setLastIndex] = useState<number | null>(null);
  if (index !== null && index !== lastIndex) setLastIndex(index);

  const current = index !== null ? photos[index] : null;

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
        {photos.map((p, i) => (
          <li key={`${p.src.slice(-24)}-${i}`} className="break-inside-avoid">
            <button
              ref={(el) => {
                triggers.current[i] = el;
              }}
              type="button"
              onClick={() => setIndex(i)}
              className="group block w-full text-left"
              aria-label={`Agrandir la photo ${i + 1} sur ${photos.length}${p.alt ? ` : ${p.alt}` : ""}`}
            >
              <Image
                src={p.src}
                alt=""
                width={p.width}
                height={p.height}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                loading="lazy"
                className="h-auto w-full bg-mist transition-opacity duration-200 group-hover:opacity-90"
                unoptimized={p.src.startsWith("data:")}
              />
              {p.caption && <span className="mt-2 block text-[0.8125rem] text-ink-muted">{p.caption}</span>}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`Visionneuse : ${title}`}
        onClose={() => {
          close();
          if (lastIndex !== null) triggers.current[lastIndex]?.focus();
        }}
        className="on-navy m-0 h-dvh max-h-none w-screen max-w-none bg-navy p-0 text-white backdrop:bg-navy"
      >
        {current && index !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <p className="text-[0.875rem] tabular-nums text-on-navy-muted" aria-live="polite">
                Photo {index + 1} sur {photos.length}
              </p>
              <button type="button" onClick={close} className="inline-flex size-11 items-center justify-center" aria-label="Fermer la visionneuse">
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>
            <figure className="relative flex min-h-0 flex-1 flex-col items-center justify-center px-14 sm:px-20">
              <div className="relative h-full w-full">
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  unoptimized={current.src.startsWith("data:")}
                />
              </div>
              {(current.caption || current.credit) && (
                <figcaption className="max-w-[70ch] px-2 py-4 text-center text-[0.875rem] text-on-navy-muted">
                  {current.caption}
                  {current.credit && <span className="block">Photo : {current.credit}</span>}
                </figcaption>
              )}
            </figure>
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="absolute left-1 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center sm:left-4"
                  aria-label="Photo précédente"
                >
                  <ChevronLeft className="size-7" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="absolute right-1 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center sm:right-4"
                  aria-label="Photo suivante"
                >
                  <ChevronRight className="size-7" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
