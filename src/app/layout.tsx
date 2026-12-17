import type { Metadata, Viewport } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import { SITE_URL } from "@/lib/seo/metadata";
import "./globals.css";

/*
 * Typographies de la charte BPG, auto-hébergées par next/font (aucune requête
 * vers Google au chargement). Polices variables : un seul fichier par style.
 */
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gestion 360 — La communauté des gestionnaires de l'ESP",
    template: "%s · Gestion 360",
  },
  description:
    "Formations, vie étudiante, Alumni et actions du BPG : le portail de la communauté des gestionnaires de l'École Supérieure Polytechnique de Dakar.",
  applicationName: "Gestion 360",
  authors: [{ name: "BPG — Bureau des Gestionnaires" }],
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0B1F3B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className="min-h-dvh">
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        {children}
      </body>
    </html>
  );
}
