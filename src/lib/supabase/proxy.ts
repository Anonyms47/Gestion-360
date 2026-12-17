import { NextResponse, type NextRequest } from "next/server";

const SPACES = ["etudiant", "alumni", "bpg"] as const;

/**
 * Garde des futurs espaces privés (/espace/...).
 *
 * Phase 01 : aucun espace n'est ouvert, même pour une personne disposant
 * d'une session. Toute requête est renvoyée vers la page de connexion de
 * l'espace demandé, qui explique honnêtement la situation.
 *
 * Phase suivante (voir docs/NEXT_PHASES.md) : créer ici le client
 * `createServerClient` de @supabase/ssr, appeler `supabase.auth.getClaims()`
 * pour rafraîchir et vérifier la session, puis laisser passer les sessions
 * valides ; le contrôle du rôle se fait ensuite dans chaque espace.
 */
export async function updateSession(request: NextRequest) {
  const space = SPACES.find((s) => request.nextUrl.pathname.startsWith(`/espace/${s}`));
  const target = request.nextUrl.clone();
  target.pathname = space ? `/connexion/${space}` : "/connexion";
  target.search = "";
  return NextResponse.redirect(target);
}
