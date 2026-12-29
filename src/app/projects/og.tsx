import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Social card for a case study: a yellow road sign with the title and where it leads. */
export function caseStudyOg(title: string, state: "LIVE" | "MERGED", host: string) {
  const overpass = readFileSync(join(process.cwd(), "src/fonts/overpass-800.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", padding: 22, background: "#ffc814", color: "#15191e", fontFamily: "Overpass" }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            border: "6px solid #15191e",
            borderRadius: 28,
            padding: "52px 56px 44px",
          }}
        >
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1.08, letterSpacing: -2 }}>{title}</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 32 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <div style={{ display: "flex", background: "#005c37", color: "#fff", borderRadius: 10, padding: "14px 20px 6px", marginRight: 22 }}>
                {state === "LIVE" ? "Live" : "Merged"}
              </div>
              <span style={{ paddingTop: 8 }}>{host}</span>
            </div>
            <span style={{ paddingTop: 8 }}>Shaswat Raj</span>
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Overpass", data: overpass, weight: 800 as const }] },
  );
}
