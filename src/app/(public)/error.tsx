"use client";

import { useEffect } from "react";
import { Kicker } from "@/components/ui/Kicker";
import { Button, ButtonLink } from "@/components/ui/Button";

export default function PublicError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="wrap py-24 md:py-32">
      <Kicker>Erreur</Kicker>
      <h1 className="t-h1 mt-7 max-w-[20ch]">Cette page n&apos;a pas pu s&apos;afficher.</h1>
      <p className="mt-6 max-w-[48ch]">
        Le problème vient de notre côté, ou de la connexion. Réessaie dans un instant ; si cela persiste, signale-le au
        BPG.
      </p>
      {error.digest && <p className="mt-3 text-[0.8125rem] text-ink-muted">Référence : {error.digest}</p>}
      <div className="mt-10 flex flex-wrap gap-4">
        <Button onClick={reset}>Réessayer</Button>
        <ButtonLink href="/" variant="outline" arrow={false}>
          Accueil
        </ButtonLink>
      </div>
    </div>
  );
}
