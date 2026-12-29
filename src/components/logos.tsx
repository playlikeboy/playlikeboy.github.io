// Product logos redrawn as SVG so they can move. Each rests in its normal
// form; the movement is CSS in src/app/motion.css and only runs while a parent
// with data-motion is on screen, or while the logo's label is hovered.
import { useId, type ReactNode } from "react";

/** S-shaped road on a diamond sign: the mark for the whole site. */
export function Mark({ className = "", tone = "yellow" }: { className?: string; tone?: "yellow" | "ink" }) {
  const [plate, road] = tone === "yellow" ? ["#ffc814", "#15191e"] : ["#15191e", "#ffc814"];
  return (
    <svg viewBox="0 0 64 64" className={`mark ${className}`} aria-hidden="true">
      <rect x="10.5" y="10.5" width="43" height="43" rx="7" transform="rotate(45 32 32)" fill={plate} />
      <path d={ROAD_S} fill="none" stroke={road} strokeWidth="10.5" strokeLinecap="round" />
      <path className="mark-dash" d={ROAD_S} fill="none" stroke={plate} strokeWidth="1.8" strokeDasharray="4 3.4" />
    </svg>
  );
}
export const ROAD_S = "M23 45.5C31 49.5 42.5 47 41.5 39C40.5 31 23.5 33 22.5 25C21.5 17 33 14.5 41 18.5";

function Tile({ children, bg, box = "0 0 64 64", className = "" }: { children: ReactNode; bg: string; box?: string; className?: string }) {
  return (
    <svg viewBox={box} className={`logo ${className}`} aria-hidden="true">
      <rect width="64" height="64" rx="15" fill={bg} />
      {children}
    </svg>
  );
}

function CampusLoop() {
  const id = useId();
  const c = "M491.5 259C441.4 264.7 395.4 286.2 358.4 321.3C323.1 354.7 298.9 400.7 290.5 450C289.6 455.2 288.6 467.8 288.3 478C286.9 525.4 299.4 569.3 325.8 609.5C348.6 644.4 378.8 671.1 415.5 689C462 711.7 513 718.4 563 708.4C628.1 695.2 682.5 653.9 712.6 594.6C719.6 580.9 723 572.3 723 568.1C723 564.7 718.7 558.4 715.2 556.6C712.7 555.3 687.2 547 642.5 532.8C616.7 524.6 618.2 524.3 607 541.5C591.5 565.5 565.3 583.1 537 588.5C527.4 590.4 508.8 590.4 498.4 588.6C451.8 580.4 417.8 543.7 410.4 493.8C406.1 464.5 414.4 433.9 433.4 409C448.1 389.7 467.9 376.9 494 369.8C500.1 368.1 504.6 367.7 518.5 367.6C533.2 367.6 536.8 367.9 545 369.9C571 376.4 593.4 390.9 609.7 411.8C613.3 416.3 617 420.5 618 421C620.9 422.5 628.7 422.2 632.3 420.4C634.1 419.5 646.3 412.7 659.5 405.3C711 376.3 710.7 376.5 709.6 370C708.4 362.5 690.2 339 672.4 322.1C637.6 288.8 595.4 268.4 545.3 260.5C533.5 258.6 502.5 257.8 491.5 259Z";
  return (
    <Tile bg="#1c1233">
      <defs>
        <linearGradient id={`${id}g`} x1="82%" y1="18%" x2="28%" y2="82%"><stop offset="0%" stopColor="#D19EFF" /><stop offset="35%" stopColor="#B985FF" /><stop offset="100%" stopColor="#9D6CFF" /></linearGradient>
        <clipPath id={`${id}c`}><path d={c} /></clipPath>
      </defs>
      <g transform="translate(32 32) scale(.083) translate(-505 -485)">
        <path d={c} fill={`url(#${id}g)`} />
        <g clipPath={`url(#${id}c)`}><circle className="lg-orbit" cx="508" cy="482" r="166" fill="none" stroke="#fff" strokeWidth="130" strokeDasharray="150 893" strokeDashoffset="190" opacity="0" /></g>
      </g>
    </Tile>
  );
}

