import type { LevelId } from "@/lib/content/schema";
import { levelIds } from "@/lib/content/ids";
import { cn } from "@/lib/cn";

/**
 * Pictogramme de niveau : trois marches (Bac+2, Bac+3, Bac+5), pleines jusqu'au
 * niveau de la formation. Toujours décoratif : le niveau est écrit à côté.
 */
export function LevelStair({ level, light = false, className }: { level?: LevelId; light?: boolean; className?: string }) {
  const reached = level ? levelIds.indexOf(level) : -1;
  return (
    <span aria-hidden="true" className={cn("inline-flex items-end gap-[3px]", className)}>
      {levelIds.map((id, i) => (
        <span
          key={id}
          className={cn(
            "block w-[7px] origin-bottom",
            i <= reached ? (i === reached ? "bg-gold" : light ? "bg-white" : "bg-navy") : light ? "bg-white/20" : "bg-line-strong",
          )}
          style={{ height: `${(i + 1) * 6}px` }}
        />
      ))}
    </span>
  );
}
