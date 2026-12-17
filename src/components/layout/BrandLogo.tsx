import Image from "next/image";
import Link from "next/link";
import { brandLogo, type LogoVariant } from "@/lib/brand";
import { cn } from "@/lib/cn";

/**
 * Bloc de marque : logo officiel du BPG + nom du produit.
 * Tant que le fichier du logo n'est pas fourni, seul le nom « Gestion 360 »
 * est affiché, en toutes lettres, sans imitation du logo (voir lib/brand.ts).
 */
export function BrandLogo({ variant = "black", className, compact = false }: { variant?: LogoVariant; className?: string; compact?: boolean }) {
  const light = variant === "white";
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-3", className)} aria-label="Gestion 360, retour à l'accueil">
      {brandLogo && (
        <Image
          src={light ? brandLogo.white : brandLogo.black}
          alt="BPG — Bureau des Gestionnaires"
          width={brandLogo.width}
          height={brandLogo.height}
          className="h-9 w-auto"
          priority
        />
      )}
      <span className={cn("flex flex-col leading-none", brandLogo && "border-l pl-3", light ? "border-white/30" : "border-line-strong")}>
        <span className={cn("font-serif text-[1.3rem] font-semibold tracking-[-0.01em]", light ? "text-white" : "text-navy")}>
          Gestion 360
        </span>
        {!compact && (
          <span className={cn("mt-1 text-[0.6875rem] font-semibold uppercase tracking-[0.16em]", light ? "text-gold" : "text-ink-muted")}>
            Une initiative du BPG
          </span>
        )}
      </span>
    </Link>
  );
}
