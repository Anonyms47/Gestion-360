"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendContact } from "./actions";
import { profiles, subjects } from "./options";
import type { ContactState } from "./schema";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const initial: ContactState = { status: "idle" };

const field =
  "block w-full rounded-xs border border-line-strong bg-white px-4 py-3 text-[1rem] text-ink transition-colors duration-150 placeholder:text-ink-muted/70 hover:border-navy focus:border-navy focus:outline-none aria-[invalid=true]:border-error";

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[0.875rem] font-semibold text-navy">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-[0.875rem] text-ink-muted">
          {hint}
        </p>
      )}
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[0.875rem] font-medium text-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ configured }: { configured: boolean }) {
  const [state, action, pending] = useActionState(sendContact, initial);
  const startedRef = useRef<HTMLInputElement>(null);
  const shownAt = useRef(0);
  const statusRef = useRef<HTMLDivElement>(null);

  // Horodatage posé côté client : un envoi en moins de 2,5 s trahit un robot.
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);
  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  const errors = state.status === "invalid" ? state.errors : {};
  const values = "values" in state ? state.values : {};
  const describe = (id: keyof typeof errors, hint = false) =>
    [hint ? `${id}-hint` : null, errors[id] ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;

  if (state.status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border-l-2 border-success py-2 pl-6 focus:outline-none">
        <p className="t-h3 text-navy">Message reçu.</p>
        <p className="mt-3 max-w-[52ch]">
          Ton message est bien arrivé au BPG. Une personne de l&apos;équipe te répondra à l&apos;adresse indiquée.
        </p>
      </div>
    );
  }

  return (
    <form
      action={action}
      onSubmit={() => {
        if (startedRef.current) startedRef.current.value = String(shownAt.current);
      }}
      noValidate className="space-y-7" aria-describedby={configured ? undefined : "contact-off"}>
      <div ref={statusRef} tabIndex={-1} className="focus:outline-none" aria-live="polite">
        {state.status === "invalid" && (
          <p className="border-l-2 border-error pl-4 text-[0.9375rem] text-error">
            Quelques champs sont à corriger avant l&apos;envoi.
          </p>
        )}
        {state.status === "rate-limited" && (
          <p className="border-l-2 border-error pl-4 text-[0.9375rem] text-error">
            Plusieurs messages viennent d&apos;être envoyés depuis ta connexion. Réessaie dans une dizaine de minutes.
          </p>
        )}
        {state.status === "unavailable" && (
          <p className="border-l-2 border-gold pl-4 text-[0.9375rem]">
            <strong className="text-navy">Ton message n&apos;a pas été envoyé.</strong> La réception des messages
            n&apos;est pas encore activée sur Gestion 360. Ton texte est conservé ci-dessous : copie-le si tu veux le
            garder.
          </p>
        )}
        {state.status === "error" && (
          <p className="border-l-2 border-error pl-4 text-[0.9375rem] text-error">
            L&apos;envoi a échoué de notre côté. Ton texte est conservé : réessaie dans un instant.
          </p>
        )}
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <Field id="name" label="Nom" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            defaultValue={values.name}
            aria-invalid={!!errors.name}
            aria-describedby={describe("name")}
            className={field}
          />
        </Field>
        <Field id="email" label="E-mail" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={160}
            defaultValue={values.email}
            aria-invalid={!!errors.email}
            aria-describedby={describe("email")}
            className={field}
          />
        </Field>
      </div>

      <fieldset aria-describedby={errors.profile ? "profile-error" : undefined}>
        <legend className="text-[0.875rem] font-semibold text-navy">Tu es</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {Object.entries(profiles).map(([value, label]) => (
            <label key={value} className="relative cursor-pointer">
              <input
                type="radio"
                name="profile"
                value={value}
                defaultChecked={values.profile === value}
                className="peer absolute inset-0 opacity-0"
              />
              <span className="inline-flex min-h-11 items-center rounded-xs border border-line-strong px-4 text-[0.9375rem] transition-colors duration-150 peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-hover:border-navy peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold">
                {label}
              </span>
            </label>
          ))}
        </div>
        {errors.profile && (
          <p id="profile-error" className="mt-2 text-[0.875rem] font-medium text-error">
            {errors.profile}
          </p>
        )}
      </fieldset>

      <Field id="subject" label="Objet" error={errors.subject}>
        <select
          id="subject"
          name="subject"
          required
          defaultValue={values.subject ?? ""}
          aria-invalid={!!errors.subject}
          aria-describedby={describe("subject")}
          className={cn(field, "appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10")}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%230B1F3B' stroke-width='1.6'/%3E%3C/svg%3E\")",
          }}
        >
          <option value="" disabled>
            Choisis un objet
          </option>
          {Object.entries(subjects).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label="Message" hint="Entre 20 et 3 000 caractères." error={errors.message}>
        <textarea
          id="message"
          name="message"
          required
          rows={7}
          maxLength={3000}
          defaultValue={values.message}
          aria-invalid={!!errors.message}
          aria-describedby={describe("message", true)}
          className={cn(field, "resize-y")}
        />
      </Field>

      {/* Pot de miel : invisible et ignoré par les lecteurs d'écran. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Ne pas remplir</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={startedRef} type="hidden" name="started" defaultValue="" />

      <div>
        <label className="flex items-start gap-3 text-[0.9375rem]">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-0.5 size-6 shrink-0 accent-[#0B1F3B]"
          />
          <span>
            J&apos;accepte que le BPG utilise mon nom et mon e-mail uniquement pour répondre à ce message.{" "}
            <a href="/confidentialite" className="link-underline text-navy">
              Confidentialité
            </a>
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-2 text-[0.875rem] font-medium text-error">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-5 border-t border-line pt-7">
        <Button type="submit" disabled={pending} variant={configured ? "primary" : "outline"} arrow>
          {pending ? "Envoi…" : "Envoyer"}
        </Button>
        {!configured && (
          <p id="contact-off" className="max-w-[42ch] text-[0.875rem] text-ink-muted">
            Réception pas encore activée : le formulaire vérifie ton message mais ne peut pas encore le transmettre.
          </p>
        )}
      </div>
    </form>
  );
}
