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

/**
 * Image de partage (WhatsApp, réseaux) : composition typographique aux
 * couleurs de la charte. Aucune photographie générée.
 * Le logo BPG y sera ajouté quand le fichier officiel sera fourni.
 */
export async function renderOgImage({ kicker, title }: { kicker: string; title: string }) {
  const [playfair, montserrat] = await fontsPromise;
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
          <path d="M760 660 C 900 420, 1040 300, 1260 250" stroke="#C9A35A" strokeWidth="6" fill="none" />
          <path d="M840 660 C 960 470, 1080 380, 1260 350" stroke="#C9A35A" strokeOpacity="0.35" strokeWidth="2" fill="none" />
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 18, color: "#C9A35A", fontSize: 24, letterSpacing: 4, textTransform: "uppercase" }}>
          <div style={{ width: 10, height: 30, background: "#C9A35A", transform: "skewX(-22deg)" }} />
          {kicker}
        </div>
        <div style={{ display: "flex", fontFamily: "Playfair Display", color: "white", fontSize: size, lineHeight: 1.05, maxWidth: 900 }}>
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", color: "white", fontSize: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontFamily: "Playfair Display", fontSize: 38 }}>Gestion 360</div>
            <div style={{ color: "#C9A35A", fontSize: 20, letterSpacing: 2 }}>UNE INITIATIVE DU BPG</div>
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