function Ruxs() {
  const bubbles: [number, number, string, ReactNode][] = [
    [12, 33, "#d6e6ff", <path key="d" d="M0 -4.4C2.6 -1.2 3.4 0 3.4 1.6A3.4 3.4 0 0 1 -3.4 1.6C-3.4 0 -2.6 -1.2 0 -4.4Z" fill="#4b93e6" />],
    [21.5, 17, "#ffdcd6", <path key="b" d="M0 -2.2C-1.6 -3.4 -3.6 -3.4 -5 -2.8V3C-3.6 2.4 -1.6 2.5 0 3.6C1.6 2.5 3.6 2.4 5 3V-2.8C3.6 -3.4 1.6 -3.4 0 -2.2Z" fill="#fff" stroke="#15191e" strokeWidth="1.1" />],
    [42.5, 17, "#d8efd3", <path key="l" d="M0 4C-5 3 -5 -2 -4.4 -4C-1 -3.4 0 -1 0 4C0 -1 1 -3.4 4.4 -4C5 -2 5 3 0 4Z" fill="#5f9d3f" />],
    [52, 33, "#fff0b8", <path key="g" d="M-4 -1.6H4V4H-4ZM0 -1.6V4M-2.4 -4.2L0 -1.8L2.4 -4.2" fill="#f49b8d" stroke="#15191e" strokeWidth="1.1" strokeLinejoin="round" />],
  ];
  return (
    <Tile bg="#fffbf0">
      <circle className="lg-ring" cx="32" cy="35" r="21.5" fill="none" stroke="#c9602f" strokeWidth="1.7" strokeDasharray="5 7.28" strokeLinecap="round" />
      {bubbles.map(([x, y, fill, art], i) => (
        <g key={fill} transform={`translate(${x} ${y})`}><g className="lg-pop" style={{ animationDelay: `${i * 0.35}s` }}><circle r="8" fill={fill} />{art}</g></g>
      ))}
      <path d="M20 53V39L32 28L44 39V53Q32 55 20 53Z" fill="#fffbf0" stroke="#15191e" strokeWidth="2" strokeLinejoin="round" />
      <path d="M17.5 41L32 28L46.5 41" fill="none" stroke="#15191e" strokeWidth="7.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17.5 41L32 28L46.5 41" fill="none" stroke="#c9602f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <g className="lg-blink"><path d="M25 45.5Q26.6 43.4 28.2 45.5M35.8 45.5Q37.4 43.4 39 45.5" fill="none" stroke="#15191e" strokeWidth="1.6" strokeLinecap="round" /></g>
      <path d="M30.2 46.4Q32 48.4 33.8 46.4" fill="none" stroke="#15191e" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M29.6 53.6V51.6Q32 48.6 34.4 51.6V53.6Z" fill="#c9602f" />
    </Tile>
  );
}

