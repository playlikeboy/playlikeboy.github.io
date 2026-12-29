import { HORIZON } from "@/lib/road";

const HILL = 372;

// Drawn at 100 units per road unit, standing on y = 0.

/** A roadside board with a product's name. */
export function Board({ name, bg, ink }: { name: string; bg: string; ink: string }) {
  const w = Math.max(200, name.length * 27 + 56);
  return (
    <>
      <rect x={-w / 2 + 26} y={-80} width={11} height={80} fill="#59636f" />
      <rect x={w / 2 - 37} y={-80} width={11} height={80} fill="#59636f" />
      <rect x={-w / 2} y={-178} width={w} height={108} rx={13} fill="#f4f6f8" />
      <rect x={-w / 2 + 5} y={-173} width={w - 10} height={98} rx={9} fill={bg} />
      <text x={0} y={-108} textAnchor="middle" fontSize={45} fontWeight={800} letterSpacing={-1} fill={ink}>{name}</text>
    </>
  );
}

/** Street lamp. `side` is -1 on the left of the road and 1 on the right. */
export function Lamp({ side }: { side: -1 | 1 }) {
  return (
    <g transform={side === 1 ? undefined : "scale(-1 1)"}>
      <path d="M0 0V-330Q0 -372 -42 -372H-96" fill="none" stroke="#434d59" strokeWidth={10} />
      <path d="M-92 -366L-210 0H26Z" fill="#ffd978" opacity={0.07} />
      <rect x={-126} y={-380} width={44} height={13} rx={6} fill="#ffe6a3" />
    </g>
  );
}

/** The motorbike and rider from behind, about 1.6 units tall. */
export function Rider() {
  return (
    <>
      <ellipse cx={0} cy={2} rx={46} ry={8} fill="#000" opacity={0.45} />
      <rect x={-11} y={-52} width={22} height={54} rx={10} fill="#0a0d11" />
      <rect x={-5} y={-50} width={10} height={48} rx={5} fill="#2a323b" />
      <path d="M-46 -92H-20M20 -92H46" stroke="#0a0d11" strokeWidth={9} strokeLinecap="round" />
      <path d="M-25 -40L-31 -78Q-30 -98 0 -98Q30 -98 31 -78L25 -40Q0 -30 -25 -40Z" fill="#c8201c" />
      <path d="M-25 -40L-28 -60Q0 -50 28 -60L25 -40Q0 -30 -25 -40Z" fill="#8d1411" />
      <rect className="taillight" x={-17} y={-66} width={34} height={11} rx={5} fill="#ff4a3d" />
      <path d="M-30 -84L-34 -132Q-33 -152 0 -153Q33 -152 34 -132L30 -84Q0 -76 -30 -84Z" fill="#23303f" />
      <path d="M-33 -142L-49 -100L-41 -90M33 -142L49 -100L41 -90" fill="none" stroke="#1b2633" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-20 -120H20" stroke="#ffc814" strokeWidth={7} />
      <circle cx={0} cy={-172} r={24} fill="#ffc814" />
      <path d="M-23 -166Q0 -156 23 -166" fill="none" stroke="#15191e" strokeWidth={5} />
    </>
  );
}

const WINDOWS = "M12 14h7v7h-7zM30 14h7v7h-7zM12 34h7v7h-7zM30 52h7v7h-7zM12 70h7v7h-7z";

/** Campus and town along the horizon. Flat blocks with a few lit windows. */
export function Skyline() {
  const blocks: [number, number, number, boolean][] = [
    [-420, 150, 34, false], [-300, 92, 58, true], [-180, 120, 40, false], [-40, 64, 88, true], [40, 150, 50, true], [210, 76, 70, true],
    [300, 180, 36, false], [500, 60, 104, true], [572, 130, 60, true], [890, 120, 56, true], [1024, 62, 96, true], [1100, 190, 38, false],
    [1300, 70, 78, true], [1384, 140, 46, false], [1540, 84, 66, true], [1640, 160, 36, false], [1820, 80, 60, true],
  ];
  return (
    <>
      <path d={`M-600 ${HILL}Q-300 316 0 356T520 340T1010 352T1500 326T2200 ${HILL}V${HORIZON}H-600Z`} fill="#10202f" />
      {blocks.map(([x, w, h, lit]) => (
        <g key={x} transform={`translate(${x} ${HORIZON - h})`}>
          <rect width={w} height={h} fill="#0a1420" />
          {lit && <path d={WINDOWS} fill="#ffcf5c" opacity={0.75} />}
        </g>
      ))}
    </>
  );
}
