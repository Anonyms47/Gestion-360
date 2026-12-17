import { isPreviewContent } from "@/lib/content/repository";

/** Bandeau visible uniquement quand les données d'exemple sont chargées. */
export function PreviewBanner() {
  if (!isPreviewContent()) return null;
  return (
    <div role="note" className="bg-gold px-4 py-2 text-center text-[0.8125rem] font-semibold text-navy">
      Prévisualisation : ce site affiche des données d&apos;exemple fictives, à ne pas publier.
    </div>
  );
}
