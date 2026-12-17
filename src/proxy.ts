import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

/**
 * Le proxy ne concerne que les futurs espaces privés (/espace/...).
 * Le site public n'est jamais bloqué ni ralenti par l'authentification.
 */
export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: ["/espace/:path*"],
};

