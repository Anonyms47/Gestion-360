"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Fenêtre modale accessible, fondée sur l'élément natif <dialog> :
 * piège de focus, fermeture avec Échap et retour du focus gérés par le navigateur.
 */
export function Modal({
  open,
  onClose,
  title,
  children,
  className,
  dark = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => {
        // Clic sur le fond (hors du contenu) : fermeture.
        if (e.target === ref.current) onClose();
      }}
      className={cn(
        "m-auto max-h-[92dvh] w-[min(100%-1.5rem,64rem)] overflow-auto p-0 backdrop:bg-navy/70",
        dark ? "on-navy bg-navy text-white" : "bg-white text-ink",
        className,
      )}
    >
      <div className={cn("sticky top-0 z-10 flex items-center justify-between gap-4 border-b px-5 py-3 sm:px-8", dark ? "border-white/15 bg-navy" : "border-line bg-white")}>
        <p className={cn("t-kicker", dark ? "text-gold" : "text-navy")}>{title}</p>
        <button
          type="button"
          onClick={onClose}
          className={cn("inline-flex size-11 items-center justify-center", dark ? "text-white" : "text-navy")}
          aria-label="Fermer"
        >
          <X className="size-6" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
      {open && children}
    </dialog>
  );
}
