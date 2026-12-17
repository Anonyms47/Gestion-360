import type { Metadata } from "next";
import { getProjects } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { EmptyState } from "@/components/ui/EmptyState";
import { TextLink } from "@/components/ui/TextLink";
import { ProjectCard } from "@/components/editorial/ProjectCard";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Projets étudiants",
    description: "Les initiatives et projets d'entreprise portés par les étudiants du département Gestion de l'ESP.",
    path: "/projets",
    noindex: (await getProjects()).length === 0,
  });
}

export default async function ProjetsPage() {
  const projects = await getProjects();
  return (
    <>
      <header className="wrap pt-8 pb-14">
        <Breadcrumb items={[{ label: "Vie étudiante", href: "/vie-etudiante" }, { label: "Projets" }]} />
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="t-display text-navy lg:col-span-8">
            Ils <span className="italic">entreprennent.</span>
          </h1>
          <div className="lg:col-span-4">
            <Kicker>Portfolio étudiant</Kicker>
            <p className="mt-4 text-ink-muted">
              Des idées devenues projets, portées par des gestionnaires. Chaque fiche est publiée avec l&apos;accord de
              l&apos;équipe, sans information confidentielle.
            </p>
          </div>
        </div>
      </header>
      <section aria-label="Projets" className="wrap border-t border-line pt-12 pb-24">
        {projects.length === 0 ? (
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <EmptyState title="Le portfolio s'ouvre avec le projet entrepreneuriat 2027.">
                Le BPG prévoit de lancer son projet entrepreneuriat en février 2027, avec un accompagnement jusqu&apos;à
                la foire des gestionnaires et entrepreneurs en mai. Les équipes volontaires seront présentées ici.
              </EmptyState>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="font-serif text-[1.35rem] leading-snug text-navy">Tu portes déjà un projet ?</p>
              <p className="mt-2 text-ink-muted">Présente-le à la rédaction : nom, problème, solution, équipe, avancement.</p>
              <div className="mt-5">
                <TextLink href="/contact">Présenter mon projet</TextLink>
              </div>
            </div>
          </div>
        ) : (
          <div className="sr-stagger grid gap-x-10 gap-y-16 md:grid-cols-12">
            {projects.map((p, i) => (
              <div key={p.id} className={i % 3 === 0 ? "md:col-span-7" : "md:col-span-5"}>
                <ProjectCard project={p} large={i % 3 === 0} />
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
