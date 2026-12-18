import { buildSearchIndex } from "@/features/search/index";

/**
 * Index de recherche publique, pré-rendu au build : la fenêtre de recherche
 * le charge une seule fois, à sa première ouverture. Il ne contient que des
 * contenus publiés (mêmes règles que la page /recherche).
 */
export const dynamic = "force-static";

export async function GET() {
  return Response.json(await buildSearchIndex(), {
    headers: { "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
