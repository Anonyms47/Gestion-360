import Link from "next/link";
import type { Project } from "@/lib/content/schema";
import { Media } from "./Media";

export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <article className="group relative">
      {project.cover ? (
        <Media media={project.cover} ratio={large ? "aspect-[4/3]" : "aspect-square"} sizes="(min-width: 1024px) 50vw, 100vw" />
      ) : (
        <div className="on-navy pattern-diag flex aspect-[4/3] items-end bg-navy p-6">
          <span className="font-serif text-[2rem] text-white">{project.name}</span>
        </div>
      )}
      <p className="t-kicker mt-5 text-ink-muted">
        {project.sector} · {project.stage}
      </p>
      <h3 className="t-h3 mt-2">
        <Link href={`/projets/${project.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-gold group-hover:decoration-2 group-hover:underline-offset-4">
          {project.name}
        </Link>
      </h3>
      <p className="mt-2 text-ink-muted">{project.tagline}</p>
    </article>
  );
}
