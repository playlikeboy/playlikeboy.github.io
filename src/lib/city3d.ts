import {
  ACESFilmicToneMapping, AdditiveBlending, BoxGeometry, Color, ConeGeometry, CylinderGeometry, DirectionalLight, Fog, Group, HemisphereLight,
  InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial, type Object3D, PerspectiveCamera, PlaneGeometry, PointLight, Scene, Sprite,
  SpriteMaterial, Vector3, WebGLRenderer,
} from "three";
import type { CityBuilding, CityWindow } from "@/lib/city";
import { makeFinish } from "@/lib/finish";
import { addReflections, addSky, disposeScene, HORIZON, makeBike, models, paint, seeded, softSpot } from "@/lib/scene-kit";

// A street at night, seen from across the road. Every building is a project
// and every lit window is one merged pull request, so nothing here is drawn
// for looks except the dark skyline behind, which has no lights. Metres; x runs
// along the street, z towards the viewer.

const CW = 1.08, CH = 1.28; // one window's share of the wall
const SHOP = 1.75; // height of the ground floor
const WALLS = ["#33506a", "#5a3f56", "#3d5a4c", "#6b4a3a", "#3c4574", "#6a5a34", "#2f5560", "#643c42"];
const BOARDS = ["#ffc814", "#00573a", "#f2f5f7", "#1c4fd6", "#c8321f"];
const LAMPS = ["#ffd27a", "#ffc24f", "#ffe2a6", "#ffcf6b", "#ffdc94"];

export interface CityWindowAt { building: string; window: CityWindow; x: number; y: number }

