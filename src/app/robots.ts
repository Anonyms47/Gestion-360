import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/metadata";

export default function robots(): MetadataRoute.Robots {
  // Hors production (préversions, contenus d'exemple) : rien n'est indexé.
  const indexable = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true;
  if (!indexable || process.env.CONTENT_SOURCE === "fixtures") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/connexion", "/espace", "/recherche"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
