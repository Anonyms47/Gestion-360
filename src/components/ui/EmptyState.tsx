import { cn } from "@/lib/cn";
import { Diag } from "./Diag";

/**
 * État vide sobre : un message utile, sans illustration générique.
 * Le trait diagonal rappelle la charte.
 */
export function EmptyState({
  title,
  children,
  action,
  light = false,
  className,
}: {
  title: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative border-l-2 py-2 pl-6",
        light ? "border-gold text-on-navy-muted" : "border-navy text-ink",
        className,
      )}
      role="status"
    >
      <p className={cn("t-h3 flex items-start gap-3", light ? "text-white" : "text-navy")}>
        <Diag className="mt-1 shrink-0" />
        <span>{title}</span>
      </p>
      {children && <div className="mt-3 max-w-[60ch] text-[0.975rem] leading-relaxed">{children}</div>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