function SopKit() {
  const id = useId();
  const cards: [number, number, number, string, ReactNode][] = [
    [18, 24, -12, "#c9bcff", <path key="i" d="M-5 4L-1.4 -1L1 2L2.6 .4L5 4Z" fill="#4b28c9" />],
    [30, 19, -4, "#1f6bff", <path key="c" d="M-2.4 -2.6L-5 0L-2.4 2.6M2.4 -2.6L5 0L2.4 2.6M1 -3.6L-1 3.6" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />],
    [46, 23, 12, "#12a06a", <path key="w" d="M3.6 -3.8A3 3 0 1 0 .9 .5L-3.6 4.6" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" />],
    [36, 29, 5, "#ff9d1e", <path key="d" d="M-3.2 -3.4H3.2M-3.2 0H3.2M-3.2 3.4H1" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />],
  ];
  return (
    <Tile bg="#efeaff">
      <defs><linearGradient id={id} x1="0" x2="1"><stop stopColor="#6d28e8" /><stop offset="1" stopColor="#2a55f5" /></linearGradient></defs>
      <path d="M10 33L17 29H47L54 33Z" fill="#33138f" />
      {cards.map(([x, y, r, fill, art], i) => (
        <g key={fill} transform={`translate(${x} ${y}) rotate(${r})`}><g className="lg-spring" style={{ animationDelay: `${i * 0.18}s` }}><rect x="-8.5" y="-9.5" width="17" height="21" rx="3.6" fill={fill} />{art}</g></g>
      ))}
      <path d="M9 34Q9 32.6 10.6 32.6H53.4Q55 32.6 55 34L52.4 51.4Q52 54 49.4 54H14.6Q12 54 11.6 51.4Z" fill={`url(#${id})`} />
      <rect x="25.5" y="37.5" width="13" height="4.6" rx="2.3" fill="#1c0c55" opacity=".7" />
    </Tile>
  );
}

function IndexFast() {
  return (
    <Tile bg="#0a0a0a">
      {[21.5, 26.5, 31.5].map((y, i) => (
        <path key={y} className="lg-streak" style={{ animationDelay: `${i * 0.16}s` }} d={`M${[9, 5, 12][i]} ${y}H26`} stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      ))}
      <rect x="22" y="17" width="16" height="16" rx="2.6" fill="#fff" />
      <rect x="22" y="36" width="16" height="16" rx="2.6" fill="#fff" />
      <rect x="41" y="36" width="16" height="16" rx="2.6" fill="#fff" />
      <rect className="lg-lime" x="41" y="17" width="16" height="16" rx="2.6" fill="#c8f51e" />
    </Tile>
  );
}

function Daksha() {
  return (
    <Tile bg="#ffe6e0">
      <g transform="translate(5 3) scale(.225)">
        <path d="M120 66C150 52 204 60 221 118C234 174 190 218 120 218C50 218 6 174 19 118C36 60 90 52 120 66Z" fill="#e5392b" />
        <path d="M221 118C234 174 190 218 120 218C62 218 22 188 17 142C40 190 100 200 150 186C196 172 214 150 221 118Z" fill="#c42a20" />
        <g className="lg-sway">
          <path d="M120 66C108 58 84 56 64 70C86 76 106 76 120 66ZM120 66C132 58 156 56 176 70C154 76 134 76 120 66ZM120 66C102 66 82 78 76 96C98 94 114 84 120 66ZM120 66C138 66 158 78 164 96C142 94 126 84 120 66Z" fill="#3f9b45" />
          <path d="M120 70C112 82 114 96 120 104C126 96 128 82 120 70Z" fill="#2f7d33" />
          <path d="M120 70C119 56 122 46 130 38" fill="none" stroke="#2f7d33" strokeWidth="9" strokeLinecap="round" />
        </g>
        <ellipse cx="60" cy="158" rx="16" ry="10" fill="#ffb0a8" /><ellipse cx="180" cy="158" rx="16" ry="10" fill="#ffb0a8" />
        <g className="lg-blink"><ellipse cx="88" cy="136" rx="13" ry="16" fill="#1b1b1b" /><circle cx="93" cy="130" r="5" fill="#fff" /><ellipse cx="152" cy="136" rx="13" ry="16" fill="#1b1b1b" /><circle cx="157" cy="130" r="5" fill="#fff" /></g>
        <path d="M106 158Q120 174 134 158" fill="none" stroke="#1b1b1b" strokeWidth="6" strokeLinecap="round" />
      </g>
    </Tile>
  );
}

function SketchFlow() {
  return (
    <Tile bg="#ffffff">
      <rect x="1" y="1" width="62" height="62" rx="14" fill="none" stroke="#18211d" strokeWidth="2" />
      <path className="lg-draw" pathLength={1} d="M12 41C20 27 28 45 36 31S48 23 52 15" fill="none" stroke="#1558a8" strokeWidth="3.6" strokeLinecap="round" />
      <path className="lg-draw" style={{ animationDelay: ".35s" }} pathLength={1} d="M12 52C22 40 30 54 38 42S48 36 52 30" fill="none" stroke="#256c31" strokeWidth="3.6" strokeLinecap="round" />
      <circle className="lg-dot" cx="19" cy="19" r="5" fill="#b3136f" />
    </Tile>
  );
}

function Scriptly() {
  return (
    <Tile bg="#0b0b0c">
      <path d="M28.5 25.5Q27 22 22.5 22Q17 22 17 26.4Q17 30.4 22.8 31.6Q29 32.8 29 37.4Q29 42 23 42Q17.6 42 16 38" fill="none" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" />
      <path d="M36 22V42M48 22V42M36 32H48" fill="none" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" />
      <rect className="lg-caret" x="16" y="48" width="34" height="3.4" rx="1.7" fill="#fff" />
    </Tile>
  );
}

function Raj() {
  return (
    <Tile bg="#1b120a">
      <path d="M0 47L12 41V36H17V40L26 37V30L29 25L32 30V38L42 41V34H47V42L64 47V49Q64 64 49 64H15Q0 64 0 49Z" fill="#3a2612" />
      <g className="lg-stamp">
        <circle cx="32" cy="30" r="19" fill="#1b120a" stroke="#d8412c" strokeWidth="2.6" />
        <circle cx="32" cy="30" r="14.6" fill="none" stroke="#d8412c" strokeWidth="1.1" />
        <text x="32" y="29.5" textAnchor="middle" fontSize="11" fontWeight="800" fill="#f0b64a">RAJ</text>
        <text x="32" y="38" textAnchor="middle" fontSize="8" fontWeight="800" fill="#d8412c">1940</text>
      </g>
    </Tile>
  );
}

function Tomato() {
  return (
    <Tile bg="#1d1f24">
      <path d="M32 19C40 14 54 17 55 33C56 47 45 54 32 54S8 47 9 33C10 17 24 14 32 19Z" fill="#e5392b" />
      <path d="M32 20C28 13 20 14 17 18C23 21 28 22 32 20ZM32 20C36 13 44 14 47 18C41 21 36 22 32 20Z" fill="#3f9b45" />
      <path className="lg-play" d="M27 29.5V44.5L40 37Z" fill="#fff" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
    </Tile>
  );
}

const LOGOS = {
  campusloop: CampusLoop, ruxs: Ruxs, sopkit: SopKit, indexfast: IndexFast, daksha: Daksha,
  sketchflow: SketchFlow, scriptly: Scriptly, raj: Raj, "tomato-player": Tomato,
};
export type LogoName = keyof typeof LOGOS;

export function Logo({ name }: { name: LogoName }) {
  const Art = LOGOS[name];
  return <Art />;
}

export const isLogo = (name?: string): name is LogoName => !!name && name in LOGOS;
