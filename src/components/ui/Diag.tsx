import { cn } from "@/lib/cn";

/** Le trait diagonal de la charte BPG : élan et innovation. Purement décoratif. */
export function Diag({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("diag", className)} />;
}
