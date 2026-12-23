import type { Metadata } from "next";
import { getProjects } from "@/lib/content/repository";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { RubricWaiting } from "@/components/editorial/RubricWaiting";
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
          <RubricWaiting
            statement={<>Le portfolio s&apos;ouvre avec le projet entrepreneuriat. <span className="italic">Lancement prévu en février 2027.</span></>}
            promises={[
              "Les projets accompagnés par le BPG, de l'idée jusqu'à la foire de mai.",
              "Pour chacun : le problème, la solution, l'équipe et l'avancement.",
              "Uniquement les équipes volontaires, sans information confidentielle.",
            ]}
            proposeTitle="Tu portes déjà un projet ?"
            proposeText="Présente-le à la rédaction : nom, problème, solution, équipe, avancement."
            proposeLabel="Présenter mon projet"
            meanwhile={[
              { label: "L'univers Entrepreneuriat de la saison", href: "/vie-etudiante#saison" },
              { label: "La feuille de route du BPG", href: "/bpg#feuille-de-route" },
              { label: "Les formations en management", href: "/formations?domaine=management" },
            ]}
          />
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
