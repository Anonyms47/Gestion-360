import type { Metadata } from "next";
import { siteSettingsData } from "@/content/site";

export const SITE_URL = siteSettingsData.siteUrl.replace(/\/$/, "");

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** Pages sans contenu publié, connexion, espaces futurs : hors index. */
  noindex?: boolean;
  type?: "website" | "article";
};

/** Métadonnées cohérentes : titre unique, description, canonical, Open Graph. */
export function pageMetadata({ title, description, path, noindex, type = "website" }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · Gestion 360`,
      description,
      url: path,
      type,
      siteName: "Gestion 360",
      locale: "fr_SN",
    },
    twitter: { card: "summary_large_image", title: `${title} · Gestion 360`, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
