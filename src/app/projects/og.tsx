import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { stage } from "@/data/stage";

const font = (file: string) => readFileSync(join(process.cwd(), "src/fonts", file));

/** Social card for a case study: the product's name, line and picture, on its own colour. */
export async function caseStudyOg(id: string, other?: { name: string; line: string; note: string; art: ReactNode }) {
  const item = stage.find((s) => s.id === id);
  const name = (other?.name ?? item!.v.name).split(":")[0];
  const [bg, glow, ink] = item ? [item.bg, item.glow, item.ink === "light" ? "#fff" : "#15191e"] : ["#0e2233", "#1f5a86", "#fff"];
  const shot = item && `data:image/png;base64,${(await sharp(join(process.cwd(), `public/shots/${item.v.shot.name}-${item.v.shot.widths.at(-1)}.webp`)).resize(860).png().toBuffer()).toString("base64")}`;
  const size = Math.min(215, 1330 / name.length);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", overflow: "hidden", background: bg, backgroundImage: `radial-gradient(circle at 85% 60%, ${glow}, ${bg} 62%)`, color: ink, fontFamily: "Overpass", padding: `${40 + size * 0.12}px 56px 0` }}>
        <div style={{ display: "flex", fontFamily: "Pavement", fontSize: size, lineHeight: 1.1, whiteSpace: "nowrap", textTransform: name === "RUXs" ? "none" : "uppercase" }}>{name}</div>
        <div style={{ display: "flex", flex: 1 }}>
          <div style={{ display: "flex", flexDirection: "column", width: item ? 440 : 600, paddingTop: 4 }}>
            <div style={{ display: "flex", fontSize: item ? 44 : 54, lineHeight: 1.12, letterSpacing: -1 }}>{other?.line ?? item!.v.line}</div>
            <div style={{ display: "flex", fontSize: 28, marginTop: 26, opacity: 0.85 }}>{other?.note ?? item!.v.live.replace("https://", "")}</div>
            <div style={{ display: "flex", fontSize: 28, marginTop: 4, opacity: 0.85 }}>Built by Shaswat Raj</div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- drawn into a picture, not a page */}
          {shot ? <img src={shot} width={860} style={{ marginLeft: 48, marginTop: 14, borderRadius: 12, transform: "rotate(-3deg)", boxShadow: "0 30px 80px rgba(0,0,0,0.45)" }} /> : other!.art}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Overpass", data: font("overpass-800.ttf"), weight: 800 as const },
        { name: "Pavement", data: font("pavement.ttf"), weight: 400 as const },
      ],
    },
  );
}
