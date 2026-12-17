import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Mentions légales",
  description: "Éditeur, hébergement et propriété des contenus de Gestion 360.",
  path: "/mentions-legales",
});

export default function MentionsLegales() {
  return (
    <LegalPage title="Mentions légales" label="Mentions légales" updated="17 décembre 2026">
      <h2>Éditeur</h2>
      <p>
        Gestion 360 est édité par le BPG — Bureau des Gestionnaires, association des étudiants du département Gestion de
        l&apos;École Supérieure Polytechnique de Dakar. Responsable de la publication : [à désigner par le bureau].
        Contact : [adresse e-mail officielle du BPG, à confirmer].
      </p>
      <h2>Statut du site</h2>
      <p>
        Gestion 360 est une initiative étudiante. Ce n&apos;est pas le site officiel de l&apos;ESP ni de l&apos;UCAD, et il
        ne remplace aucune démarche administrative. Les informations officielles sur les formations restent celles publiées
        par l&apos;ESP ; chaque fiche formation indique ses sources et sa date de vérification.
      </p>
      <h2>Hébergement</h2>
      <p>[Nom, adresse et contact de l&apos;hébergeur, à compléter lors du déploiement.]</p>
      <h2>Contenus et images</h2>
      <p>
        Les textes sont rédigés par l&apos;équipe de Gestion 360. Les photographies et portraits sont publiés avec
        l&apos;accord des personnes concernées et de leurs auteurs. Pour demander une correction ou un retrait, utilise la
        page Contact.
      </p>
      <p>
        Les typographies Playfair Display et Montserrat sont distribuées sous licence SIL Open Font License.
      </p>
    </LegalPage>
  );
}
