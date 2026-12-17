/**
 * Données structurées. Le JSON est échappé pour éviter toute injection
 * (« </script> » dans un contenu ne peut pas fermer la balise).
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
