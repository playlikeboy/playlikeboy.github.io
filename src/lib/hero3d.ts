import {
  AdditiveBlending, BoxGeometry, type BufferGeometry, CylinderGeometry, DirectionalLight, DoubleSide, Fog, Group, HemisphereLight, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, NeutralToneMapping, PerspectiveCamera, PlaneGeometry, PointLight, RepeatWrapping, Scene, ShaderMaterial, Sprite, SpriteMaterial,
  Vector2, Vector3, WebGLRenderer,
} from "three";
import { cloudy, lightTrails, makeFinish, wetRoad } from "@/lib/finish";
import { addReflections, addSky, disposeScene, HORIZON, makeBike, models, paint, seeded, softSpot, WHEEL } from "@/lib/scene-kit";

// The opening shot: a wet road at night, the name standing beside it in letters
// taller than a truck, and the bike in front. The page's own layout decides
// where everything goes: the letters stand exactly where the <h1> is, and the
// bike where `.hero-bike` is. x runs forward, y up, z to the rider's right.

/** One line of the name as laid out by the browser, in pixels from the top left of the hero. */
export interface Word { text: string; x: number; base: number; w: number; h: number }
/** Where the bike stands: the middle of its wheels, the ground, and pixels per metre. */
export interface Stand { x: number; ground: number; metre: number }
export interface HeroState { dist: number; time: number; swing: number; rise: number; lean: number; drift: number; wheelie: number; light: { x: number; y: number } /* 0..1 across the hero */ }

export type HeroScene = Awaited<ReturnType<typeof createHero>>;

const EYE = 1.2, AWAY = 7, REST = 0.56, LAMP_GAP = 26, SPAN = 208;
const wrap = (x: number, from: number) => ((((x - from) % SPAN) + SPAN) % SPAN) + from;

