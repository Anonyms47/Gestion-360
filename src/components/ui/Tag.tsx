import { cn } from "@/lib/cn";

type Tone = "neutral" | "positive" | "alert" | "muted" | "navy";

const tones: Record<Tone, string> = {
  neutral: "border-navy/30 text-navy",
  positive: "border-success text-success",
  alert: "border-error text-error",
  muted: "border-ink/30 text-ink-muted",
  navy: "border-gold/70 text-gold",
};

/** Étiquette de statut : texte explicite, jamais la couleur seule. */
export function Tag({ children, tone = "neutral", className }: { children: React.ReactNode; tone?: Tone; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center border px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
