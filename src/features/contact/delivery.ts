import "server-only";
import type { ContactInput } from "./schema";

/**
 * Acheminement des messages de contact.
 *
 * Aucun canal n'est actif par défaut : tant que le BPG n'a pas choisi
 * où recevoir les messages (et validé le traitement des données),
 * le formulaire refuse honnêtement l'envoi au lieu de simuler un succès.
 *
 * Canal prêt à l'emploi : CONTACT_DELIVERY=supabase
 *   + SUPABASE_SECRET_KEY (clé serveur, jamais exposée au navigateur)
 *   + migration supabase/migrations/*_contact_requests.sql appliquée.
 */
export type DeliveryResult = "sent" | "unconfigured" | "failed";

export function isContactConfigured() {
  return (
    process.env.CONTACT_DELIVERY === "supabase" &&
    !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
    !!process.env.SUPABASE_SECRET_KEY
  );
}

export async function deliverContact(input: ContactInput): Promise<DeliveryResult> {
  if (!isContactConfigured()) return "unconfigured";
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/contact_requests`, {
      method: "POST",
      headers: {
        apikey: process.env.SUPABASE_SECRET_KEY!,
        Authorization: `Bearer ${process.env.SUPABASE_SECRET_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name: input.name,
        email: input.email,
        profile: input.profile,
        subject: input.subject,
        message: input.message,
      }),
      cache: "no-store",
    });
    return res.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
