import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

/** Lien éditorial : texte + flèche, soulignement or au survol. */
export function TextLink({
  className,
  children,
  light = false,
  ...props
}: ComponentProps<typeof Link> & { light?: boolean }) {
  return (
    <Link
      className={cn(
        "group inline-flex items-center gap-2 py-1 font-semibold",
        light ? "text-white" : "text-navy",
        className,
      )}
      {...props}
    >
      <span className="link-underline pb-0.5">{children}</span>
      <ArrowRight
        aria-hidden="true"
        className={cn("size-4 transition-transform duration-200 group-hover:translate-x-1", light ? "text-gold" : "text-navy")}
        strokeWidth={2}
      />
    </Link>
  );
}
