import Link from "next/link";
import { Curve } from "@/components/editorial/Curve";
import { Kicker } from "@/components/ui/Kicker";
import { ButtonLink } from "@/components/ui/Button";

const routes = [
  ["/formations", "Les formations"],
  ["/vie-etudiante", "La vie étudiante"],
  ["/bpg", "Le BPG"],
  ["/recherche", "Rechercher"],
] as const;

/** Page introuvable : identité BPG, et des chemins pour repartir. */
export function NotFoundContent() {
  return (
    <section className="on-navy relative overflow-hidden border-b border-white/10 bg-navy text-white">
      <Curve className="curve-draw absolute -bottom-48 -left-48 h-[26rem] w-[32rem] opacity-30" />
      <span
        aria-hidden="true"
        className="outline-numeral absolute -right-[0.05em] top-1/2 hidden -translate-y-1/2 text-[clamp(12rem,8rem+14vw,26rem)] [--numeral-stroke:color-mix(in_srgb,var(--bpg-accent)_26%,transparent)] lg:block"
      >
        404
      </span>
      <div className="wrap relative grid gap-12 py-24 md:py-32 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Kicker light>Erreur 404</Kicker>
          <h1 className="t-display mt-7 text-white">
            Cette page n&apos;existe pas <span className="italic text-gold">ou plus.</span>
          </h1>
          <p className="mt-6 max-w-[44ch] text-on-navy-muted">
            Le lien est peut-être ancien, ou le contenu n&apos;a pas encore été publié. Reprends depuis l&apos;accueil ou
            l&apos;une des rubriques.
          </p>
          <div className="mt-10">
            <ButtonLink href="/" variant="gold">
              Retour à l&apos;accueil
            </ButtonLink>
          </div>
        </div>
        <nav aria-label="Rubriques principales" className="self-end lg:col-span-4 lg:col-start-9">
          <ul className="border-t border-white/20">
            {routes.map(([href, label]) => (
              <li key={href} className="border-b border-white/20">
                <Link href={href} className="row-sweep group flex min-h-14 items-center justify-between font-serif text-[1.25rem] text-white hover:text-gold">
                  <span className="row-shift">{label}</span>
                  <span aria-hidden="true" className="h-4 w-px skew-x-[-22deg] bg-gold transition-all duration-200 group-hover:h-6 group-hover:w-[3px]" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