export async function createHero(el: HTMLCanvasElement, font: string) {
  const renderer = new WebGLRenderer({ canvas: el, powerPreference: "high-performance" });
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new Scene();
  scene.fog = new Fog("#0f2133", 24, 170);
  const camera = new PerspectiveCamera(40, 1, 0.1, 420);
  const [file] = await Promise.all([models().loadAsync("/models/bike.glb"), document.fonts.load(`100px ${font}`)]);
  addReflections(scene, renderer, 0.36);
  const spot = softSpot(), random = seeded(91);

  // ---- light and sky ----
  scene.add(new HemisphereLight("#8fb4e6", "#0c1116", 0.4));
  const key = new DirectionalLight("#ffe2b8", 2.4); key.position.set(6, 5, 6);
  const rim = new DirectionalLight("#5f9dff", 2.6); rim.position.set(-7, 4, -7);
  scene.add(key, rim);
  addSky(scene, random);

  // ---- a wide, wet road ----
  const grain = cloudy(random);
  const grit = paint(512, 512, (c) => {
    c.fillStyle = "#22272d"; c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 12000; i++) {
      const v = 22 + random() * 46;
      c.fillStyle = `rgba(${v},${v + 4},${v + 9},.55)`;
      c.fillRect(random() * 512, random() * 512, 1 + random() * 2.2, 1 + random() * 1.4);
    }
  });
  grit.wrapS = grit.wrapT = RepeatWrapping;
  grit.repeat.set(420 / 6, 120 / 6);
  grit.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const tarmac = new Mesh(new PlaneGeometry(420, 120), new MeshStandardMaterial({ map: grit, color: "#4d535b", roughness: 0.95, metalness: 0, envMapIntensity: 0.12 }));
  tarmac.rotation.x = -Math.PI / 2;
  scene.add(tarmac);
  const water = wetRoad(420, 120, grain, 1);
  scene.add(water.mirror);

  const paintWhite = new MeshStandardMaterial({ color: "#e8edf2", roughness: 0.6, emissive: "#e8edf2", emissiveIntensity: 0.12 });
  const paintYellow = new MeshStandardMaterial({ color: "#ffc814", roughness: 0.6, emissive: "#ffb400", emissiveIntensity: 0.4 });
  const flat = (w: number, d: number, mat: MeshStandardMaterial, z: number) => {
    const line = new Mesh(new PlaneGeometry(w, d), mat); line.rotation.x = -Math.PI / 2; line.position.set(0, 0.008, z); scene.add(line);
  };
  flat(420, 0.16, paintYellow, 2.3);
  flat(420, 0.16, paintYellow, 2.6);
  flat(420, 0.16, paintWhite, -10.6);
  const STRIDE = 9, LINES = [-1.9, -5, -8];
  const dashes = new InstancedMesh(new PlaneGeometry(3.2, 0.15).rotateX(-Math.PI / 2), paintWhite, 46 * LINES.length);
  const m = new Matrix4();
  LINES.forEach((z, j) => { for (let i = 0; i < 46; i++) dashes.setMatrixAt(j * 46 + i, m.makeTranslation((i - 24) * STRIDE + j * 3, 0.008, z)); });
  dashes.frustumCulled = false;
  scene.add(dashes);

  // ---- traffic, as long-exposure streaks ----
  const trails = lightTrails([
    { z: -3.4, color: "#ff2f1c", speed: 13, count: 10 },
    { z: -6.5, color: "#ffb14a", speed: -30, count: 11 },
    { z: -9.4, color: "#b98f52", speed: -44, count: 7 },
  ], random);
  scene.add(trails.mesh);

  // ---- lamps ----
  const steel = new MeshStandardMaterial({ color: "#2f3a45", roughness: 0.5, metalness: 0.6 });
  const bulb = new MeshBasicMaterial({ color: "#ffdf9a", fog: false }); bulb.color.multiplyScalar(2.2);
  const halo = new SpriteMaterial({ map: spot, color: "#ffcf82", blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.55, fog: false });
  const pool = new MeshBasicMaterial({ map: spot, color: "#ffc068", blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.2 });
  const passing: { object: Group; x: number }[] = [];
  const pole = new CylinderGeometry(0.05, 0.09, 8.6, 10), arm = new CylinderGeometry(0.045, 0.045, 2.6, 8), head = new BoxGeometry(0.9, 0.1, 0.3), ground = new PlaneGeometry(17, 10);
  for (let i = 0; i < SPAN / LAMP_GAP; i++) {
    const lamp = new Group();
    const add = (g: BufferGeometry, mat: MeshStandardMaterial | MeshBasicMaterial, x: number, y: number, z: number, turn = 0) => { const o = new Mesh(g, mat); o.position.set(x, y, z); o.rotation.x = turn; lamp.add(o); return o; };
    add(pole, steel, 0, 4.3, 0); add(arm, steel, 0, 8.55, 1.3, Math.PI / 2); add(head, bulb, 0, 8.5, 2.6);
    add(ground, pool, 0, 0.03, 4, -Math.PI / 2);
    const s = new Sprite(halo); s.position.set(0, 8.5, 2.6); s.scale.setScalar(3.4); lamp.add(s);
    lamp.position.z = -11.8;
    scene.add(lamp); passing.push({ object: lamp, x: i * LAMP_GAP + 18 });
  }
  const lampLight = new PointLight("#ffc77d", 120, 26, 1.6); lampLight.position.set(0, 7.6, -6.5); scene.add(lampLight);

  // ---- town ----
  const windows = paint(256, 512, (c) => {
    c.fillStyle = "#0a131d"; c.fillRect(0, 0, 256, 512);
    for (let y = 0; y < 24; y++) for (let x = 0; x < 12; x++) if (random() < 0.34) {
      c.fillStyle = random() < 0.78 ? "#ffc864" : "#a9d2ff"; c.globalAlpha = 0.35 + random() * 0.65;
      c.fillRect(8 + x * 20.4, 8 + y * 21, 11, 11);
    }
  });
  const face = new MeshBasicMaterial({ map: windows, color: "#8f9aa6" }), roof = new MeshBasicMaterial({ color: "#0a131d" });
  const TOWN = 70, town = new InstancedMesh(new BoxGeometry(1, 1, 1), [face, face, roof, face, face, face], TOWN);
  const townAt = Array.from({ length: TOWN }, () => ({ x: random() * SPAN, z: -(84 + random() * 60), w: 8 + random() * 11, h: 7 + random() * random() * 30 }));
  town.frustumCulled = false;
  scene.add(town);

  // ---- the bike ----
  const { bike, tilt, art, wheels } = makeBike(file.scene, spot);
  scene.add(bike);

  // ---- the name ----
  const name = new Group();
  scene.add(name);
  // Where the headlight falls on the letters, in metres on their own plane.
  const aim = new Vector2(-99, 0), reach = { value: 0.05 };
  const letters = (word: Word, w: number, h: number, x: number, y: number) => {
    const size = 420, cap = 1.085, measure = document.createElement("canvas").getContext("2d")!;
    measure.font = `${size}px ${font}`;
    const wide = Math.ceil(measure.measureText(word.text).width), tall = Math.round(size * cap);
    const map = paint(wide, tall, (c) => { c.clearRect(0, 0, wide, tall); c.font = `${size}px ${font}`; c.textBaseline = "alphabetic"; c.fillStyle = "#fff"; c.fillText(word.text, 0, tall); });
    map.anisotropy = 8;
    const group = new Group(), plane = new PlaneGeometry(w, h);
    // Depth: the same letters again, a little further back each time.
    const side = new MeshStandardMaterial({ alphaMap: map, map, alphaTest: 0.5, color: "#5b4300", roughness: 0.6, metalness: 0.4, side: DoubleSide });
    for (let i = 1; i <= 12; i++) { const back = new Mesh(plane, side); back.position.z = -i * w * 0.0035; group.add(back); }
    const front = new Mesh(plane, new ShaderMaterial({
      transparent: true, uniforms: { map: { value: map }, aim: { value: aim }, reach, at: { value: new Vector2(x, y) } },
      vertexShader: "varying vec2 vUv; varying vec2 vAt; uniform vec2 at; void main(){ vUv = uv; vAt = position.xy + at; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      // Reflective sheeting: small hexagonal cells that send light back where it came from.
      fragmentShader: `
        uniform sampler2D map; uniform vec2 aim; uniform float reach; varying vec2 vUv; varying vec2 vAt;
        void main(){
          float a = texture2D(map, vUv).a; if (a < 0.02) discard;
          vec2 d = (vAt - aim) * vec2(1.0, 0.6);
          float hot = exp(-dot(d, d) * reach);
          vec3 base = mix(vec3(0.72, 0.38, 0.0), vec3(1.0, 0.62, 0.01), vUv.y);
          vec3 c = base * (0.8 + 0.5 * hot) + vec3(1.0, 0.78, 0.3) * hot * hot * 0.55;
          gl_FragColor = vec4(c, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }));
    group.add(front);
    return group;
  };

  const finish = makeFinish(renderer, scene, camera, 0.32);
  const eye = new Vector3();
  let stand: Stand = { x: 0, ground: 0, metre: 100 };
  const view = { k: 1, w: 1, h: 1, horizon: 0 };

  return {
    resize(w: number, h: number, words: Word[], where: Stand) {
      stand = where;
      const f = where.metre * AWAY, horizon = where.ground - EYE * where.metre;
      camera.fov = (Math.atan(h / 2 / f) * 360) / Math.PI;
      camera.aspect = w / h;
      camera.setViewOffset(w, h, w / 2 - where.x, h / 2 + EYE * where.metre - where.ground, w, h);
      camera.updateProjectionMatrix();
      // The lowest line stands on the ground, which fixes how far away it is.
      const low = Math.max(...words.map((x) => x.base));
      const far = Math.min(46, Math.max(15, (EYE * f) / Math.max(1, low - horizon)));
      name.clear();
      for (const word of words) {
        const k = far / f, x = (word.x + word.w / 2 - where.x) * k, y = EYE - (word.base - horizon) * k + (word.h * k) / 2;
        const g = letters(word, word.w * k, word.h * k, x, y);
        g.position.set(x, y, 0);
        name.add(g);
      }
      name.position.set((AWAY - far) * Math.sin(REST), 0, (AWAY - far) * Math.cos(REST));
      name.rotation.y = REST;
      view.k = far / f; view.w = w; view.h = h; view.horizon = horizon;
      reach.value = 7 / (w * view.k * 0.3) ** 2;
      finish.resize(w, h);
    },
    draw(s: HeroState) {
      for (const p of passing) p.object.position.x = wrap(p.x - s.dist, -SPAN * 0.6);
      lampLight.position.x = ((((18 - s.dist) % LAMP_GAP) + LAMP_GAP) % LAMP_GAP) - LAMP_GAP / 2;
      dashes.position.x = -(s.dist % STRIDE);
      grit.offset.x = (s.dist / 6) % 1;
      water.move(s.dist);
      trails.at(s.time);
      for (let i = 0; i < TOWN; i++) { const b = townAt[i]; town.setMatrixAt(i, m.makeScale(b.w, b.h, b.w).setPosition(wrap(b.x - s.dist * 0.16, -SPAN * 0.62), b.h / 2, b.z)); }
      town.instanceMatrix.needsUpdate = true;

      bike.position.set(0, Math.sin(s.dist * 0.85) * 0.006, s.drift);
      bike.rotation.y = -s.lean * 0.3;
      tilt.rotation.x = s.lean;
      art.rotation.z = s.wheelie;
      art.position.set(-0.69 + WHEEL * Math.sin(s.wheelie), WHEEL * (1 - Math.cos(s.wheelie)), 0);
      for (const w of wheels) w.rotation.z = -s.dist / WHEEL;

      const a = REST + s.swing;
      eye.set(AWAY * Math.sin(a), EYE + s.rise, AWAY * Math.cos(a));
      camera.position.copy(eye);
      camera.lookAt(0, EYE + s.rise * 0.4, 0);
      aim.set((s.light.x * view.w - stand.x) * view.k, EYE - (s.light.y * view.h - view.horizon) * view.k);
      finish.draw();
    },
    dispose() { finish.dispose(); disposeScene(scene, renderer); },
  };
}
