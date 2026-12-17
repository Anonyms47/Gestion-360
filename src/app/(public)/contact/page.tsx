import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Kicker } from "@/components/ui/Kicker";
import { ContactForm } from "@/features/contact/ContactForm";
import { isContactConfigured } from "@/features/contact/delivery";
import { getSiteSettings } from "@/lib/content/repository";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Écrire au BPG : une question sur Gestion 360, une activité, un partenariat ou une contribution Alumni.",
  path: "/contact",
});

// La disponibilité du canal dépend des variables d'environnement du serveur.
export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const configured = isContactConfigured();
  const site = await getSiteSettings();

  return (
    <div className="wrap pt-8 pb-24">
      <Breadcrumb items={[{ label: "Contact" }]} />
      <div className="mt-14 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Kicker>Nous écrire</Kicker>
          <h1 className="t-h1 mt-7">Un mot pour le BPG&nbsp;?</h1>
          <p className="t-lead mt-6 max-w-[34ch]">
            Une question, une idée d&apos;activité, une envie de contribuer : écris-nous, une personne du bureau lira ton
            message.
          </p>

          <dl className="mt-12 space-y-6 border-t border-line pt-8 text-[0.9375rem]">
            <div>
              <dt className="t-kicker text-ink-muted">E-mail du BPG</dt>
              <dd className="mt-1">
                {site.contactEmail ? (
                  <a href={`mailto:${site.contactEmail}`} className="link-underline text-navy">
                    {site.contactEmail}
                  </a>
                ) : (
                  <span className="text-ink-muted">Sera publié dès sa confirmation par le bureau.</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="t-kicker text-ink-muted">Tes données</dt>
              <dd className="mt-1 text-ink-muted">
                Nom et e-mail servent uniquement à te répondre. Rien n&apos;est revendu, rien n&apos;est publié.
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          {!configured && (
            <div role="note" className="mb-10 border border-gold bg-white p-6">
              <p className="font-semibold text-navy">La réception des messages n&apos;est pas encore activée.</p>
              <p className="mt-2 text-[0.9375rem]">
                Le formulaire est prêt, mais le BPG n&apos;a pas encore choisi le canal qui recevra les messages. Tant que
                ce n&apos;est pas fait, aucun message n&apos;est transmis, et nous préférons te le dire plutôt que
                d&apos;afficher un faux « message envoyé ».
              </p>
            </div>
          )}
          <ContactForm configured={configured} />
        </div>
      </div>
    </div>
  );
}
