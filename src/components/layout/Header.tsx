"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { isActive, mainNav } from "@/lib/navigation";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Fermer le menu à chaque navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  // Raccourci « / » : ouvrir la recherche depuis n'importe quelle page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName))) return;
      e.preventDefault();
      const field = document.querySelector<HTMLInputElement>('input[type="search"]');
      if (field) field.focus();
      else router.push("/recherche");
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [router]);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>("a, button")?.focus();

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
                      "link-underline py-2 text-[0.875rem] font-medium transition-colors",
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
          <Link
            href="/recherche"
            className="group inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-navy transition-colors hover:text-[#13305a] xl:px-2"
            aria-label="Rechercher"
            aria-keyshortcuts="/"
          >
            <Search className="size-5" strokeWidth={1.75} aria-hidden="true" />
            <kbd
              aria-hidden="true"
              title="Raccourci : /"
              className="hidden min-w-5 border border-line-strong px-1 text-center font-sans text-[0.6875rem] leading-[1.15rem] text-ink-muted transition-colors group-hover:border-navy group-hover:text-navy xl:inline-block"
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
            className="inline-flex size-11 items-center justify-center text-navy xl:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" strokeWidth={1.75} aria-hidden="true" /> : <Menu className="size-6" strokeWidth={1.75} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="menu-mobile"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="menu-panel on-navy fixed inset-0 z-[var(--z-overlay)] flex flex-col overflow-y-auto bg-navy text-white xl:hidden"
        >
          <div className="wrap flex h-[var(--header-height)] shrink-0 items-center justify-between border-b border-white/10">
            <BrandLogo variant="white" />
            <button
              type="button"
              onClick={() => close()}
              className="inline-flex size-11 items-center justify-center text-white"
              aria-label="Fermer le menu"
            >
              <X className="size-6" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Navigation principale (mobile)" className="wrap flex-1 py-6">
            <ul>
              {mainNav.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="menu-item border-b border-white/10" style={{ "--i": i } as React.CSSProperties}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => close(false)}
                      className="group flex items-baseline gap-4 py-4"
                    >
                      <span className="w-6 text-[0.75rem] font-semibold tabular-nums text-gold">{String(i + 1).padStart(2, "0")}</span>
                      <span className={cn("font-serif text-[1.75rem] leading-tight", active ? "text-gold" : "text-white")}>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="wrap shrink-0 space-y-3 pb-8">
            <Link
              href="/connexion"
              onClick={() => close(false)}
              className="flex min-h-12 items-center justify-center bg-gold px-5 font-semibold text-navy"
            >
              Se connecter
            </Link>
            <Link
              href="/recherche"
              onClick={() => close(false)}
              className="flex min-h-12 items-center justify-center gap-2 border border-white/40 px-5 font-semibold text-white"
            >
              <Search className="size-4" aria-hidden="true" /> Rechercher
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
