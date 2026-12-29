import { caseStudyOg } from "../../og";

export const dynamic = "force-static";

// A pass in front of a phone that has just accepted it.
const art = (
  <svg width="460" height="400" viewBox="0 0 460 400" style={{ marginLeft: 50, marginTop: -20 }}>
    <rect x="230" y="10" width="210" height="380" rx="30" fill="#15191e" stroke="#8d98a5" strokeWidth="8" />
    <rect x="248" y="28" width="174" height="344" rx="16" fill="#00784a" />
    <path d="M290 200L325 238L384 158" fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="rotate(-8 110 200)">
      <rect x="10" y="90" width="196" height="230" rx="16" fill="#fff" />
      <path d="M34 114h56v56h-56zM126 114h56v56h-56zM34 206h56v56h-56z" fill="#15191e" />
      <path d="M46 126h32v32h-32zM138 126h32v32h-32zM46 218h32v32h-32z" fill="#fff" />
      <path d="M54 134h16v16h-16zM146 134h16v16h-16zM54 226h16v16h-16zM102 114h14v14h-14zM102 142h14v28h-14zM34 182h28v14h-28zM76 182h14v14h-14zM102 182h28v14h-28zM144 182h38v14h-38zM102 210h14v14h-14zM130 206h14v28h-14zM158 210h24v14h-24zM102 238h14v24h-14zM144 246h14v16h-14zM168 238h14v24h-14z" fill="#15191e" />
      <rect x="34" y="284" width="148" height="14" rx="4" fill="#ffc814" />
    </g>
  </svg>
);

export const GET = () => caseStudyOg("bitotsav-2026", { name: "Bitotsav ’26", line: "The platform behind a festival of about 5,000 people.", note: "Tech Lead, BIT Mesra", art });
