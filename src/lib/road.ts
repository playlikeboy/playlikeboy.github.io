// The road used by the home page and /ride: a flat road seen from a rider's
// height, drawn as SVG. Everything here is plain arithmetic, so the server can
// draw the first frame and the browser can carry on from it.
//
// A point X units right of the centre and H units above the road, Z units
// ahead, lands on screen at
//   scale = F / Z
//   x = CX + (X - cam) * scale + bend(Z)
//   y = HORIZON + (EYE - H) * scale

export const VIEW = { w: 1600, h: 640 };
export const HORIZON = 400;
const CX = VIEW.w / 2;
const EYE = 1.5;
const F = (VIEW.h - HORIZON) / EYE; // the road meets the bottom edge at Z = 1
export const HALF_ROAD = 2.5;
export const FAR = 64;
const DASH = 1.7;
const GAP = 2.7;

export interface View {
  /** distance ridden, in road units */
  dist: number;
  /** rider position across the road, 0 is the centre line */
  cam: number;
}

/** Sideways drift of the road at depth z, in pixels. Zero under the wheels. */
function bend(z: number, dist: number) {
  const k = (z / FAR) ** 1.6;
  return 260 * k * Math.sin(dist / 47) + 90 * k * Math.sin(dist / 19 + 1);
}

export function project(x: number, z: number, v: View, height = 0) {
  const s = F / z;
  return { x: CX + (x - v.cam) * s + bend(z, v.dist), y: HORIZON + (EYE - height) * s, s };
}

const n = (v: number) => v.toFixed(1);

function strip(x0: number, x1: number, z0: number, z1: number, v: View) {
  const a = project(x0, z0, v), b = project(x1, z0, v), c = project(x1, z1, v), d = project(x0, z1, v);
  return `M${n(a.x)} ${n(a.y)}L${n(b.x)} ${n(b.y)}L${n(c.x)} ${n(c.y)}L${n(d.x)} ${n(d.y)}Z`;
}

const DEPTHS = [0.9, 1.3, 1.9, 2.8, 4, 6, 9, 13, 19, 28, 42, FAR];

function band(x0: number, x1: number, v: View) {
  const near = DEPTHS.map((z) => project(x0, z, v));
  const far = [...DEPTHS].reverse().map((z) => project(x1, z, v));
  return "M" + [...near, ...far].map((p) => `${n(p.x)} ${n(p.y)}`).join("L") + "Z";
}

export function roadPaths(v: View) {
  const step = DASH + GAP;
  let dashes = "";
  for (let z = step - (v.dist % step) - step; z < 44; z += step) {
    const z0 = Math.max(z, 0.9);
    const z1 = z + DASH;
    if (z1 > 0.95) dashes += strip(-0.075, 0.075, z0, z1, v);
  }
  return {
    surface: band(-HALF_ROAD, HALF_ROAD, v),
    left: band(-HALF_ROAD + 0.16, -HALF_ROAD + 0.28, v),
    right: band(HALF_ROAD - 0.28, HALF_ROAD - 0.16, v),
    dashes,
  };
}

export interface Placed {
  transform: string;
  opacity: number;
  z: number;
}

/**
 * Places something drawn in a box 100 units per road unit, with its origin on
 * the ground. It comes round again every `loop` units.
 */
export function place(x: number, start: number, loop: number, v: View): Placed {
  let z = (start - v.dist) % loop;
  if (z < 0) z += loop;
  z += 0.75;
  const p = project(x, z, v);
  const fade = Math.min(1, Math.max(0, (FAR - z) / 14));
  return { transform: `translate(${n(p.x)} ${n(p.y)}) scale(${(p.s / 100).toFixed(4)})`, opacity: +fade.toFixed(2), z };
}
