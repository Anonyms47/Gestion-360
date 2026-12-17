"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

/**
 * Partage : feuille de partage native du téléphone (WhatsApp, etc.) quand elle
 * existe, sinon copie du lien. Le message de confirmation reflète ce qui s'est
 * réellement passé.
 */
export function ShareButton({ title, path }: { title: string; path: string }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  async function share() {
    const url = new URL(path, window.location.origin).toString();
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setState("copied");
      setTimeout(() => setState("idle"), 2500);
    } catch (e) {
      if ((e as Error).name === "AbortError") return; // partage annulé par l'utilisateur
      setState("error");
    }
  }

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={share}
        className="inline-flex min-h-11 items-center gap-2 text-[0.875rem] font-semibold text-navy underline-offset-4 hover:underline"
      >
        {state === "copied" ? <Check aria-hidden="true" className="size-4" /> : <Share2 aria-hidden="true" className="size-4" />}
        Partager
      </button>
      <span role="status" className="text-[0.8125rem] text-ink-muted">
        {state === "copied" ? "Lien copié." : state === "error" ? "Copie impossible : utilise la barre d'adresse." : ""}
      </span>
    </div>
  );
}
