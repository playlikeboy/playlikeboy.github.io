// One small moving drawing per fix: the bug first, then the repair. At rest
// (no JavaScript, reduced motion, off screen) each shows the repaired state.
import type { ReactNode } from "react";

export type DiagramName = "queries" | "cancel" | "mirror" | "convert" | "cron" | "nil" | "service-day" | "charset" | "untimed" | "projection" | "gate";

const RED = "#ff7a6e", GREEN = "#37e29a", YELLOW = "#ffc814", WHITE = "#eef2f5", DIM = "#8d98a5", BOX = "#2c343d";
const Bug = ({ children }: { children: ReactNode }) => <g className="fx-bug">{children}</g>;
const Fix = ({ children }: { children: ReactNode }) => <g className="fx-fix">{children}</g>;
const T = ({ x, y, children, fill = WHITE, size = 13, anchor = "start", weight = 600, mono = false }: { x: number; y: number; children: ReactNode; fill?: string; size?: number; anchor?: "start" | "middle" | "end"; weight?: number; mono?: boolean }) => (
  <text x={x} y={y} fill={fill} fontSize={size} textAnchor={anchor} fontWeight={weight} className={mono ? "font-mono" : undefined}>{children}</text>
);
const Box = ({ x, y, w, h = 34, children, stroke = "none", fill = BOX }: { x: number; y: number; w: number; h?: number; children?: ReactNode; stroke?: string; fill?: string }) => (
  <>
    <rect x={x} y={y} width={w} height={h} rx={7} fill={fill} stroke={stroke} strokeWidth={2} />
    {children && <T x={x + w / 2} y={y + h / 2 + 5} anchor="middle">{children}</T>}
  </>
);

const dots = (from: number, to: number) => {
  let d = "";
  for (let i = from; i < to; i++) d += `M${(17 + (i % 36) * 8.2).toFixed(1)} ${(62 + Math.floor(i / 36) * 8.4).toFixed(1)}h0`;
  return d;
};

