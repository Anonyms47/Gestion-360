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

        <ol className="mt-14 grid border-t-2 border-navy md:grid-cols-3">
          {spaces.map((s, i) => (
            <li key={s.id} className="border-b border-line md:border-b-0 md:border-r md:last:border-r-0">
              <Link
                href={s.href}
                className="door group flex h-full flex-col gap-6 bg-white p-7 md:min-h-[22rem] md:p-9 [&_*]:transition-colors [&_*]:duration-200"
              >
                <span className="mb-6 flex items-center justify-between md:mb-10">
                  <span aria-hidden="true" className="font-serif text-[2.5rem] leading-none text-navy group-hover:text-gold">0{i + 1}</span>
                  <Tag tone="muted" className="group-hover:border-white/40 group-hover:text-on-navy-muted">En préparation</Tag>
                </span>
                <span>
                  <span className="block font-serif text-[1.75rem] text-navy group-hover:text-white">{s.name}</span>
                  <span className="mt-2 block font-serif italic text-ink-muted group-hover:text-gold">{s.tagline}</span>
                  <span className="mt-4 block text-[0.9375rem] text-ink group-hover:text-on-navy-muted">{s.text}</span>
                </span>
                <span className="mt-auto flex items-center gap-2 text-[0.875rem] font-semibold text-navy group-hover:text-white">
                  Voir l&apos;espace
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
