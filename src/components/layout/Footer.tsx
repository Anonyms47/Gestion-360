import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { Curve } from "@/components/editorial/Curve";
import { mainNav, spaces } from "@/lib/navigation";
import { siteSettingsData } from "@/content/site";

const more = [
  { href: "/actualites", label: "Actualités" },
  { href: "/evenements", label: "Événements" },
  { href: "/projets", label: "Projets étudiants" },
  { href: "/galerie", label: "Galerie" },
  { href: "/recherche", label: "Recherche" },
];

const legal = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/confidentialite", label: "Confidentialité" },
  { href: "/conditions", label: "Conditions d'utilisation" },
];

export function Footer() {
  const socials = siteSettingsData.socialLinks;
  return (
    <footer className="on-navy relative overflow-hidden bg-navy text-white">
      {/* La courbe bleu nuit et or : continuité */}
      <Curve className="sr-curve absolute -right-10 -top-6 h-[16rem] w-[22rem] opacity-90 [mask-image:linear-gradient(to_top,transparent,black_50%)]" />

      <div className="wrap relative pt-16 pb-10 md:pt-24">
        <p className="sr-rise t-h2 max-w-[18ch] font-serif text-white">
          Une formation. Une communauté. <span className="text-gold">Toute une vie.</span>
        </p>

        <div className="mt-14 grid gap-12 border-t border-white/15 pt-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <BrandLogo variant="white" size="lg" />
            <p className="mt-6 max-w-[34ch] text-[0.9375rem] leading-relaxed text-on-navy-muted">
              Gestion 360 est une initiative du BPG dédiée à la communauté du département Gestion de l&apos;ESP.
            </p>
            <p className="mt-4 text-[0.875rem] text-on-navy-muted">
              Mandat 2026-2027 · <span className="text-gold">{siteSettingsData.mandateTheme}</span>
            </p>
          </div>

          <nav aria-label="Plan du site" className="grid grid-cols-2 gap-8 md:col-span-5">
            <div>
              <p className="t-kicker mb-4 text-gold">Explorer</p>
              <ul className="space-y-2.5 text-[0.9375rem]">
                {mainNav.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-6 items-center text-white/85 transition-colors hover:text-gold">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="t-kicker mb-4 text-gold">Au quotidien</p>
              <ul className="space-y-2.5 text-[0.9375rem]">
                {more.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-6 items-center text-white/85 transition-colors hover:text-gold">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="md:col-span-3">
            <p className="t-kicker mb-4 text-gold">Espaces membres</p>
            <ul className="space-y-2.5 text-[0.9375rem]">
              {spaces.map((s) => (
                <li key={s.id}>
                  <Link href={s.href} className="inline-flex min-h-6 items-center text-white/85 transition-colors hover:text-gold">{s.name}</Link>
                  <span className="ml-2 text-[0.75rem] text-on-navy-muted">en préparation</span>
                </li>
              ))}
            </ul>
            <p className="t-kicker mt-8 mb-3 text-gold">Nous écrire</p>
            <Link href="/contact" className="text-[0.9375rem] text-white/85 underline decoration-gold underline-offset-4 hover:text-gold">
              Formulaire de contact
            </Link>
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-4 text-[0.875rem]">
                {socials.filter((s) => s.verified).map((s) => (
                  <li key={s.url}>
                    <a href={s.url} rel="noopener noreferrer" className="inline-flex min-h-6 items-center text-white/85 hover:text-gold">{s.network}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 text-[0.8125rem] text-on-navy-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} BPG — Bureau des Gestionnaires. Gestion 360 n&apos;est pas le site officiel de l&apos;ESP ni de l&apos;UCAD.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-6 items-center hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
