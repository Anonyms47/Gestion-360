import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";

/**
 * Gabarit des pages juridiques : lecture sobre, et un avertissement
 * explicite tant que le texte n'a pas été validé par le BPG.
 */
export function LegalPage({
  title,
  label,
  updated,
  children,
}: {
  title: string;
  label: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="wrap pt-8 pb-24">
      <Breadcrumb items={[{ label }]} />
      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <header className="lg:col-span-4">
          <Kicker>Informations légales</Kicker>
          <h1 className="t-h2 mt-6">{title}</h1>
          <p className="mt-4 text-[0.875rem] text-ink-muted">Version de travail du {updated}</p>
          <p role="note" className="mt-8 border-l-2 border-gold pl-4 text-[0.9375rem]">
            Ce texte est un projet. Il doit être relu et validé par le BPG avant la mise en ligne publique du site. Les
            éléments entre crochets restent à compléter.
          </p>
        </header>
        <div className="prose-g360 lg:col-span-7 lg:col-start-6">{children}</div>
      </div>
    </div>
  );
}
