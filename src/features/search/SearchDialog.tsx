"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, CornerDownLeft, Search, X } from "lucide-react";
import { groupHits, kindLabels, search, suggestions, type SearchDoc, type SearchHit } from "./engine";
import { normalize, terms } from "./normalize";
import { cn } from "@/lib/cn";

/** L'index est chargé une fois, à la première ouverture, puis gardé en mémoire. */
let indexPromise: Promise<SearchDoc[]> | null = null;
function loadIndex() {
  indexPromise ??= fetch("/api/recherche")
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json() as Promise<SearchDoc[]>;
    })
    .catch((e) => {
      indexPromise = null;
      throw e;
    });
  return indexPromise;
}

/** Destinations proposées avant toute saisie. */
const shortcuts = [
  { href: "/formations", label: "Toutes les formations", hint: "Trouve ta voie" },
  { href: "/formations/registre", label: "Le grand livre", hint: "Toutes les formations recensées" },
  { href: "/vie-etudiante#saison", label: "La saison 2027", hint: "Programme prévisionnel" },
  { href: "/bpg", label: "Le BPG", hint: "Mandat 2026-2027" },
];

const MAX_RESULTS = 12;

/** Met en valeur, dans un titre, les mots qui commencent par un terme cherché. */
function Highlight({ text, query }: { text: string; query: string }) {
  const q = terms(query);
  if (q.length === 0) return <>{text}</>;
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(/[\p{L}\p{N}]+/gu)) {
    const word = normalize(m[0]);
    if (q.some((t) => word.startsWith(t))) {
      parts.push(text.slice(last, m.index));
      parts.push(
        <mark key={m.index} className="search-mark bg-transparent text-inherit">
          {m[0]}
        </mark>,
      );
      last = m.index + m[0].length;
    }
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

/**
 * Recherche instantanée : une fenêtre qui descend du haut de l'écran, des
 * résultats à chaque frappe, groupés par nature, et un clavier complet
 * (↑ ↓ pour choisir, Entrée pour ouvrir, Échap pour fermer).
 * Combobox ARIA : le focus reste dans le champ, l'option active est annoncée.
 */
export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [docs, setDocs] = useState<SearchDoc[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    let alive = true;
    loadIndex()
      .then((d) => alive && setDocs(d))
      .catch(() => alive && setFailed(true));
    inputRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      alive = false;
      document.body.style.overflow = previous;
    };
  }, [open]);

  const hits: SearchHit[] = useMemo(
    () => (docs && query.trim() ? search(docs, query).slice(0, MAX_RESULTS) : []),
    [docs, query],
  );
  const total = useMemo(() => (docs && query.trim() ? search(docs, query).length : 0), [docs, query]);
  const groups = groupHits(hits);
  // Ordre d'affichage = ordre de navigation au clavier.
  const flat = groups.flatMap((g) => g.hits);
  const current = Math.min(active, Math.max(flat.length - 1, 0));
  const optionId = (i: number) => `${listId}-opt-${i}`;

  const go = (href: string) => {
    onClose();
    setQuery("");
    router.push(href);
  };
  const seeAll = () => go(`/recherche?q=${encodeURIComponent(query.trim())}`);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown" && flat.length > 0) {
      e.preventDefault();
      setActive((current + 1) % flat.length);
    } else if (e.key === "ArrowUp" && flat.length > 0) {
      e.preventDefault();
      setActive((current - 1 + flat.length) % flat.length);
    } else if (e.key === "Enter" && e.target === inputRef.current) {
      e.preventDefault();
      if (flat[current]) go(flat[current].href);
      else if (query.trim()) seeAll();
    } else if (e.key === "Tab" && panelRef.current) {
      // Piège de focus dans la fenêtre.
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>("input, a[href], button:not([disabled])"));
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  // Garder l'option active visible quand on la change au clavier.
  useEffect(() => {
    document.getElementById(optionId(current))?.scrollIntoView({ block: "nearest" });
  });

  if (!open) return null;

  const typed = query.trim().length > 0;
  // Rang de départ de chaque groupe dans la liste à plat.
  const offsets = groups.map((_, gi) => groups.slice(0, gi).reduce((n, g) => n + g.hits.length, 0));

  return (
    <div className="fixed inset-0 z-[var(--z-overlay)]" onKeyDown={onKeyDown}>
      {/* Voile : un clic hors de la fenêtre la ferme */}
      <div aria-hidden="true" className="search-veil absolute inset-0 bg-navy/55" onClick={onClose} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Rechercher sur Gestion 360"
        className="search-panel relative flex max-h-[100dvh] flex-col bg-white shadow-[0_24px_60px_-30px_rgba(11,31,59,0.55)] md:mx-auto md:mt-[8vh] md:max-h-[80vh] md:w-[min(46rem,calc(100vw-3rem))]"
      >
        {/* Champ */}
        <div className="relative border-b-2 border-navy">
          <span aria-hidden="true" className="search-stroke absolute -top-px left-0 h-[3px] w-24 bg-gold" />
          <div className="flex items-center gap-3 px-5 md:px-7">
            <Search aria-hidden="true" className="size-5 shrink-0 text-navy" strokeWidth={1.75} />
            <input
              ref={inputRef}
              type="search"
              role="combobox"
              aria-expanded={flat.length > 0}
              aria-controls={listId}
              aria-activedescendant={flat.length > 0 ? optionId(current) : undefined}
              aria-autocomplete="list"
              aria-label="Rechercher une formation, un sigle, une page"
              autoComplete="off"
              spellCheck={false}
              maxLength={100}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              placeholder="Un sigle, une formation, une page…"
              className="min-h-16 w-full bg-transparent py-4 font-serif text-[1.35rem] text-navy placeholder:text-ink-muted/60 focus:outline-none md:min-h-20 md:text-[1.75rem] [&::-webkit-search-cancel-button]:hidden"
            />
            {typed && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                className="shrink-0 px-2 text-[0.8125rem] font-medium text-ink-muted hover:text-navy"
              >
                Effacer
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la recherche"
              className="-mr-2 inline-flex size-11 shrink-0 items-center justify-center text-navy"
            >
              <X className="size-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Corps */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-5 pb-6 md:px-7">
          <p aria-live="polite" className="sr-only">
            {typed && docs ? (total === 0 ? "Aucun résultat." : `${total} résultat${total > 1 ? "s" : ""}.`) : ""}
          </p>

          {failed ? (
            <div className="border-l-2 border-navy pl-5">
              <p className="font-serif text-[1.25rem] text-navy">La recherche instantanée ne répond pas.</p>
              <p className="mt-2 text-[0.9375rem] text-ink-muted">
                Vérifie ta connexion, ou lance la recherche complète : elle fonctionne même sans cette fenêtre.
              </p>
              {typed && (
                <button type="button" onClick={seeAll} className="mt-4 text-[0.9375rem] font-semibold text-navy underline underline-offset-4">
                  Chercher « {query.trim()} »
                </button>
              )}
            </div>
          ) : !typed ? (
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <p className="t-kicker text-ink-muted">Aller directement</p>
                <ul className="mt-3 border-t border-line">
                  {shortcuts.map((s) => (
                    <li key={s.href} className="border-b border-line">
                      <Link href={s.href} onClick={onClose} className="row-sweep group flex items-center justify-between gap-3 py-3">
                        <span className="row-shift">
                          <span className="block font-medium text-navy">{s.label}</span>
                          <span className="block text-[0.8125rem] text-ink-muted">{s.hint}</span>
                        </span>
                        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-navy transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="t-kicker text-ink-muted">Essaie</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {suggestions.map((s) => (
                    <li key={s}>
                      <button
                        type="button"
                        onClick={() => {
                          setQuery(s);
                          setActive(0);
                          inputRef.current?.focus();
                        }}
                        className="inline-flex min-h-10 items-center border border-line-strong px-3.5 text-[0.875rem] text-navy transition-colors duration-150 hover:border-navy hover:bg-navy hover:text-white"
                      >
                        {s}
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[0.875rem] text-ink-muted">
                  Accents, majuscules et points n&apos;ont pas d&apos;importance : « dsecg » trouve DSECG.
                </p>
              </div>
            </div>
          ) : !docs ? (
            <p className="search-loading text-[0.9375rem] text-ink-muted">Chargement de l&apos;index…</p>
          ) : flat.length === 0 ? (
            <div className="border-l-2 border-navy pl-5">
              <p className="font-serif text-[1.35rem] text-navy">Rien pour « {query.trim()} », pour l&apos;instant.</p>
              <p className="mt-2 text-[0.9375rem] text-ink-muted">
                Essaie un mot plus court, un sigle (DUT, BFA…) ou un domaine. Seuls les contenus publiés sont cherchés.
              </p>
            </div>
          ) : (
            <div id={listId} role="listbox" aria-label="Résultats" className="space-y-6">
              {groups.map((g, gi) => (
                <div key={g.kind} role="group" aria-label={kindLabels[g.kind]}>
                  <p aria-hidden="true" className="t-kicker flex items-center gap-2 text-ink-muted">
                    <span className="inline-block h-3 w-[2px] skew-x-[-22deg] bg-gold" />
                    {g.label}
                  </p>
                  <ul className="mt-2">
                    {g.hits.map((h, hi) => {
                      const i = offsets[gi] + hi;
                      const on = i === current;
                      return (
                        <li
                          key={h.href}
                          id={optionId(i)}
                          role="option"
                          aria-selected={on}
                          onMouseMove={() => setActive(i)}
                          onClick={() => go(h.href)}
                          className={cn(
                            "search-option relative cursor-pointer py-3 pr-10 pl-4 transition-colors duration-150",
                            on ? "bg-mist" : "bg-transparent",
                          )}
                          style={{ animationDelay: `${Math.min(i, 8) * 24}ms` }}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "absolute top-2 bottom-2 left-0 w-[3px] origin-top bg-gold transition-transform duration-150",
                              on ? "scale-y-100" : "scale-y-0",
                            )}
                          />
                          {h.code ? (
                            <span className="block">
                              <span className="block font-serif text-[1.2rem] leading-tight text-navy">
                                <Highlight text={h.code} query={query} />
                              </span>
                              <span className="block text-[0.875rem] font-medium leading-snug text-navy">
                                <Highlight text={h.title} query={query} />
                              </span>
                            </span>
                          ) : (
                            <span className="block font-serif text-[1.15rem] leading-snug text-navy">
                              <Highlight text={h.title} query={query} />
                            </span>
                          )}
                          <span className="mt-0.5 line-clamp-2 text-[0.8125rem] text-ink-muted md:line-clamp-1">{h.summary}</span>
                          <CornerDownLeft
                            aria-hidden="true"
                            className={cn("absolute top-1/2 right-3 size-4 -translate-y-1/2 text-navy transition-opacity duration-150", on ? "opacity-100" : "opacity-0")}
                          />
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pied : raccourcis clavier et lien vers la recherche complète */}
        <div className="flex items-center justify-between gap-4 border-t border-line bg-mist px-5 py-3 text-[0.75rem] text-ink-muted md:px-7">
          <span className="hidden items-center gap-3 md:flex" aria-hidden="true">
            <span><Kbd>↑</Kbd> <Kbd>↓</Kbd> choisir</span>
            <span><Kbd>Entrée</Kbd> ouvrir</span>
            <span><Kbd>Échap</Kbd> fermer</span>
          </span>
          {typed && docs ? (
            <button type="button" onClick={seeAll} className="ml-auto font-semibold text-navy underline-offset-4 hover:underline">
              {total > MAX_RESULTS ? `Voir les ${total} résultats` : "Ouvrir la page de résultats"}
            </button>
          ) : (
            <span className="ml-auto">Gestion 360 · contenus publiés uniquement</span>
          )}
        </div>
      </div>
    </div>
  );
}

function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="inline-block min-w-5 border border-line-strong bg-white px-1 text-center font-sans text-[0.75rem] leading-[1.15rem] text-navy">{children}</kbd>;
}
