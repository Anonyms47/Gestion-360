import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const fontsDir = join(process.cwd(), "src/assets/fonts");
const fontsPromise = Promise.all([
  readFile(join(fontsDir, "PlayfairDisplay-SemiBold.ttf")),
  readFile(join(fontsDir, "Montserrat-SemiBold.ttf")),
]);
const logoPromise = readFile(join(process.cwd(), "public/brand/bpg-logo-blanc.png")).then(
  (b) => `data:image/png;base64,${b.toString("base64")}`,
);

/**
 * Image de partage (WhatsApp, réseaux) : composition typographique aux
 * couleurs de la charte. Aucune photographie générée.
 * Logo BPG blanc (version provisoire extraite de la planche).
 */
export async function renderOgImage({ kicker, title }: { kicker: string; title: string }) {
  const [[playfair, montserrat], logo] = await Promise.all([fontsPromise, logoPromise]);
  const size = title.length > 70 ? 54 : title.length > 40 ? 64 : 76;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B1F3B",
          padding: "64px 72px",
          position: "relative",
          fontFamily: "Montserrat",
        }}
      >
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <path d="M700 630 C 820 440, 1000 300, 1200 236 C 1000 330, 860 460, 790 630 Z" fill="#FFFFFF" fillOpacity="0.07" />
          <path d="M900 630 C 980 500, 1080 420, 1200 380 C 1090 440, 1010 520, 962 630 Z" fill="#C9A35A" />
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 18, color: "#C9A35A", fontSize: 24, letterSpacing: 4, textTransform: "uppercase" }}>
          <div style={{ width: 10, height: 30, background: "#C9A35A", transform: "skewX(-22deg)" }} />
          {kicker}
        </div>
        <div style={{ display: "flex", fontFamily: "Playfair Display", color: "white", fontSize: size, lineHeight: 1.05, maxWidth: 900 }}>
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", color: "white", fontSize: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={160} height={96} alt="" />
            <div style={{ fontFamily: "Playfair Display", fontSize: 34, borderLeft: "1px solid rgba(255,255,255,0.3)", paddingLeft: 24 }}>
              Gestion 360
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Playfair Display", data: playfair, weight: 600, style: "normal" },
        { name: "Montserrat", data: montserrat, weight: 600, style: "normal" },
      ],
    },
  );
}
