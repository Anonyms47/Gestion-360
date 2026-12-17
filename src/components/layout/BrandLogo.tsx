import Image from "next/image";
import Link from "next/link";
import { brandLogo, type LogoVariant } from "@/lib/brand";
import { cn } from "@/lib/cn";

/**
 * Bloc de marque : logo officiel du BPG, puis le nom du produit, plus discret.
 * Gestion 360 est le nom du portail porté par le BPG : il ne concurrence pas le logo.
 */
export function BrandLogo({
  variant = "black",
  size = "md",
  className,
}: {
  variant?: LogoVariant;
  size?: "md" | "lg";
  className?: string;
}) {
  const light = variant === "white";
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-3", className)} aria-label="Gestion 360, une initiative du BPG — accueil">
      {brandLogo ? (
        <>
          <Image
            src={light ? brandLogo.white : brandLogo.black}
            alt=""
            width={brandLogo.width}
            height={brandLogo.height}
            sizes={size === "lg" ? "160px" : "96px"}
            className={cn("w-auto shrink-0", size === "lg" ? "h-24" : "h-12 md:h-14")}
            priority={size !== "lg"}
          />
          <span
            className={cn(
              "border-l pl-3 font-serif leading-none tracking-[-0.01em]",
              size === "lg" ? "text-[1.25rem]" : "text-[1rem]",
              light ? "border-white/30 text-white" : "border-line-strong text-navy",
            )}
          >
            Gestion 360
          </span>
        </>
      ) : (
        <span className={cn("font-serif text-[1.3rem] font-semibold", light ? "text-white" : "text-navy")}>Gestion 360</span>
      )}
    </Link>
  );
}
