import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "gold" | "outline" | "outline-light";

const base =
  "group inline-flex min-h-12 items-center justify-center gap-3 px-6 py-3 text-[0.9375rem] font-semibold tracking-[0.01em] rounded-xs";

/*
 * Au survol, le trait diagonal de la charte balaie le bouton (classe .sweep,
 * globals.css). Les couleurs d'arrivée gardent un contraste AA.
 */
const variants: Record<Variant, string> = {
  primary: "sweep bg-navy text-white [--sweep-color:var(--bpg-accent)] hover:text-navy focus-visible:text-navy",
  gold: "sweep bg-gold text-navy [--sweep-color:#ffffff]",
  outline: "sweep border border-navy text-navy [--sweep-color:var(--bpg-primary)] hover:text-white focus-visible:text-white",
  "outline-light":
    "sweep border border-white/60 text-white [--sweep-color:var(--bpg-accent)] hover:border-gold hover:text-navy focus-visible:text-navy",
};

function Arrow() {
  return (
    <ArrowRight
      aria-hidden="true"
      className="size-4 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1"
      strokeWidth={2}
    />
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  arrow?: boolean;
  children: ReactNode;
};

export function ButtonLink({ variant = "primary", arrow = true, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={cn(base, variants[variant], className)} {...props}>
      <span>{children}</span>
      {arrow && <Arrow />}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; arrow?: boolean };

export function Button({ variant = "primary", arrow = false, className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(base, variants[variant], "disabled:cursor-not-allowed disabled:opacity-60", className)}
      {...props}
    >
      <span>{children}</span>
      {arrow && <Arrow />}
    </button>
  );
}
