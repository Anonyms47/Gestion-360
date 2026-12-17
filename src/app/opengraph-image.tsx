import { ogContentType, ogSize, renderOgImage } from "@/lib/seo/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Gestion 360 — la communauté des gestionnaires de l'ESP";

export default async function Image() {
  return renderOgImage({
    kicker: "Une formation. Une communauté. Toute une vie.",
    title: "On n'apprend pas seulement la gestion. On apprend à construire demain.",
  });
}
