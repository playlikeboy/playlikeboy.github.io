// Warning-sign pictograms for page heads. Each says what the page is about,
// and moves the way the thing on the sign would.
import { ROAD_S } from "@/components/logos";

export type SignName = "merge" | "beetle" | "winding" | "lights" | "lines" | "fork" | "deadend" | "miles" | "tick" | "works" | "bike";

const line = { fill: "none", stroke: "currentColor", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const art: Record<SignName, React.ReactNode> = {
  merge: (
    <>
      <path {...line} strokeWidth="6" d="M32 47V18M32 34C32 27 22 27 21 19" />
      <path fill="currentColor" d="M32 11L40 22H24Z" />
      <circle className="pg-merge" r="3" fill="#2fbf84" />
    </>
  ),
  beetle: (
    <g className="pg-crawl">
      <path className="pg-legs" {...line} strokeWidth="2.6" d="M24 27L16 23M24 33H14M24 39L16 44M40 27L48 23M40 33H50M40 39L48 44" />
      <path {...line} strokeWidth="2.4" d="M29 18L25 13M35 18L39 13" />
      <ellipse cx="32" cy="34" rx="10" ry="13" fill="currentColor" />
      <circle cx="32" cy="20" r="5" fill="currentColor" />
      <path d="M32 24V47" stroke="var(--plate)" strokeWidth="1.8" />
    </g>
  ),
  winding: (
    <>
      <path d={ROAD_S} {...line} strokeWidth="9.5" />
      <path className="mark-dash" d={ROAD_S} fill="none" stroke="var(--plate)" strokeWidth="1.8" strokeDasharray="4 3.4" />
    </>
  ),
  lights: (
    <>
      <rect x="22.5" y="10" width="19" height="44" rx="6" fill="currentColor" />
      <circle className="pg-red" cx="32" cy="19" r="5" fill="#5c1c18" />
      <circle className="pg-amber" cx="32" cy="32" r="5" fill="#574312" />
      <circle className="pg-green" cx="32" cy="45" r="5" fill="#2fe08f" />
    </>
  ),
  lines: (
    <>
      <path className="lg-draw" pathLength={1} {...line} strokeWidth="4.4" d="M19 26H45" />
      <path className="lg-draw" style={{ animationDelay: ".3s" }} pathLength={1} {...line} strokeWidth="4.4" d="M17 34H47" />
      <path className="lg-draw" style={{ animationDelay: ".6s" }} pathLength={1} {...line} strokeWidth="4.4" d="M21 42H36" />
    </>
  ),
  fork: (
    <>
      <path {...line} strokeWidth="6" d="M32 50V37C32 29 21 30 20 21M32 37C32 29 43 30 44 21" />
      <path className="pg-left" fill="currentColor" d="M20 12L27 23H13Z" />
      <path className="pg-right" fill="currentColor" d="M44 12L51 23H37Z" />
    </>
  ),
  deadend: (
    <>
      <path {...line} strokeWidth="8" strokeLinecap="butt" d="M32 51V22" />
      <path className="pg-bar" d="M17 20H47" stroke="#e5392b" strokeWidth="9" />
    </>
  ),
  miles: (
    <>
      <path d="M22 51V22Q22 13 32 13T42 22V51Z" fill="currentColor" />
      <path className="pg-tick1" d="M27 26H37" stroke="var(--plate)" strokeWidth="3" />
      <path className="pg-tick2" d="M27 33H37" stroke="var(--plate)" strokeWidth="3" />
      <path className="pg-tick3" d="M27 40H37" stroke="var(--plate)" strokeWidth="3" />
    </>
  ),
  tick: <path className="lg-draw" pathLength={1} {...line} strokeWidth="7.5" d="M19 33L28.5 42.5L46 23" />,
  works: (
    <>
      <rect className="pg-block" x="18" y="37" width="13" height="11" rx="1.6" fill="currentColor" />
      <rect className="pg-block" style={{ animationDelay: ".25s" }} x="33.5" y="37" width="13" height="11" rx="1.6" fill="currentColor" />
      <rect className="pg-block" style={{ animationDelay: ".5s" }} x="25.8" y="23.5" width="13" height="11" rx="1.6" fill="currentColor" />
      <path {...line} strokeWidth="2.6" d="M32.3 10V18M27.5 18H37" />
    </>
  ),
  bike: (
    <g className="pg-ride">
      <g {...line} strokeWidth="3.2"><circle cx="20" cy="40" r="7" /><circle cx="45" cy="40" r="7" /><path d="M20 40L28 30H40L45 40M40 30L37.5 23H33" /></g>
      <path d="M22 30Q25 26.4 31 28H39L36.5 35H27Z" fill="currentColor" />
      <path {...line} strokeWidth="5" d="M27 27L31 18L37 22.5" />
      <circle cx="32.5" cy="12.5" r="4.4" fill="currentColor" />
    </g>
  ),
};

/** A diamond sign. `tone` is the plate: ink on yellow grounds, yellow elsewhere. */
export function RoadSign({ name, tone = "ink", className = "" }: { name: SignName; tone?: "ink" | "yellow"; className?: string }) {
  const [plate, ink] = tone === "ink" ? ["#15191e", "#ffc814"] : ["#ffc814", "#15191e"];
  return (
    <svg viewBox="-4 -4 72 72" data-motion="" aria-hidden="true" className={`road-sign ${className}`} style={{ color: ink, ["--plate" as string]: plate }}>
      <rect x="7.5" y="7.5" width="49" height="49" rx="7" transform="rotate(45 32 32)" fill={plate} />
      <rect x="10" y="10" width="44" height="44" rx="5" transform="rotate(45 32 32)" fill="none" stroke={ink} strokeWidth="1.3" />
      <svg viewBox="0 0 64 64" x="7" y="7" width="50" height="50" overflow="visible">{art[name]}</svg>
    </svg>
  );
}

/** The motorbike and rider from the side, riding right. */
export function BikeSide({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 34" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="3"><circle className="wheel" cx="9" cy="25.5" r="6.5" strokeDasharray="8.2 2" /><circle className="wheel" cx="38" cy="25.5" r="6.5" strokeDasharray="8.2 2" /></g>
      <path d="M8 18Q14 13.5 21 16H31L28 24H16Q10 23.5 8 18Z" fill="#c8201c" />
      <path d="M38 25.5L32.5 12H28" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 15.5L22 7.5L29.5 12" fill="none" stroke="var(--jacket, #23303f)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="4" r="3.9" fill="currentColor" />
    </svg>
  );
}
