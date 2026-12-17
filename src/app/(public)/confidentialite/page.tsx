import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Confidentialité",
  description: "Quelles données Gestion 360 traite, pourquoi, et comment exercer tes droits.",
  path: "/confidentialite",
});

export default function Confidentialite() {
  return (
    <LegalPage title="Confidentialité" label="Confidentialité" updated="17 décembre 2026">
      <h2>En bref</h2>
      <ul>
        <li>Le site public ne demande aucun compte et ne dépose aucun cookie publicitaire ni de mesure d&apos;audience.</li>
        <li>Le formulaire de contact ne collecte que ton nom, ton e-mail, ton profil, l&apos;objet et ton message.</li>
        <li>Ces données servent uniquement à te répondre. Elles ne sont ni revendues, ni publiées.</li>
      </ul>
      <h2>Formulaire de contact</h2>
      <p>
        Responsable du traitement : le BPG — Bureau des Gestionnaires. Base : ton accord, donné en cochant la case du
        formulaire. Durée de conservation : [à fixer par le bureau, par exemple 12 mois après la réponse]. Ton adresse IP
        n&apos;est pas enregistrée : seule une empreinte temporaire, gardée en mémoire quelques minutes, sert à limiter les
        envois abusifs.
      </p>
      <h2>Tes droits</h2>
      <p>
        Tu peux demander l&apos;accès, la rectification ou la suppression de tes données en écrivant au BPG via la page
        Contact. Au Sénégal, la protection des données personnelles relève de la loi n° 2008-12 et de la Commission de
        Protection des Données Personnelles (CDP). Les formalités éventuelles auprès de la CDP restent à vérifier par le
        bureau avant l&apos;ouverture du formulaire.
      </p>
      <h2>Portraits et photos</h2>
      <p>
        Aucun portrait n&apos;est publié sans l&apos;accord écrit de la personne. Pour retirer une photo où tu apparais,
        écris-nous : elle sera retirée.
      </p>
      <h2>Espaces membres</h2>
      <p>
        Les espaces Étudiant, Alumni et BPG ne sont pas encore ouverts. Cette page sera complétée avant leur ouverture.
      </p>
    </LegalPage>
  );
}
