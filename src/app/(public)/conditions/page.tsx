import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Conditions d'utilisation",
  description: "Les règles d'utilisation du site public Gestion 360.",
  path: "/conditions",
});

export default function Conditions() {
  return (
    <LegalPage title="Conditions d'utilisation" label="Conditions d'utilisation" updated="17 décembre 2026">
      <h2>Objet</h2>
      <p>
        Gestion 360 présente le département Gestion de l&apos;ESP, ses formations, sa vie étudiante, ses Alumni et les
        actions du BPG. La consultation du site public est libre et gratuite.
      </p>
      <h2>Fiabilité des informations</h2>
      <p>
        Nous vérifions les informations avant de les publier et indiquons nos sources. Elles peuvent toutefois évoluer :
        pour toute décision d&apos;orientation ou d&apos;inscription, réfère-toi aux informations officielles de l&apos;ESP.
        Le programme du BPG est prévisionnel tant que ses dates ne sont pas confirmées.
      </p>
      <h2>Réutilisation</h2>
      <p>
        Tu peux partager librement les liens du site. La reprise des textes, photos ou portraits nécessite l&apos;accord du
        BPG et, pour les images, celui des personnes et des auteurs.
      </p>
      <h2>Utilisation du formulaire</h2>
      <p>
        Le formulaire de contact sert à joindre le BPG. Les envois automatisés, abusifs ou injurieux sont filtrés et peuvent
        être bloqués.
      </p>
      <h2>Évolution</h2>
      <p>Ces conditions seront complétées à l&apos;ouverture des espaces membres. [Validation par le bureau à faire.]</p>
    </LegalPage>
  );
}