export async function createCity(el: HTMLCanvasElement, plan: CityBuilding[]) {
  const renderer = new WebGLRenderer({ canvas: el, powerPreference: "high-performance" });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  const scene = new Scene();
  scene.fog = new Fog(HORIZON, 60, 190);
  const camera = new PerspectiveCamera(30, 1, 1, 400);
  const bikeFile = await models().loadAsync("/models/bike.glb");
  const random = seeded(41);
  const spot = softSpot();
  addReflections(scene, renderer, 0.25);
  addSky(scene, random);

  scene.add(new HemisphereLight("#a9c8ea", "#1b2026", 1.15));
  const moon = new DirectionalLight("#bcd6ff", 1.5);
  moon.position.set(-9, 12, 10);
  const warm = new DirectionalLight("#ffd9a0", 0.55);
  warm.position.set(8, 1.5, 12);
  scene.add(moon, warm);

  // Everything that the wet street mirrors.
  const town = new Group();
  const std = (color: string, roughness = 0.9) => new MeshStandardMaterial({ color, roughness });
  const box = (w: number, h: number, d: number, mat: MeshStandardMaterial | MeshBasicMaterial, x: number, y: number, z: number, into: Object3D = town) => {
    const b = new Mesh(new BoxGeometry(w, h, d), mat);
    b.position.set(x, y, z);
    into.add(b);
    return b;
  };

  // ---- street order: big buildings from the tallest to the right, low ones to its left, where the words are ----
  const BIG = 6, LOW = 8;
  const left = plan.slice(BIG, BIG + LOW).reverse();
  if (left.length > 4) [left[1], left[4]] = [left[4], left[1]];
  const row = [...left, ...plan.slice(0, BIG), ...plan.slice(BIG + LOW)];

  const trim = std("#c9d2d8", 0.8), dark = std("#141b22"), steel = std("#46525e", 0.6), tank = std("#0b0e11", 0.5), shutter = std("#54616d", 0.7);
  const all: { building: string; window: CityWindow; x: number; y: number; lit: boolean; hue: number }[] = [];
  const unlit: [number, number][] = [];
  let x = 0;
  let tallest = { x: 0, n: 0 };
  const stops: { name: string; x: number; park: number; count: number }[] = [];
  row.forEach((b, bi) => {
    const n = b.windows.length;
    const cols = n === 1 ? 1 : Math.max(2, Math.round(Math.sqrt(n * 0.62)));
    const rows = Math.ceil(n / cols);
    const w = cols * CW + (n === 1 ? 0.95 : 0.7), h = SHOP + rows * CH + 0.35, d = 4 + random() * 2;
    const cx = x + w / 2;
    const wall = std(WALLS[bi % WALLS.length]);
    box(w, h, d, wall, cx, h / 2, -d / 2);
    if (n > tallest.n) tallest = { x: cx, n };
    stops.push({ name: b.name, x: cx, park: cx - w / 2 - 0.35, count: n });

    // Floors, roof edge and the things people keep on roofs.
    for (let r = 0; r <= rows; r++) box(w + 0.1, 0.07, 0.14, trim, cx, SHOP + r * CH, 0.05);
    if (n === 1) {
      const roof = new Mesh(new ConeGeometry(w * 0.79, 1.15, 4), std("#8a3b2c"));
      roof.rotation.y = Math.PI / 4;
      roof.scale.z = (d / w) * 0.98;
      roof.position.set(cx, h + 0.57, -d / 2);
      town.add(roof);
    } else {
      box(w + 0.16, 0.42, 0.16, wall, cx, h + 0.2, 0.02);
      const t = new Mesh(new CylinderGeometry(0.48, 0.52, 0.95, 14), tank);
      t.position.set(cx - w / 2 + 0.95, h + 0.85, -1.7);
      town.add(t);
      box(0.05, 1.7, 0.05, steel, cx + w / 2 - 0.6, h + 0.85, -1.1);
      box(0.6, 0.04, 0.04, steel, cx + w / 2 - 0.6, h + 1.45, -1.1);
      box(0.42, 0.04, 0.04, steel, cx + w / 2 - 0.6, h + 1.25, -1.1);
    }
    // The count, on the roof of anything worth counting.
    if (n >= 4) {
      const wide = n > 9 ? 1.9 : 1.25;
      const art = paint(wide * 128, 128, (c) => {
        c.fillStyle = "#00573a"; c.fillRect(0, 0, wide * 128, 128);
        c.strokeStyle = "#fff"; c.lineWidth = 6; c.strokeRect(9, 9, wide * 128 - 18, 110);
        c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `800 92px ${sans}`;
        c.fillText(String(n), wide * 64, 71);
      });
      const s = n > 40 ? 1.75 : 1.15;
      const sign = new Mesh(new PlaneGeometry(wide * s, s), new MeshBasicMaterial({ map: art, toneMapped: false, color: "#e8e8e8" }));
      sign.position.set(cx, h + 0.55 + s / 2, -0.25);
      town.add(sign);
      for (const k of [-0.32, 0.32]) box(0.07, 0.7, 0.07, steel, cx + k * wide * s, h + 0.35, -0.32);
    }

    // Shop front: the project's name over a shutter or a door.
    const ink = BOARDS[bi % BOARDS.length], bw = w - 0.14, px = 150;
    const name = paint(Math.round(bw * px), Math.round(0.56 * px), (c) => {
      const W = bw * px, H = 0.56 * px;
      c.fillStyle = ink; c.fillRect(0, 0, W, H);
      c.fillStyle = ink === "#ffc814" || ink === "#f2f5f7" ? "#15191e" : "#fff";
      let size = 62;
      do c.font = `800 ${size--}px ${sans}`; while (c.measureText(b.name).width > W - 26 && size > 16);
      c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText(b.name, W / 2, H / 2 + size * 0.07);
    });
    name.anisotropy = 8;
    const plate = new Mesh(new PlaneGeometry(bw, 0.56), new MeshBasicMaterial({ map: name, color: "#e2e2e2", toneMapped: false }));
    plate.position.set(cx, SHOP - 0.34, 0.16);
    town.add(plate);
    box(bw + 0.08, 0.62, 0.12, dark, cx, SHOP - 0.34, 0.09);
    const doorW = Math.min(0.8, w * 0.4);
    box(doorW, 1.08, 0.08, dark, cx - w / 2 + doorW / 2 + 0.22, 0.54, 0.03);
    if (w - doorW > 1.3) box(w - doorW - 0.66, 0.98, 0.08, shutter, cx + doorW / 2 + 0.11, 0.55, 0.03);

    // Windows: bottom floor first, in the order they were merged. The rest of a floor stays dark.
    for (let i = 0; i < cols * rows; i++) {
      const c = i % cols, r = Math.floor(i / cols);
      const wx = cx + (c - (cols - 1) / 2) * CW, wy = SHOP + r * CH + CH / 2;
      if (i < n) all.push({ building: b.name, window: b.windows[i], x: wx, y: wy, lit: false, hue: Math.floor(random() * LAMPS.length) });
      else unlit.push([wx, wy]);
    }
    x += w + 0.32 + (random() < 0.28 ? 1.1 : 0);
  });
  const length = x;
  const order = all.map((_, i) => i).sort((a, b) => all[a].window.date.localeCompare(all[b].window.date) || a - b);

  // ---- windows, one mesh for all of them ----
  const pane = paint(64, 80, (c) => {
    c.fillStyle = "#fff"; c.fillRect(0, 0, 64, 80);
    c.fillStyle = "rgba(120,60,10,.32)"; c.fillRect(0, 0, 13, 80); c.fillRect(51, 0, 13, 80); // curtains
    c.fillStyle = "rgba(255,255,255,.4)"; c.fillRect(16, 5, 32, 22);
    c.fillStyle = "#2a2118"; c.fillRect(30, 0, 4, 80); c.fillRect(0, 29, 64, 4);
  });
  const WW = 0.62, WH = 0.8, OFF = new Color("#131d27"), HOT = new Color("#ffffff");
  const m = new Matrix4(), hue = new Color();
  const frames = new InstancedMesh(new BoxGeometry(WW + 0.14, WH + 0.14, 0.08), trim, all.length + unlit.length);
  const panes = new InstancedMesh(new PlaneGeometry(WW, WH), new MeshBasicMaterial({ map: pane, toneMapped: false }), all.length + unlit.length);
  const halo = new MeshBasicMaterial({ map: spot, color: "#ffb347", blending: AdditiveBlending, transparent: true, opacity: 0.34, depthWrite: false, fog: false });
  const halos = new InstancedMesh(new PlaneGeometry(2.5, 2.7), halo, all.length);
  [...all.map((w): [number, number] => [w.x, w.y]), ...unlit].forEach(([wx, wy], i) => {
    frames.setMatrixAt(i, m.makeTranslation(wx, wy, 0.03));
    panes.setMatrixAt(i, m.makeTranslation(wx, wy, 0.08));
    panes.setColorAt(i, OFF);
  });
  all.forEach((_, i) => halos.setMatrixAt(i, m.makeScale(0, 0, 0)));
  for (const mesh of [frames, panes, halos]) mesh.frustumCulled = false;
  town.add(frames, panes, halos);

  // ---- behind: a skyline with every light off ----
  const far = new InstancedMesh(new BoxGeometry(1, 1, 1), new MeshBasicMaterial({ color: "#132233" }), 40);
  for (let i = 0; i < 40; i++) {
    const h = 6 + random() * 15, w = 4 + random() * 5;
    far.setMatrixAt(i, m.makeScale(w, h, 4).setPosition(-34 + (i / 39) * (length + 68), h / 2, -24 - random() * 26));
  }
  far.frustumCulled = false;
  scene.add(far);

  // ---- street ----
  const mirror = town.clone(true);
  mirror.scale.y = -1;
  scene.add(town, mirror);
  const street = new Mesh(new PlaneGeometry(length + 200, 46), new MeshStandardMaterial({ color: "#10161d", roughness: 0.35, metalness: 0.2, transparent: true, opacity: 0.8 }));
  street.rotation.x = -Math.PI / 2;
  street.position.set(length / 2, 0, 18);
  scene.add(street);
  const back = new Mesh(new PlaneGeometry(length + 300, 60), std("#0c141b"));
  back.rotation.x = -Math.PI / 2;
  back.position.set(length / 2, -0.02, -31);
  scene.add(back);
  box(length + 160, 0.13, 1.3, std("#3a444e"), length / 2, 0.05, 0.75, scene);
  const paintMark = new MeshBasicMaterial({ color: "#ffc814" });
  for (let i = -8; i < length / 5 + 8; i++) box(2.4, 0.012, 0.16, paintMark, i * 5, 0.01, 6.4, scene);
  const glow = new SpriteMaterial({ map: spot, color: "#ffd98a", blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.7, fog: false });
  const pool = new MeshBasicMaterial({ map: spot, color: "#ffcf7a", blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.22 });
  // Lamps stand between buildings, so they never cover a name.
  for (const lx of [-13, -5, ...stops.filter((_, i) => i % 2 === 0).map((b) => b.park + 0.18), length + 6, length + 15]) {
    box(0.09, 4.3, 0.09, steel, lx, 2.15, 1.25, scene);
    box(0.08, 0.08, 1.2, steel, lx, 4.3, 1.8, scene);
    box(0.2, 0.08, 0.5, new MeshBasicMaterial({ color: "#ffe6a3" }), lx, 4.24, 2.35, scene);
    const g = new Sprite(glow); g.position.set(lx, 4.2, 2.4); g.scale.setScalar(2.6); scene.add(g);
    const p = new Mesh(new PlaneGeometry(9, 6), pool); p.rotation.x = -Math.PI / 2; p.position.set(lx, 0.03, 3.4); scene.add(p);
  }

  // ---- the rider, who goes where you look ----
  const { bike, tilt, wheels } = makeBike(bikeFile.scene, spot);
  bike.position.set(tallest.x - 9, 0, 4.5);
  scene.add(bike);
  const lamp = new PointLight("#ffe0a8", 26, 12, 1.6);
  scene.add(lamp);

  const size = { w: 1, h: 1 };
  const v = new Vector3();
  let hot = -1, turn = 0;

  const light = (i: number, on: boolean, heat = 0) => {
    const w = all[i];
    w.lit = on;
    panes.setColorAt(i, on ? hue.set(LAMPS[w.hue]).lerp(HOT, heat) : OFF);
    const grow = heat ? 1.32 : 1;
    panes.setMatrixAt(i, m.makeScale(grow, grow, 1).setPosition(w.x, w.y, heat ? 0.22 : 0.08));
    frames.setMatrixAt(i, m.makeScale(grow, grow, 1).setPosition(w.x, w.y, heat ? 0.16 : 0.03));
    const g = on ? 1 + heat * 0.7 : 0;
    halos.setMatrixAt(i, m.makeScale(g, g, g).setPosition(w.x, w.y, 0.12));
    panes.instanceColor!.needsUpdate = panes.instanceMatrix.needsUpdate = frames.instanceMatrix.needsUpdate = halos.instanceMatrix.needsUpdate = true;
  };

  const finish = makeFinish(renderer, scene, camera, 0.5, 0.72);

  return {
    count: all.length,
    /** The buildings from left to right, and the one with the most lights. */
    stops,
    length,
    tallest: tallest.x,
    /** The day the nth light came on. */
    dateOf: (n: number) => all[order[Math.min(order.length, Math.max(1, n)) - 1]].window.date,
    /** Lights the first n windows, in the order they were merged. */
    lightUp(n: number) { order.forEach((i, k) => { if (all[i].lit !== k < n) light(i, k < n, i === hot ? 1 : 0); }); },
    resize(w: number, h: number) {
      Object.assign(size, { w, h });
      finish.resize(w, h);
    },
    /** Metres of street across the view: enough that the tallest roof fits too. */
    across: () => Math.max(Math.min(44, Math.max(17, size.w / 33)), (27.5 * size.w) / size.h),
    /** Moves the rider towards x and says how far there is to go. */
    ride(x: number, dt: number) {
      const gap = x - bike.position.x, step = Math.sign(gap) * Math.min(Math.abs(gap), 11 * dt, Math.abs(gap) * 3 * dt + 0.002);
      bike.position.x += step;
      const face = gap < 0 ? Math.PI : 0;
      if (Math.abs(gap) > 0.6) turn += (face - turn) * (1 - Math.exp(-dt * 6));
      bike.rotation.y = turn;
      bike.position.z = 4.5 + (turn / Math.PI) * 3.6; // keeps left both ways
      tilt.rotation.x = 0;
      for (const w of wheels) w.rotation.z -= Math.abs(step) / 0.31;
      return Math.abs(gap);
    },
    draw(x: number) {
      const wide = this.across(), shape = size.w / size.h;
      const dist = 52;
      camera.aspect = shape;
      camera.fov = (Math.atan(wide / 2 / shape / dist) * 360) / Math.PI;
      const tall = wide / shape;
      // The street sits near the bottom edge whatever the shape of the view.
      camera.position.set(x + (x - length / 2) * -0.12, 7.4, dist);
      camera.lookAt(x, 3.4, 0);
      camera.setViewOffset(size.w, size.h, 0, -size.h * (0.5 - (5.6 / tall)) + 0, size.w, size.h);
      camera.updateProjectionMatrix();
      lamp.position.set(bike.position.x + (turn > 1.5 ? -2.4 : 2.4), 0.9, bike.position.z);
      finish.draw();
    },
    /** The lit window nearest a point in pixels, if one is close enough. */
    windowAt(px: number, py: number, reach: number): CityWindowAt | null {
      let best = -1, near = reach;
      all.forEach((w, i) => {
        if (!w.lit) return;
        v.set(w.x, w.y, 0.1).project(camera);
        const dx = (v.x * 0.5 + 0.5) * size.w - px, dy = (0.5 - v.y * 0.5) * size.h - py, far = Math.hypot(dx, dy);
        if (far < near) { near = far; best = i; }
      });
      if (best !== hot) {
        if (hot >= 0) light(hot, all[hot].lit);
        hot = best;
        if (hot >= 0) light(hot, true, 1);
      }
      if (best < 0) return null;
      v.set(all[best].x, all[best].y + 0.6, 0.1).project(camera);
      return { building: all[best].building, window: all[best].window, x: (v.x * 0.5 + 0.5) * size.w, y: (0.5 - v.y * 0.5) * size.h };
    },
    dispose() { finish.dispose(); disposeScene(scene, renderer); },
  };
}

const sans = getComputedStyle(document.documentElement).getPropertyValue("--font-prose") || "sans-serif";
export type City = Awaited<ReturnType<typeof createCity>>;
