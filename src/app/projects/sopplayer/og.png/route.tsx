import { caseStudyOg } from "../../og";

export const dynamic = "force-static";

const art = (
  <svg width="500" height="330" viewBox="0 0 500 330" style={{ marginLeft: 30, marginTop: 6 }}>
    <g transform="rotate(-4 250 165)">
      <rect x="14" y="24" width="472" height="282" rx="26" fill="#080c11" />
      <circle cx="250" cy="146" r="58" fill="#ffc814" />
      <path d="M234 116L282 146L234 176z" fill="#15191e" stroke="#15191e" strokeWidth="8" strokeLinejoin="round" />
      <rect x="44" y="262" width="412" height="12" rx="6" fill="#46505b" />
      <rect x="44" y="262" width="236" height="12" rx="6" fill="#ffc814" />
      <circle cx="280" cy="268" r="14" fill="#fff" />
    </g>
  </svg>
);

export const GET = () => caseStudyOg("sopplayer", { name: "SopPlayer", line: "A video player you add with one script tag.", note: "github.com/playlikeboy/Sopplayer", art });
