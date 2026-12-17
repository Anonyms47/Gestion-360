"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { contactSchema, type ContactInput, type ContactState } from "./schema";
import { rateLimit } from "./rate-limit";
import { deliverContact } from "./delivery";

const FIELDS = ["name", "email", "profile", "subject", "message"] as const;

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = Object.fromEntries(FIELDS.map((f) => [f, String(formData.get(f) ?? "").slice(0, 3200)]));

  // Pot de miel : un champ invisible que seuls les robots remplissent.
  // On répond comme si tout allait bien, sans rien enregistrer.
  if (String(formData.get("website") ?? "") !== "") return { status: "idle" };

  // Envoi trop rapide après l'affichage du formulaire : comportement de robot.
  const started = Number(formData.get("started"));
  if (!Number.isFinite(started) || Date.now() - started < 2500) {
    return { status: "invalid", errors: { message: "Prends quelques secondes pour relire ton message, puis renvoie-le." }, values };
  }

  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const errors: Partial<Record<keyof ContactInput, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactInput;
      if (key && !errors[key]) errors[key] = issue.message;
    }
    return { status: "invalid", errors, values };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? h.get("x-real-ip") ?? "local").split(",")[0].trim();
  // On ne conserve pas l'adresse IP : seulement une empreinte, en mémoire.
  const key = createHash("sha256").update(ip).digest("hex").slice(0, 16);
  if (!rateLimit(key).ok) return { status: "rate-limited" };

  const result = await deliverContact(parsed.data);
  if (result === "unconfigured") return { status: "unavailable", values };
  if (result === "failed") return { status: "error", values };
  return { status: "sent" };
}
