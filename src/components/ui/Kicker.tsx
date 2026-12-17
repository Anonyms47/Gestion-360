import { cn } from "@/lib/cn";
import { Diag } from "./Diag";

/** Surtitre de section, précédé du trait diagonal. */
export function Kicker({ children, light = false, className }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={cn("t-kicker flex items-center gap-3", light ? "text-gold" : "text-navy", className)}>
      <Diag className="sr-diag h-[1.1em]" />
      <span>{children}</span>
    </p>
  );
}