const art: Record<DiagramName, ReactNode> = {
  queries: (
    <>
      <path d={dots(0, 176)} stroke={YELLOW} strokeWidth={5} strokeLinecap="round" />
      <path d={dots(176, 426)} stroke="#46505b" strokeWidth={5} strokeLinecap="round" />
      <path className="fx-wipe" d={dots(176, 426)} stroke={RED} strokeWidth={5} strokeLinecap="round" />
      <Bug><T x={304} y={34} anchor="end" size={24} weight={800}>426 queries</T></Bug>
      <Fix><T x={304} y={34} anchor="end" size={24} weight={800}>176 queries</T></Fix>
    </>
  ),
  cancel: (
    <g transform="translate(0 -7)">
      <Box x={14} y={83} w={66} fill={YELLOW} /><T x={47} y={105} anchor="middle" fill="#15191e" weight={800}>Ctrl+C</T>
      <path d="M80 100H112Q124 100 124 88V74Q124 62 136 62H176M124 100V126Q124 138 136 138H140M162 138H176" fill="none" stroke={DIM} strokeWidth={3} />
      <Fix><path d="M138 138H164" stroke={DIM} strokeWidth={3} /></Fix>
      <Box x={176} y={45} w={130}>model call</Box>
      <Box x={176} y={121} w={130}>compression</Box>
      <circle className="fx-go" r={5.5} fill={GREEN} style={{ offsetPath: 'path("M80 100H112Q124 100 124 88V74Q124 62 136 62H176")' }} />
      <circle className="fx-stop" r={5.5} fill={RED} style={{ offsetPath: 'path("M80 100H112Q124 100 124 112V126Q124 138 136 138H142")' }} />
      <circle className="fx-go2" r={5.5} fill={GREEN} style={{ offsetPath: 'path("M80 100H112Q124 100 124 112V126Q124 138 136 138H176")' }} />
      <T x={241} y={94} anchor="middle" fill={GREEN}>stopped</T>
      <Bug><T x={241} y={170} anchor="middle" fill={RED}>still running</T></Bug>
      <Fix><T x={241} y={170} anchor="middle" fill={GREEN}>stopped</T></Fix>
    </g>
  ),
  mirror: (
    <>
      <T x={160} y={62} anchor="middle" mono size={13}>docker.io/library/alpine</T>
      <Box x={14} y={78} w={64}>client</Box>
      <Box x={242} y={78} w={64}>mirror</Box>
      <path d="M78 95H242" stroke={DIM} strokeWidth={3} strokeDasharray="8 6" />
      <circle className="fx-go" r={6} fill={RED} style={{ offsetPath: 'path("M78 95H242")' }} />
      <circle className="fx-go2" r={6} fill={GREEN} style={{ offsetPath: 'path("M78 95H242")' }} />
      <Bug><T x={14} y={140} mono size={12.5} fill={RED}>/cache/v2/dockerhub/library/alpine</T><T x={14} y={164} weight={800} fill={RED}>404, falls back to the primary</T></Bug>
      <Fix><T x={14} y={140} mono size={12.5} fill={GREEN}>/v2/cache/library/alpine</T><T x={14} y={164} weight={800} fill={GREEN}>200, served by the mirror</T></Fix>
    </>
  ),
  convert: (
    <>
      <T x={14} y={66} fill={DIM}>Paragraph</T><Box x={14} y={76} w={126} h={48} />
      <T x={77} y={105} anchor="middle" size={15}>so <tspan fontWeight={900} fill={YELLOW}>very</tspan> bold</T>
      <path d="M148 100H168M162 93L170 100L162 107" fill="none" stroke={DIM} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      <T x={180} y={66} fill={DIM}>Quote</T><Box x={180} y={76} w={126} h={48} />
      <Bug><T x={243} y={105} anchor="middle" size={15}>so very bold</T><T x={180} y={150} fill={RED}>formatting stripped</T></Bug>
      <Fix><T x={243} y={105} anchor="middle" size={15}>so <tspan fontWeight={900} fill={YELLOW}>very</tspan> bold</T><T x={180} y={150} fill={GREEN}>formatting kept</T></Fix>
      <rect className="fx-gate" x={176} y={70} width={5} height={60} rx={2.5} fill={YELLOW} />
    </>
  ),
  cron: (
    <>
      {[60, 160].map((x, i) => (
        <g key={x}><circle cx={x} cy={90} r={27} fill={BOX} stroke={GREEN} strokeWidth={3} /><path className="fx-hand" style={{ transformOrigin: `${x}px 90px`, animationDuration: `${2.4 + i * 1.8}s` }} d={`M${x} 90V72`} stroke={WHITE} strokeWidth={3.4} strokeLinecap="round" /><T x={x} y={137} anchor="middle" mono size={12} fill={DIM}>{["*/5 * * * *", "0 9 * * *"][i]}</T></g>
      ))}
      <circle cx={260} cy={90} r={27} fill={BOX} stroke={DIM} strokeWidth={3} />
      <T x={260} y={137} anchor="middle" mono size={12} fill={WHITE}>61 * * * *</T>
      <Bug><circle className="fx-shake" cx={260} cy={90} r={27} fill="#5a1d1a" stroke={RED} strokeWidth={3} /><T x={260} y={95} anchor="middle" weight={800} fill={RED}>panic</T><T x={306} y={165} anchor="end" fill={RED}>the task dies without a message</T></Bug>
      <Fix><path d="M252 82L268 98M268 82L252 98" stroke={DIM} strokeWidth={3.6} strokeLinecap="round" /><T x={306} y={165} anchor="end" fill={GREEN}>logged, and only this one stops</T></Fix>
    </>
  ),
  nil: (
    <>
      <T x={14} y={66} fill={DIM}>previous plugin</T><Box x={14} y={78} w={76}>result</Box>
      <Box x={122} y={78} w={76}>Kmesh</Box>
      <T x={306} y={66} anchor="end" fill={DIM}>next plugin</T><Box x={230} y={78} w={76} />
      <path d="M90 95H122M198 95H230" stroke={DIM} strokeWidth={3} />
      <circle className="fx-stop" r={6} fill={RED} style={{ offsetPath: 'path("M90 95H122")' }} />
      <circle className="fx-go2" r={6} fill={GREEN} style={{ offsetPath: 'path("M90 95H230")' }} />
      <Bug><rect className="fx-shake" x={122} y={78} width={76} height={34} rx={7} fill="#5a1d1a" stroke={RED} strokeWidth={2} /><T x={160} y={100} anchor="middle" fill={RED} weight={800}>nil</T><T x={268} y={100} anchor="middle" fill={DIM}>nothing</T><T x={160} y={146} anchor="middle" fill={RED}>dereferenced nil and crashed</T></Bug>
      <Fix><T x={160} y={146} anchor="middle" fill={GREEN}>passes the previous result on</T><T x={268} y={100} anchor="middle">result</T></Fix>
    </>
  ),
  "service-day": (
    <>
      <path d="M20 104H300" stroke={DIM} strokeWidth={3} />
      {["22:00", "23:00", "00:00", "01:00", "03:00"].map((t, i) => (<g key={t}><path d={`M${28 + i * 66} 98V110`} stroke={DIM} strokeWidth={3} /><T x={28 + i * 66} y={128} anchor="middle" size={12} fill={DIM}>{t}</T></g>))}
      <T x={14} y={164} fill={DIM}>Sat 7 March</T><T x={306} y={164} anchor="end" fill={DIM}>Sun 8 March</T>
      <Bug><path d="M160 104V62H214V80H160" fill={RED} stroke={RED} strokeWidth={2} strokeLinejoin="round" /><T x={187} y={76} anchor="middle" size={12} weight={800}><tspan fill="#15191e">Sunday</tspan></T><T x={111} y={78} anchor="middle" fill={RED} weight={800}>not running?</T></Bug>
      <Fix><path d="M94 104V56H148V74H94" fill={GREEN} stroke={GREEN} strokeWidth={2} strokeLinejoin="round" /><T x={121} y={70} anchor="middle" size={12} weight={800}><tspan fill="#15191e">Sunday</tspan></T><T x={160} y={84} fill={GREEN} weight={800}>running</T></Fix>
      <circle className="fx-pulse" cx={111} cy={104} r={7} fill={YELLOW} />
    </>
  ),
  charset: (
    <>
      <T x={14} y={76} mono size={15.5} weight={700}>abcdefghijklmnopqrstuvw<tspan fill={YELLOW}>xyz</tspan></T>
      <rect x={14} y={86} width={242} height={6} rx={3} fill="#46505b" />
      <Bug><rect x={14} y={86} width={214} height={6} rx={3} fill={RED} /><T x={14} y={132} mono size={17} weight={700}>mac-c<tspan fill="#66717d">yrillic</tspan></T><T x={14} y={160} fill={RED}>unknown encoding: mac-c</T></Bug>
      <Fix><rect className="fx-grow" x={14} y={86} width={242} height={6} rx={3} fill={GREEN} /><T x={14} y={132} mono size={17} weight={700}>mac-cyrillic</T><T x={14} y={160} fill={GREEN}>Привет</T></Fix>
    </>
  ),
  untimed: (
    <>
      <path d="M30 90H290" stroke={DIM} strokeWidth={4} />
      {[30, 117, 203, 290].map((x, i) => (<circle key={x} cx={x} cy={90} r={8} fill={i % 3 ? "#1b2026" : WHITE} stroke={WHITE} strokeWidth={3} />))}
      <T x={14} y={122}>16:20</T><T x={306} y={122} anchor="end">16:35</T>
      <rect className="fx-bus" x={18} y={62} width={26} height={15} rx={4} fill={YELLOW} />
      <Bug><T x={117} y={122} anchor="middle" fill={RED} weight={800}>00:03</T><T x={203} y={122} anchor="middle" fill={RED} weight={800}>00:03</T><T x={160} y={158} anchor="middle" fill={RED}>no time was read as midnight</T></Bug>
      <Fix><T x={117} y={122} anchor="middle" fill={DIM}>no time</T><T x={203} y={122} anchor="middle" fill={DIM}>no time</T><T x={160} y={158} anchor="middle" fill={GREEN}>left empty, delay carried on</T></Fix>
    </>
  ),
  gate: (
    <>
      <rect x={12} y={72} width={56} height={62} rx={6} fill="#fff" /><path d="M20 84h16v16H20zM46 84h12v12H46zM20 110h12v12H20zM42 106h6v6h-6zM52 104h8v8h-8zM40 118h8v6h-8zM54 118h6v6h-6z" fill="#15191e" />
      <T x={40} y={152} anchor="middle" fill={DIM}>pass</T>
      <rect x={112} y={64} width={48} height={80} rx={9} fill={BOX} stroke={DIM} strokeWidth={2.5} />
      <T x={136} y={162} anchor="middle" fill={DIM}>scanner</T>
      <path d="M68 103H112" stroke={DIM} strokeWidth={3} strokeDasharray="7 5" />
      <path d="M160 84Q190 84 196 62T226 40" fill="none" stroke={DIM} strokeWidth={3} strokeDasharray="7 5" />
      <Box x={226} y={24} w={80} h={32}>server</Box>
      <Bug><path d="M186 58L204 76M204 58L186 76" stroke={RED} strokeWidth={4.5} strokeLinecap="round" /><T x={136} y={110} anchor="middle" size={22} weight={800} fill={RED}>…</T><path d="M214 118H306" stroke={RED} strokeWidth={7} strokeLinecap="round" /><T x={306} y={162} anchor="end" weight={800} fill={RED}>no signal, no entry</T></Bug>
      <Fix><path d="M122 104L133 116L151 92" fill="none" stroke={GREEN} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /><path d="M214 118L268 66" stroke={GREEN} strokeWidth={7} strokeLinecap="round" /><T x={306} y={162} anchor="end" weight={800} fill={GREEN}>checked on the phone</T></Fix>
      <rect x={206} y={112} width={14} height={34} rx={3} fill={DIM} />
    </>
  ),
  projection: (
    <>
      <path d="M0 70H320" stroke="#46505b" strokeWidth={2} />
      <path d="M160 70L40 176M160 70L280 176" stroke={WHITE} strokeWidth={3} />
      <path className="fx-lane" d="M160 72V176" stroke={YELLOW} strokeWidth={4} strokeDasharray="12 10" />
      {[[178, 78, 0.2], [205, 97, 0.48], [262, 148, 1.05]].map(([x, y, s], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0V-44" stroke={DIM} strokeWidth={5} /><rect x={-28} y={-74} width={56} height={32} rx={5} fill={[GREEN, YELLOW, WHITE][i]} /></g>
      ))}
      <T x={14} y={34} mono size={14}>scale = F / z</T>
      <T x={14} y={62} fill={DIM} size={12}>horizon, z is far</T><T x={14} y={168} fill={DIM} size={12}>z = 1</T>
    </>
  ),
};

