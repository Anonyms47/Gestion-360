import { beforeEach, describe, expect, it, vi } from "vitest";
import { contactSchema } from "@/features/contact/schema";
import { __resetRateLimit, rateLimit } from "@/features/contact/rate-limit";

const valid = {
  name: "Awa Ndiaye",
  email: "Awa@Example.SN ",
  profile: "etudiant",
  subject: "suggestion",
  message: "Bonjour, une idée pour la semaine des gestionnaires.",
  consent: "on",
};

describe("validation du formulaire de contact", () => {
  it("accepte un message complet et normalise l'e-mail", () => {
    const r = contactSchema.safeParse(valid);
    expect(r.success).toBe(true);
    expect(r.data?.email).toBe("awa@example.sn");
  });
  it.each([
    ["name", "A"],
    ["email", "pas-un-email"],
    ["profile", "professeur"],
    ["subject", "inscription"],
    ["message", "trop court"],
    ["consent", ""],
  ])("refuse un champ %s invalide", (field, value) => {
    const r = contactSchema.safeParse({ ...valid, [field]: value });
    expect(r.success).toBe(false);
    expect(r.error?.issues[0].path[0]).toBe(field);
  });
  it("retire les caractères de contrôle", () => {
    const r = contactSchema.safeParse({ ...valid, name: "Awa\u0000 Ndiaye\u0007" });
    expect(r.data?.name).toBe("Awa Ndiaye");
  });
});

describe("limitation des envois", () => {
  beforeEach(() => __resetRateLimit());
  it("bloque au-delà de 3 envois en 10 minutes, puis relâche", () => {
    const t = 1_000_000;
    expect(rateLimit("k", { now: t }).ok).toBe(true);
    expect(rateLimit("k", { now: t + 1 }).ok).toBe(true);
    expect(rateLimit("k", { now: t + 2 }).ok).toBe(true);
    expect(rateLimit("k", { now: t + 3 }).ok).toBe(false);
    expect(rateLimit("autre", { now: t + 3 }).ok).toBe(true);
    expect(rateLimit("k", { now: t + 10 * 60 * 1000 + 5 }).ok).toBe(true);
  });
});

describe("acheminement", () => {
  it("n'envoie rien et le dit quand aucun canal n'est configuré", async () => {
    vi.stubEnv("CONTACT_DELIVERY", "");
    const { deliverContact, isContactConfigured } = await import("@/features/contact/delivery");
    expect(isContactConfigured()).toBe(false);
    const parsed = contactSchema.parse(valid);
    expect(await deliverContact(parsed)).toBe("unconfigured");
    vi.unstubAllEnvs();
  });
});
