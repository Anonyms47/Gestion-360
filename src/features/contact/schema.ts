import { z } from "zod";
import { profiles, subjects } from "./options";

export { profiles, subjects };

/** Supprime les caractères de contrôle (hors retours à la ligne) et les espaces superflus. */
const clean = (s: string) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();

export const contactSchema = z.object({
  name: z
    .string()
    .transform(clean)
    .pipe(z.string().min(2, "Indique ton nom (2 caractères minimum).").max(80, "Ton nom est trop long (80 caractères maximum).")),
  email: z
    .string()
    .transform((s) => clean(s).toLowerCase())
    .pipe(z.email("Cette adresse e-mail ne semble pas valide.").max(160)),
  profile: z.enum(Object.keys(profiles) as [keyof typeof profiles, ...(keyof typeof profiles)[]], {
    error: "Choisis le profil qui te correspond.",
  }),
  subject: z.enum(Object.keys(subjects) as [keyof typeof subjects, ...(keyof typeof subjects)[]], {
    error: "Choisis l'objet de ton message.",
  }),
  message: z
    .string()
    .transform(clean)
    .pipe(z.string().min(20, "Ton message est un peu court (20 caractères minimum).").max(3000, "Ton message dépasse 3 000 caractères.")),
  consent: z.literal("on", { error: "Merci d'accepter l'utilisation de tes données pour te répondre." }),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<keyof ContactInput, string>>; values: Record<string, string> }
  | { status: "rate-limited" }
  | { status: "unavailable"; values: Record<string, string> }
  | { status: "error"; values: Record<string, string> }
  | { status: "sent" };