const alt: Record<DiagramName, string> = {
  queries: "426 dots, one per query. 250 of them switch off, leaving 176.",
  cancel: "Ctrl+C sends a signal to the model call and to chat compression. Before the fix it never reached compression.",
  mirror: "The client asks the mirror for the image. Before: the wrong path and a 404. After: the right path, served by the mirror.",
  convert: "A paragraph with a bold word becomes a quote. Before, the bold was lost. After, it stays.",
  cron: "Three schedules. The invalid one used to panic. Now it is logged and the other two keep running.",
  nil: "Kmesh sits between two network plugins. Before, a nil result crashed it. After, it passes the previous result on.",
  "service-day": "A timeline of the night the clocks change in New York. Sunday's service day starts at 23:00 on Saturday, not at midnight.",
  charset: "The alphabet with the range a to w marked, then a to z. The name mac-cyrillic is cut to mac-c until the range is complete.",
  untimed: "A bus line with two untimed stops. They used to be predicted at 00:03. Now they stay empty.",
  projection: "A road running to the horizon with three signs that shrink with distance.",
  gate: "A pass is shown to a scanner at a gate. A scanner that has to ask a server is stuck without a signal. With a signed pass it checks the signature itself and the gate opens.",
};
// Most drawings are before and after a fix. This one compares two designs.
const tags: Partial<Record<DiagramName, [string, string]>> = { gate: ["Asks a server", "Signed pass"] };

export function FixDiagram({ name, className = "" }: { name: DiagramName; className?: string }) {
  const [bad, good] = tags[name] ?? ["Before", "After"];
  const w = (t: string) => 14 + t.length * 7.6;
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={alt[name]} data-motion="" className={`fix-diagram ${className}`}>
      {name !== "projection" && (
        <g aria-hidden="true">
          <Bug><rect x={14} y={14} width={w(bad)} height={24} rx={5} fill={RED} /><T x={14 + w(bad) / 2} y={31} anchor="middle" weight={800}><tspan fill="#15191e">{bad}</tspan></T></Bug>
          <Fix><rect x={14} y={14} width={w(good)} height={24} rx={5} fill={GREEN} /><T x={14 + w(good) / 2} y={31} anchor="middle" weight={800}><tspan fill="#15191e">{good}</tspan></T></Fix>
        </g>
      )}
      <g aria-hidden="true">{art[name]}</g>
    </svg>
  );
}
