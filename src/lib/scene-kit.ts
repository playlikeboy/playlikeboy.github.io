import {
  AdditiveBlending, BackSide, BufferGeometry, CanvasTexture, Color, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, type MeshStandardMaterial,
  type Object3D, PlaneGeometry, PMREMGenerator, Points, PointsMaterial, type Scene, ShaderMaterial, SphereGeometry, Sprite, SpriteMaterial,
  SRGBColorSpace, type Texture, type WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

// Pieces shared by the 3D scenes: the road (road3d.ts) and the city (city3d.ts).

export const HORIZON = "#29425a";
export const WHEEL = 0.31; // wheel radius in metres

/** Numbers that look random but are the same on every visit. */
export const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
/** A texture drawn with the 2D canvas. */
export function paint(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const el = Object.assign(document.createElement("canvas"), { width: w, height: h });
  draw(el.getContext("2d")!);
  const texture = new CanvasTexture(el);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

/** A round, soft-edged light. */
export const softSpot = () => paint(128, 128, (c) => {
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.16, "rgba(255,255,255,.5)");
  g.addColorStop(0.4, "rgba(255,255,255,.14)");
  g.addColorStop(0.7, "rgba(255,255,255,.03)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
});

export const models = () => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);

/** Soft studio reflections, so paint and glass have something to mirror. */
export function addReflections(scene: Scene, renderer: WebGLRenderer, strength: number) {
  const env = new PMREMGenerator(renderer);
  scene.environment = env.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = strength;
  env.dispose();
}

export function addSky(scene: Scene, random: () => number) {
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

}

/** Puts the rider and motorcycle together from bike.glb, with shadow and lights. */
export function makeBike(art: Object3D, spot: Texture) {
  const bike = new Group(), tilt = new Group();
  art.position.x = -0.69;
  tilt.add(art);
  bike.add(tilt);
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
  return { bike, tilt, art, wheels };
}

/** Frees everything a scene holds on the graphics card. */
export function disposeScene(scene: Scene, renderer: WebGLRenderer) {
  scene.traverse((n) => {
    if (!(n instanceof Mesh || n instanceof Points)) return;
    n.geometry.dispose();
    ([] as MeshBasicMaterial[]).concat(n.material).forEach((x) => { x.map?.dispose(); x.dispose(); });
  });
  renderer.dispose();
}
