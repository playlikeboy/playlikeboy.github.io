import {
  ACESFilmicToneMapping, AdditiveBlending, BackSide, BoxGeometry, CanvasTexture, Color, CylinderGeometry, DirectionalLight, Fog, Group,
  HemisphereLight, IcosahedronGeometry, InstancedMesh, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  type Object3D, PerspectiveCamera, PlaneGeometry, PMREMGenerator, PointLight, Points, PointsMaterial, BufferGeometry, Float32BufferAttribute,
  Raycaster, RepeatWrapping, Scene, ShaderMaterial, SphereGeometry, Sprite, SpriteMaterial, SRGBColorSpace, TextureLoader, Vector2, WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { roadside } from "@/data/roadside";
import { HALF_ROAD, type Prop, type RoadState } from "@/lib/road3d-size";

// The 3D night road behind the hero and in /ride. The bike stays at x = 0 and
// the world slides past it: x runs forward, y up, z to the rider's right, in
// metres. Models come from models/*.sculta (see scripts/models.mjs).

const LANE = -1.7; // ride on the left, as in India
const LOOP = 160;
const HORIZON = "#29425a";
const WHEEL = 0.31;

/** Numbers that look random but are the same on every visit. */
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const wrap = (x: number, from: number) => ((((x - from) % LOOP) + LOOP) % LOOP) + from;

function canvas(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const el = Object.assign(document.createElement("canvas"), { width: w, height: h });
  draw(el.getContext("2d")!);
  const texture = new CanvasTexture(el);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

const softSpot = () => canvas(128, 128, (c) => {
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.16, "rgba(255,255,255,.5)");
  g.addColorStop(0.4, "rgba(255,255,255,.14)");
  g.addColorStop(0.7, "rgba(255,255,255,.03)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
});

const lanes = { side: LANE, chase: 0 };

export async function createRoad(el: HTMLCanvasElement, view: "side" | "chase") {
  const renderer = new WebGLRenderer({ canvas: el, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new Scene();
  scene.fog = new Fog(HORIZON, 26, 118);
  const camera = new PerspectiveCamera(40, 1, 0.1, 400);
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const [bikeFile, propFile, boardArt] = await Promise.all([
    loader.loadAsync("/models/bike.glb"),
    view === "chase" ? loader.loadAsync("/models/props.glb") : null,
    new TextureLoader().loadAsync("/models/boards.webp"),
  ]);

  const env = new PMREMGenerator(renderer);
  scene.environment = env.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.34;
  env.dispose();
  const spot = softSpot();
  const random = seeded(77);

  // ---- light ----
  scene.add(new HemisphereLight("#a9c8ea", "#20262c", 0.85));
  const key = new DirectionalLight("#ffe9c9", 2.1);
  key.position.set(view === "side" ? 5 : -6, 6, 7);
  const rim = new DirectionalLight("#6fa8ff", 1.6);
  rim.position.set(-7, 4, -6);
  scene.add(key, rim);

  // ---- sky ----
  scene.add(new Mesh(new SphereGeometry(300, 24, 16), new ShaderMaterial({
    side: BackSide, depthWrite: false, fog: false, toneMapped: false,
    uniforms: { low: { value: new Color(HORIZON) }, high: { value: new Color("#0a1220") } },
    vertexShader: "varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform vec3 low; uniform vec3 high; varying float h; void main(){ gl_FragColor = vec4(mix(low, high, smoothstep(0.0, 0.34, h)), 1.0); \n#include <colorspace_fragment>\n }",
  })));
  const starAt: number[] = [];
  for (let i = 0; i < 420; i++) {
    const a = random() * Math.PI * 2, h = 0.08 + random() * 0.9, r = Math.sqrt(1 - h * h);
    starAt.push(280 * r * Math.cos(a), 280 * h, 280 * r * Math.sin(a));
  }
  scene.add(new Points(new BufferGeometry().setAttribute("position", new Float32BufferAttribute(starAt, 3)), new PointsMaterial({ color: "#cfe0f2", size: 1.7, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.75 })));

  // ---- ground and road ----
  const ground = new Mesh(new PlaneGeometry(420, 420), new MeshStandardMaterial({ color: "#101c18", roughness: 1 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.03;
  const grit = canvas(512, 512, (c) => {
    c.fillStyle = "#3a4149"; c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9000; i++) {
      const v = 40 + random() * 60;
      c.fillStyle = `rgba(${v},${v + 5},${v + 11},.5)`;
      c.fillRect(random() * 512, random() * 512, 1 + random() * 2.5, 1 + random() * 1.6);
    }
    c.fillStyle = "rgba(20,24,29,.28)"; // the darker strips tyres leave
    c.fillRect(0, 96, 512, 60); c.fillRect(0, 356, 512, 60);
  });
  grit.wrapS = grit.wrapT = RepeatWrapping;
  grit.repeat.set(420 / 7.2, 1);
  grit.anisotropy = maxAniso;
  const tarmac = new Mesh(new PlaneGeometry(420, HALF_ROAD * 2), new MeshStandardMaterial({ map: grit, color: "#8f9193", roughness: 0.9 }));
  tarmac.rotation.x = -Math.PI / 2;
  scene.add(ground, tarmac);

  const white = new MeshStandardMaterial({ color: "#eef2f5", roughness: 0.7, emissive: "#eef2f5", emissiveIntensity: 0.16 });
  const yellow = new MeshStandardMaterial({ color: "#ffc814", roughness: 0.7, emissive: "#ffb400", emissiveIntensity: 0.3 });
  for (const z of [-HALF_ROAD + 0.25, HALF_ROAD - 0.25]) {
    const line = new Mesh(new BoxGeometry(420, 0.012, 0.13), white);
    line.position.set(0, 0.004, z);
    scene.add(line);
  }
  const STRIDE = 8;
  const dashes = new InstancedMesh(new BoxGeometry(3, 0.012, 0.15), yellow, 44);
  const m = new Matrix4();
  for (let i = 0; i < 44; i++) dashes.setMatrixAt(i, m.makeTranslation((i - 14) * STRIDE, 0.005, 0));
  dashes.frustumCulled = false;
  scene.add(dashes);

  // ---- things that pass by ----
  const passing: { object: Object3D; x: number; from: number }[] = [];
  const pass = (object: Object3D, x: number, from = -46) => { scene.add(object); passing.push({ object, x, from }); };

  // Street lamps, and the light each one drops on the road.
  const steel = new MeshStandardMaterial({ color: "#3c4854", roughness: 0.6, metalness: 0.4 });
  const glow = new SpriteMaterial({ map: spot, color: "#ffd98a", blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.75, fog: false });
  const pool = new MeshBasicMaterial({ map: spot, color: "#ffcf7a", blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.2 });
  const poolShape = new PlaneGeometry(13, 9);
  const post = new CylinderGeometry(0.03, 0.05, 6, 8), arm = new CylinderGeometry(0.04, 0.04, 1.7, 8), head = new BoxGeometry(0.62, 0.09, 0.24);
  const bulb = new MeshBasicMaterial({ color: "#ffe6a3", fog: false });
  const LAMP_GAP = 20;
  for (let i = 0; i < LOOP / LAMP_GAP; i++) {
    const lamp = new Group();
    const side = view === "chase" && i % 2 ? 1 : -1;
    const pole = new Mesh(post, steel); pole.position.y = 3;
    const reach = new Mesh(arm, steel); reach.position.set(0, 5.95, -side * 0.85); reach.rotation.x = Math.PI / 2;
    const light = new Mesh(head, bulb); light.position.set(0, 5.9, -side * 1.7);
    const halo = new Sprite(glow); halo.position.copy(light.position); halo.scale.setScalar(2.4);
    const patch = new Mesh(poolShape, pool); patch.rotation.x = -Math.PI / 2; patch.position.set(0, 0.02, -side * 2.6);
    lamp.add(pole, reach, light, halo, patch);
    lamp.position.z = side * (HALF_ROAD + 0.9);
    pass(lamp, i * LAMP_GAP + 6);
  }
  const lampLights = [0, 1].map(() => { const l = new PointLight("#ffd08a", 46, 17, 1.7); l.position.set(0, 5.2, -2.6); scene.add(l); return l; });

  // Product boards.
  boardArt.colorSpace = SRGBColorSpace;
  boardArt.anisotropy = maxAniso;
  boardArt.minFilter = LinearMipmapLinearFilter;
  boardArt.magFilter = LinearFilter;
  const boards: Mesh[] = [];
  const BW = 4.5, BH = BW * (300 / 1024);
  const leg = new CylinderGeometry(0.06, 0.06, 1, 8), back = new BoxGeometry(BW, BH, 0.09);
  roadside.forEach((sign, i) => {
    const face = new PlaneGeometry(BW, BH);
    const uv = face.attributes.uv, col = i % 2, row = Math.floor(i / 2);
    for (let k = 0; k < uv.count; k++) uv.setXY(k, (col + uv.getX(k)) / 2, 1 - (row + 1 - uv.getY(k)) / 4);
    const board = new Group();
    const front = new Mesh(face, new MeshBasicMaterial({ map: boardArt, color: "#dcdcdc", toneMapped: false }));
    front.position.z = 0.05;
    front.userData.id = sign.id;
    boards.push(front);
    const plate = new Mesh(back, steel);
    board.add(front, plate);
    const base = view === "side" ? 0.75 : 1.2;
    for (const x of [-BW / 2 + 0.6, BW / 2 - 0.6]) {
      const l = new Mesh(leg, steel); l.scale.y = base + 0.1; l.position.set(x, -BH / 2 - base / 2, -0.02); board.add(l);
    }
    board.position.y = base + BH / 2;
    if (view === "side") { board.position.z = -7.4; board.rotation.y = 0.32; }
    else { const s = i % 2 ? -1 : 1; board.position.z = s * 6.9; board.rotation.y = -Math.PI / 2 - s * 0.28; }
    pass(board, i * 20 + 15);
  });

  // Trees and town, in one mesh each.
  const LEAVES = 46;
  const trees = new InstancedMesh(new IcosahedronGeometry(1, 1), new MeshStandardMaterial({ color: "#1b3a2c", roughness: 1, flatShading: true }), LEAVES * 2);
  const treeAt = Array.from({ length: LEAVES }, () => {
    const side = view === "side" || random() < 0.5 ? -1 : 1;
    return { x: random() * LOOP, z: side * (15 + random() * 20), s: 0.7 + random() * 0.95 };
  });
  trees.frustumCulled = false;
  scene.add(trees);

  const windows = canvas(128, 256, (c) => {
    c.fillStyle = "#0b1622"; c.fillRect(0, 0, 128, 256);
    for (let y = 0; y < 12; y++) for (let x = 0; x < 6; x++) if (random() < 0.42) {
      c.fillStyle = random() < 0.8 ? "#ffcf6b" : "#bfe0ff"; c.globalAlpha = 0.45 + random() * 0.55;
      c.fillRect(9 + x * 19, 10 + y * 20, 10, 11);
    }
  });
  const facade = new MeshBasicMaterial({ map: windows, fog: true });
  const TOWN = 46;
  const town = new InstancedMesh(new BoxGeometry(1, 1, 1), [facade, facade, new MeshBasicMaterial({ color: "#0b1622" }), facade, facade, facade], TOWN);
  const townAt = Array.from({ length: TOWN }, () => {
    const side = view === "side" || random() < 0.5 ? -1 : 1;
    return { x: random() * LOOP, z: side * (40 + random() * 32), w: 6 + random() * 9, h: 5 + random() * random() * 14 };
  });
  town.frustumCulled = false;
  scene.add(town);

  // ---- the bike ----
  const bike = new Group(), tilt = new Group(), art = bikeFile.scene;
  art.position.x = -0.69;
  tilt.add(art);
  bike.add(tilt);
  scene.add(bike);
  const wheels: Object3D[] = [];
  art.traverse((n) => { if (/^(rear|front)_(tyre|rim|disc)$/.test(n.name)) wheels.push(n); });
  art.traverse((n) => {
    if (!(n instanceof Mesh)) return;
    const mat = n.material as MeshStandardMaterial;
    if (mat.name === "taillight") mat.emissiveIntensity = 3;
    if (mat.name === "headlight") mat.emissiveIntensity = 1.8;
    if (mat.name === "jacket") mat.color.set("#2c3644");
    if (mat.name === "jeans") mat.color.set("#3d5678");
  });
  const shade = new Mesh(new PlaneGeometry(2.9, 1.25), new MeshBasicMaterial({ map: spot, color: "#000000", transparent: true, opacity: 0.85, depthWrite: false }));
  shade.rotation.x = -Math.PI / 2; shade.position.y = 0.012;
  bike.add(shade);
  const flare = (color: string, size: number, opacity: number, x: number, y: number) => {
    const s = new Sprite(new SpriteMaterial({ map: spot, color, blending: AdditiveBlending, depthWrite: false, transparent: true, opacity, fog: false }));
    s.scale.setScalar(size); s.position.set(x, y, 0); tilt.add(s);
  };
  flare("#ffd890", 1.05, 0.7, 0.72, 0.79);
  flare("#ff3a28", 0.8, 0.8, -0.79, 0.88);
  const beam = new Mesh(new PlaneGeometry(9, 3), new MeshBasicMaterial({ map: spot, color: "#fff0cc", blending: AdditiveBlending, transparent: true, opacity: 0.5, depthWrite: false }));
  beam.rotation.x = -Math.PI / 2; beam.position.set(5, 0.018, 0);
  bike.add(beam);

  // ---- /ride only ----
  const makeProp = (kind: Prop["kind"]): Prop | null => {
    if (!propFile) return null;
    const object = new Group();
    for (const n of propFile.scene.children) if (n.name.startsWith(kind)) object.add(n.clone());
    if (kind === "bug") object.scale.setScalar(1.25);
    object.visible = false;
    scene.add(object);
    return { object, kind };
  };

  // ---- framing ----
  const size = { w: 1, h: 1, top: 0 };
  const orbit = { angle: 0.62 };
  function frame() {
    if (view === "chase") {
      camera.fov = size.w / size.h > 1 ? 58 : 74;
      camera.aspect = size.w / size.h;
      camera.clearViewOffset();
      camera.updateProjectionMatrix();
      return;
    }
    // The signs cover the top of the hero, so aim the lens at the free strip
    // under them and size the bike to that strip.
    const strip = size.h - size.top;
    const wide = size.w >= 1024; // narrow screens have buttons under the wheels
    const perMetre = Math.min(strip * (wide ? 0.76 : 0.72), size.w * 0.62) / 1.66;
    camera.fov = (Math.atan(size.h / 2 / (perMetre * 7)) * 360) / Math.PI;
    camera.aspect = size.w / size.h;
    camera.setViewOffset(size.w, size.h, 0, size.h / 2 - (size.top + strip * (wide ? 0.52 : 0.42)), size.w, size.h);
    camera.updateProjectionMatrix();
  }

  const ray = new Raycaster();
  const at = new Vector2();

  return {
    resize(w: number, h: number, top: number) {
      Object.assign(size, { w, h, top });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(w, h, false);
      frame();
    },
    makeProp,
    show(on: boolean) { bike.visible = on; },
    /** 0 looks at the bike from the side, higher numbers from the front. */
    look(angle: number) { orbit.angle = angle; },
    draw(s: RoadState) {
      for (const p of passing) p.object.position.x = wrap(p.x - s.dist, p.from);
      dashes.position.x = -(s.dist % STRIDE);
      grit.offset.x = (s.dist / 7.2) % 1;
      for (let i = 0; i < LEAVES; i++) {
        const t = treeAt[i], x = wrap(t.x - s.dist, -70);
        trees.setMatrixAt(i * 2, m.makeScale(t.s, t.s * 1.25, t.s).setPosition(x, t.s * 1.1, t.z));
        trees.setMatrixAt(i * 2 + 1, m.makeScale(t.s * 0.75, t.s, t.s * 0.75).setPosition(x + t.s * 0.8, t.s * 0.8, t.z + 0.5));
      }
      trees.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < TOWN; i++) {
        const b = townAt[i];
        town.setMatrixAt(i, m.makeScale(b.w, b.h, b.w).setPosition(wrap(b.x - s.dist * 0.35, -80), b.h / 2, b.z));
      }
      town.instanceMatrix.needsUpdate = true;
      lampLights.forEach((l, i) => { l.position.x = ((((6 - s.dist) % LAMP_GAP) + LAMP_GAP) % LAMP_GAP) - (i ? LAMP_GAP : 0); });

      bike.position.z = lanes[view] + s.x;
      bike.position.y = Math.sin(s.dist * 0.85) * 0.006;
      tilt.rotation.set(s.lean, 0, 0);
      bike.rotation.y = -s.lean * 0.3;
      // A wheelie turns about the rear hub, not the middle of the bike.
      art.rotation.z = s.wheelie;
      art.position.set(-0.69 + WHEEL * Math.sin(s.wheelie), WHEEL * (1 - Math.cos(s.wheelie)), 0);
      for (const w of wheels) w.rotation.z = -s.dist / WHEEL;

      if (view === "chase") {
        camera.position.set(-5.3, 2.5, s.x * 0.62);
        camera.lookAt(7, 0.75, s.x * 0.45);
      } else {
        // The helmet rises in a wheelie, so the camera rises with it. Otherwise it
        // would go behind the signs.
        const up = s.wheelie * 0.36;
        const t = { x: 0.05, y: 0.82 + up, z: LANE };
        camera.position.set(t.x + 7 * Math.sin(orbit.angle), 1.42 + up, t.z + 7 * Math.cos(orbit.angle));
        camera.lookAt(t.x, t.y, t.z);
      }
      renderer.render(scene, camera);
    },
    /** The product board under a point, given as 0..1 across the canvas. */
    boardAt(x: number, y: number): string | null {
      ray.setFromCamera(at.set(x * 2 - 1, 1 - y * 2), camera);
      return (ray.intersectObjects(boards, false)[0]?.object.userData.id as string) ?? null;
    },
    dispose() {
      scene.traverse((n) => { if (n instanceof Mesh || n instanceof Points) { n.geometry.dispose(); ([] as { dispose(): void }[]).concat(n.material).forEach((x) => x.dispose()); } });
      renderer.dispose();
    },
  };
}

