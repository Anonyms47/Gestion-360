import { cn } from "@/lib/cn";

/**
 * La courbe de la charte BPG (continuité et progression) : deux lames qui
 * montent de gauche à droite et s'affinent, l'une claire, l'autre or.
 * Redessinée en vecteur d'après la planche d'identité. Toujours posée sur
 * un aplat bleu nuit, où la lame bleu nuit de la planche devient un voile clair.
 * Décorative.
 */
export function Curve({ className, variant = "rise" }: { className?: string; variant?: "rise" | "arc" | "frame" }) {
  if (variant === "frame") {
    // Version de la planche posée sur une photographie : la lame bleu nuit
    // redevient bleu nuit, la lame or l'accompagne. Elle cadre l'image par le bas.
    return (
      <svg aria-hidden="true" viewBox="0 0 400 200" className={cn("pointer-events-none", className)} preserveAspectRatio="none">
        <path d="M0 200 L0 120 C 110 92, 250 44, 400 0 C 270 70, 140 150, 70 200 Z" fill="#0B1F3B" />
        <path d="M70 200 C 150 146, 270 74, 400 0 C 300 92, 200 160, 150 200 Z" fill="#C9A35A" />
      </svg>
    );
  }
  if (variant === "arc") {
    // Version allongée, pour les bas de sections larges.
    return (
      <svg aria-hidden="true" viewBox="0 0 800 160" className={cn("pointer-events-none", className)} preserveAspectRatio="none">
        <path d="M0 160 C 220 70, 520 28, 800 18 C 540 46, 270 104, 120 160 Z" fill="#FFFFFF" fillOpacity="0.07" />
        <path d="M210 160 C 400 82, 620 44, 800 40 C 640 66, 450 112, 330 160 Z" fill="#C9A35A" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className={cn("pointer-events-none", className)} preserveAspectRatio="xMaxYMax meet">
      <path d="M0 300 C 80 168, 220 70, 400 24 C 240 84, 120 180, 52 300 Z" fill="#FFFFFF" fillOpacity="0.08" />
      <path d="M120 300 C 190 186, 300 106, 400 74 C 300 120, 216 200, 168 300 Z" fill="#C9A35A" />
    </svg>
  );
}
