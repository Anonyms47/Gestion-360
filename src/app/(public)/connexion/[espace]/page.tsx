import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { ButtonLink } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { Curve } from "@/components/editorial/Curve";
import { spaces } from "@/lib/navigation";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return spaces.map((s) => ({ espace: s.id }));
}

/** Ce que chaque espace contiendra : annoncé, jamais simulé. */
const planned: Record<(typeof spaces)[number]["id"], string[]> = {
  etudiant: ["Ma classe et ses discussions", "Emploi du temps et échéances", "Ressources par matière", "Opportunités et vie étudiante"],
  alumni: ["Ton profil et ta promotion", "L'annuaire réservé aux membres", "Opportunités et rencontres", "Le mentorat, à terme"],
  bpg: ["Les contenus du site public", "Classes, ressources et communication", "Secrétariat, finances, archives", "La passation entre mandats"],
};

function find(id: string) {
  return spaces.find((s) => s.id === id);
}

export async function generateMetadata({ params }: PageProps<"/connexion/[espace]">): Promise<Metadata> {
  const s = find((await params).espace);
  if (!s) return {};
  return pageMetadata({ title: s.name, description: `${s.name} de Gestion 360 : en préparation.`, path: s.href, noindex: true });
}

export default async function EspacePage({ params }: PageProps<"/connexion/[espace]">) {
  const s = find((await params).espace);
  if (!s) notFound();

  return (
    <div data-navy-end className="on-navy relative overflow-hidden bg-navy text-white">
      <Curve className="absolute -right-32 -bottom-24 h-[30rem] w-[36rem] opacity-50" />
      <div className="wrap relative pt-8 pb-24">
        <Breadcrumb light items={[{ label: "Se connecter", href: "/connexion" }, { label: s.name }]} />
        <div className="mt-14 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Kicker light>{s.name}</Kicker>
            <h1 className="t-h1 mt-7 text-white">{s.tagline}</h1>
            <p className="mt-6 max-w-[44ch] text-on-navy-muted">{s.text}</p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="border-t-2 border-gold pt-7" role="status">
              <p className="t-h3 text-white">Cet espace est en préparation.</p>
              <p className="mt-3 text-on-navy-muted">
                La connexion n&apos;est pas encore ouverte. Nous ne créons aucun compte et ne demandons aucun mot de passe
                d&apos;ici là. L&apos;ouverture sera annoncée par le BPG.
              </p>
              <p className="mt-8 t-kicker text-gold">Ce qu&apos;il contiendra</p>
              <ul className="mt-4 space-y-3">
                {planned[s.id].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <ButtonLink href="/connexion" variant="outline-light" arrow={false}>
                  Les autres espaces
                </ButtonLink>
                <TextLink href="/contact" light>
                  Poser une question
                </TextLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
