import { cn } from "@/lib/cn";

/**
 * La courbe bleu nuit et or de la charte : continuité et progression.
 * Utilisée comme trame de fond des grandes compositions. Décorative.
 */
export function Curve({ className, variant = "rise" }: { className?: string; variant?: "rise" | "arc" }) {
  if (variant === "arc") {
    return (
      <svg aria-hidden="true" viewBox="0 0 800 400" fill="none" className={cn("pointer-events-none", className)} preserveAspectRatio="none">
        <path d="M-20 380 C 200 80, 600 80, 820 380" stroke="#C9A35A" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 600 600" fill="none" className={cn("pointer-events-none", className)}>
      <path d="M40 640 C 140 380, 330 200, 640 120" stroke="#C9A35A" strokeWidth="4" vectorEffect="non-scaling-stroke" />
      <path d="M150 640 C 240 430, 400 290, 640 230" stroke="#C9A35A" strokeOpacity="0.3" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
