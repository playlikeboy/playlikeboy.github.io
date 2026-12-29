import { caseStudyOg } from "../../og";

export const dynamic = "force-static";

const key = (label: string, width: number) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width, height: 170, borderRadius: 26, background: "#ffc814", color: "#15191e", fontSize: 72, boxShadow: "0 18px 0 #b78a00, 0 50px 70px rgba(0,0,0,0.45)" }}>{label}</div>
);

// The two keys the fix is about.
const art = (
  <div style={{ display: "flex", marginLeft: 40, marginTop: 40, gap: 22, transform: "rotate(-6deg)" }}>
    {key("Ctrl", 230)}
    {key("C", 170)}
  </div>
);

export const GET = () => caseStudyOg("gemini-cli", { name: "Gemini CLI", line: "Cancel now means cancel. A fix merged by Google.", note: "google-gemini/gemini-cli #20778", art });
