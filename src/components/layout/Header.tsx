"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Search } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { Curve } from "@/components/editorial/Curve";
import { SearchDialog } from "@/features/search/SearchDialog";
import { isActive, mainNav, spaces } from "@/lib/navigation";
import { cn } from "@/lib/cn";

/** Ce que chaque rubrique promet, en une ligne (menu mobile). */
const navHints: Record<string, string> = {
  "/": "Ici commence ton histoire",
  "/departement": "Notre ADN, depuis 2005",
  "/formations": "Trouve ta voie",
  "/vie-etudiante": "Au-delà des salles",
  "/alumni": "Ceux qui ouvrent la voie",
  "/bpg": "De l'engagement à l'action",
  "/contact": "Écrire au bureau",
};

/**
 * Icône du menu : deux traits inégaux, comme les traits diagonaux de la charte.
 * Ouverte, elle devient une croix ; avec « moins de mouvement », sans transition.
 */
function MenuGlyph({ open, light = false }: { open: boolean; light?: boolean }) {
  return (
    <span aria-hidden="true" data-open={open} className={cn("menu-glyph relative block h-4 w-6", light ? "text-white" : "text-navy")}>
      <span className="menu-glyph-bar absolute top-[3px] right-0 h-[2px] w-6 bg-current" />
      <span className="menu-glyph-bar absolute bottom-[3px] right-0 h-[2px] w-4 bg-gold" />
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLAnchorElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  const openSearch = useCallback(() => {
    const from = document.activeElement as HTMLElement | null;
    // Ouverte au clavier depuis la page (focus sur <body>) ou depuis le menu : on revient à la loupe.
    returnFocus.current = from && from !== document.body && !from.closest("#menu-mobile") ? from : searchRef.current;
    setOpen(false);
    setSearchOpen(true);
  }, []);
  const closeSearch = useCallback(() => {
    setSearchOpen(false);
    const target = returnFocus.current?.isConnected ? returnFocus.current : searchRef.current;
    requestAnimationFrame(() => target?.focus());
  }, []);

  // Fermer menu et recherche à chaque navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
    if (searchOpen) setSearchOpen(false);
  }

  // Raccourcis : « / » ou Ctrl/⌘ K ouvrent la recherche, depuis n'importe quelle page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const modK = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k";
      const slash = e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey;
      if (!modK && !slash) return;
      const t = e.target as HTMLElement | null;
      if (slash && t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))) return;
      e.preventDefault();
      // Sur la page de résultats, « / » ramène simplement au champ de la page.
      const pageField = slash ? document.querySelector<HTMLInputElement>("main input#q") : null;
      if (pageField) pageField.focus();
      else openSearch();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openSearch]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>("[data-autofocus]")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      // Piège de focus dans le menu ouvert.
      if (e.key === "Tab" && panel) {
        const items = Array.from(panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
        if (items.length === 0) return;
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
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <header style={{ viewTransitionName: "site-header" }} className="site-header sticky top-0 z-[var(--z-header)] border-b border-line bg-white/[0.97] backdrop-blur-[2px]">
      <div className="wrap flex h-[var(--header-height)] items-center justify-between gap-6">
        <BrandLogo />

        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "link-underline inline-block py-2 text-[0.875rem] font-medium transition-colors",
                      active ? "text-navy" : "text-ink hover:text-navy",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          {/* Sans JavaScript, c'est un lien vers /recherche ; sinon il ouvre la recherche instantanée. */}
          <Link
            ref={searchRef}
            href="/recherche"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              openSearch();
            }}
            aria-haspopup="dialog"
            className="group inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-navy transition-colors hover:text-navy/80 xl:px-2"
            aria-label="Rechercher"
            aria-keyshortcuts="/ Control+K Meta+K"
          >
            <Search className="size-5 transition-transform duration-200 group-hover:-rotate-12" strokeWidth={1.75} aria-hidden="true" />
            <kbd
              aria-hidden="true"
              title="Raccourci : /"
              className="hidden min-w-5 border border-navy px-1 text-center font-sans text-[0.75rem] leading-[1.15rem] text-navy opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 xl:inline-block"
            >
              /
            </kbd>
          </Link>
          <Link
            href="/connexion"
            aria-current={pathname.startsWith("/connexion") ? "page" : undefined}
            className="sweep hidden min-h-11 items-center bg-navy px-5 text-[0.875rem] font-semibold text-white [--sweep-color:var(--bpg-accent)] hover:text-navy focus-visible:text-navy sm:inline-flex"
          >
            Se connecter
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center xl:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label="Ouvrir le menu"
            onClick={() => setOpen(true)}
          >
            <MenuGlyph open={false} />
          </button>
        </div>
      </div>

      {/* Rendus hors de l'en-tête : son flou d'arrière-plan piégerait les éléments « fixed ». */}
      {open &&
        createPortal(
        <div
          id="menu-mobile"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="menu-panel on-navy fixed inset-0 z-[var(--z-overlay)] flex flex-col overflow-y-auto overscroll-contain bg-navy text-white xl:hidden"
        >
          <div className="pattern-diag pointer-events-none absolute inset-y-0 right-0 w-1/3 opacity-25" aria-hidden="true" />

          <div className="wrap relative flex h-[var(--header-height)] shrink-0 items-center justify-between border-b border-white/10">
            <BrandLogo variant="white" />
            <button
              type="button"
              onClick={() => close()}
              className="inline-flex size-11 items-center justify-center"
              aria-label="Fermer le menu"
            >
              <MenuGlyph open light />
            </button>
          </div>

          {/* La recherche, en tête du menu */}
          <div className="wrap relative pt-6 [@media(max-height:700px)]:pt-2">
            <button
              type="button"
              data-autofocus
              onClick={openSearch}
              className="menu-item flex min-h-13 w-full items-center gap-3 border-b-2 border-white/30 py-3 [@media(max-height:600px)]:min-h-11 [@media(max-height:600px)]:py-1.5 text-left text-on-navy-muted transition-colors hover:border-gold focus-visible:border-gold"
              style={{ "--i": 0 } as React.CSSProperties}
            >
              <Search className="size-5 shrink-0 text-gold" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-serif text-[1.2rem] italic"><span className="[@media(max-height:600px)]:hidden">Un sigle, une formation, une page…</span><span className="hidden [@media(max-height:600px)]:inline">Un sigle, une page…</span></span>
              <span className="sr-only">Rechercher</span>
            </button>
          </div>

          <nav aria-label="Navigation principale (mobile)" className="wrap relative flex-1 pt-4 pb-6 [@media(max-height:700px)]:pt-1">
            <ul>
              {mainNav.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="menu-item border-b border-white/10" style={{ "--i": i + 1 } as React.CSSProperties}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => close(false)}
                      className="menu-link group relative grid grid-cols-[2rem_1fr_auto] items-center gap-x-3 py-3.5 [@media(max-height:700px)]:py-2 [@media(max-height:600px)]:py-1.5"
                    >
                      <span className="text-[0.75rem] font-semibold tabular-nums text-gold">{String(i + 1).padStart(2, "0")}</span>
                      <span className="min-w-0">
                        <span
                          className={cn(
                            "block font-serif text-[1.75rem] leading-tight transition-colors duration-150 [@media(max-height:700px)]:text-[1.375rem] [@media(max-height:600px)]:text-[1.25rem]",
                            active ? "italic text-gold" : "text-white group-hover:text-gold",
                          )}
                        >
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-[0.8125rem] text-on-navy-muted [@media(max-height:700px)]:hidden">
                          {active ? "Tu es ici" : navHints[item.href]}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-6 w-[3px] skew-x-[-22deg] bg-gold transition-transform duration-200",
                          active ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Les trois portes, honnêtement présentées */}
            <div className="menu-item mt-8 [@media(max-height:700px)]:mt-4 [@media(max-height:600px)]:mt-3" style={{ "--i": mainNav.length + 1 } as React.CSSProperties}>
              <p className="t-kicker text-on-navy-muted"><span className="[@media(max-height:600px)]:hidden">Une porte, trois univers · en préparation</span><span className="hidden [@media(max-height:600px)]:inline">Espaces en préparation</span></p>
              <ul className="mt-3 grid grid-cols-3 gap-px bg-white/15">
                {spaces.map((s) => (
                  <li key={s.id} className="bg-navy">
                    <Link
                      href={s.href}
                      onClick={() => close(false)}
                      className="group flex min-h-16 flex-col justify-between gap-2 px-3 py-3 transition-colors hover:bg-white/5"
                    >
                      <span className="flex items-center justify-between text-[0.9375rem] font-semibold text-white">
                        {s.short}
                        <ArrowUpRight aria-hidden="true" className="size-3.5 text-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                      <span className="sr-only">, espace en préparation</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="wrap relative shrink-0 pb-8">
            <Link
              href="/connexion"
              onClick={() => close(false)}
              className="menu-item sweep flex min-h-12 items-center justify-center bg-gold px-5 font-semibold text-navy [--sweep-color:white]"
              style={{ "--i": mainNav.length + 2 } as React.CSSProperties}
            >
              Se connecter
            </Link>
            <p className="relative z-10 mt-6 max-w-[22ch] font-serif text-[1.05rem] italic text-on-navy-muted">
              Une formation. Une communauté. <span className="text-gold">Toute une vie.</span>
            </p>
            <Curve variant="arc" className="pointer-events-none absolute right-0 bottom-0 h-14 w-3/5 opacity-70" />
          </div>
        </div>,
          document.body,
        )}

      {searchOpen && createPortal(<SearchDialog open onClose={closeSearch} />, document.body)}
    </header>
  );
}
