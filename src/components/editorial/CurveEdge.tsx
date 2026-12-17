import { cn } from "@/lib/cn";

/**
 * Bord de section en courbe : l'aplat bleu nuit se termine sur la courbe de la
 * charte, qui monte de gauche à droite, soulignée d'un filet or qui se trace
 * au défilement. Sert de transition entre une section bleu nuit et la suivante.
 * Décoratif.
 */
export function CurveEdge({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={cn("pointer-events-none block h-[clamp(3rem,7vw,7rem)] w-full", flip && "-scale-x-100", className)}
    >
      <path d="M0 0 H1440 V18 C 1060 30, 560 64, 0 120 Z" fill="#0B1F3B" />
      <path
        className="sr-curve"
        d="M0 120 C 560 64, 1060 30, 1440 18"
        fill="none"
        stroke="#C9A35A"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
