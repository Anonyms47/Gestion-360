import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { Tag } from "@/components/ui/Tag";
import { spaces } from "@/lib/navigation";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Se connecter",
  description: "Les espaces Étudiant, Alumni et BPG de Gestion 360, en préparation.",
  path: "/connexion",
  noindex: true,
});

export default function ConnexionPage() {
  return (
    <div className="bg-mist">
      <div className="wrap pt-8 pb-24">
        <Breadcrumb items={[{ label: "Se connecter" }]} />
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>Une porte, trois univers</Kicker>
            <h1 className="t-h1 mt-7">Choisis ton espace.</h1>
          </div>
          <p className="max-w-[46ch] text-[0.9375rem] lg:col-span-5">
            Les trois espaces membres sont en préparation. Aucun compte n&apos;est encore ouvert : tu trouveras ici leur
            contenu prévu, et cette page t&apos;y mènera dès leur ouverture.
          </p>
        </div>

        <ol className="mt-14 border-t-2 border-navy">
          {spaces.map((s, i) => (
            <li key={s.id} className="border-b border-line-strong">
              <Link
                href={s.href}
                className="row-sweep group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 gap-y-3 py-8 [--row-sweep-color:#ffffff] md:grid-cols-[4rem_minmax(0,5fr)_minmax(0,6fr)_auto] md:gap-x-8 md:py-10"
              >
                <span aria-hidden="true" className="self-start pt-2 text-[0.875rem] font-semibold tabular-nums text-ink-muted md:self-center md:pt-0">
                  0{i + 1}
                </span>
                <span className="row-shift block">
                  <span className="block font-serif text-[clamp(2.5rem,1.6rem+3.6vw,4.75rem)] leading-[0.95] text-navy">{s.short}</span>
                  <span className="mt-2 block font-serif text-[1.15rem] italic text-navy md:hidden">{s.tagline}</span>
                </span>
                <span className="col-span-2 col-start-2 block md:col-span-1 md:col-start-auto">
                  <span className="hidden font-serif text-[1.35rem] italic leading-snug text-navy md:block">{s.tagline}</span>
                  <span className="block text-[0.9375rem] text-ink-muted md:mt-2">{s.text}</span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="row-start-1 col-start-3 size-6 self-start text-navy transition-transform duration-200 group-hover:translate-x-1 md:row-start-auto md:col-start-auto md:self-center"
                />
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-6 flex flex-wrap items-center gap-3 text-[0.875rem] text-ink-muted">
          <Tag tone="muted" className="whitespace-nowrap">En préparation</Tag> Les trois espaces, sans exception : aucun mot de passe n&apos;est demandé ici.
        </p>
      </div>
    </div>
  );
}
