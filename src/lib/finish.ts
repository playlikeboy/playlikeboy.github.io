import {
  AdditiveBlending, type Camera, DynamicDrawUsage, HalfFloatType, InstancedMesh, Color, Matrix4, MeshBasicMaterial, NoColorSpace, PlaneGeometry, RepeatWrapping, type Scene, type Texture,
  Vector2, type WebGLRenderer, WebGLRenderTarget,
} from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { paint } from "@/lib/scene-kit";

// What makes a night scene look like a photograph: light that spills (bloom),
// a wet road that mirrors it, and the streaks other traffic leaves behind.

/**
 * Draws the scene with bloom, and steps down on its own when the device can't
 * keep up: first a lower resolution, then no bloom.
 */
export function makeFinish(renderer: WebGLRenderer, scene: Scene, camera: Camera, strength = 0.5, threshold = 0.95) {
  const target = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, target);
  const bloom = new UnrealBloomPass(new Vector2(1, 1), strength, 0.55, threshold);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  let level = 0, w = 1, h = 1, last = 0, frames = 0, spent = 0;
  // Scripts that take pictures run on slow software rendering and want full quality.
  const fixed = navigator.webdriver;
  const ratio = () => Math.min(window.devicePixelRatio || 1, [1.6, 1.15, 1][level]);
  const fit = () => {
    renderer.setPixelRatio(ratio());
    renderer.setSize(w, h, false);
    composer.setPixelRatio(ratio());
    composer.setSize(w, h);
  };
  return {
    resize(width: number, height: number) { w = Math.max(1, width); h = Math.max(1, height); fit(); },
    draw() {
      const now = performance.now(), gap = now - last;
      last = now;
      if (!fixed && level < 2 && gap < 120) {
        spent += gap;
        if (++frames === 45) {
          if (spent / frames > 24) { level++; fit(); }
          frames = spent = 0;
        }
      }
      if (level === 2) renderer.render(scene, camera);
      else composer.render();
    },
    dispose() { composer.dispose(); bloom.dispose(); target.dispose(); },
  };
}

/** A thin film of water: a blurred mirror of the scene, added over the tarmac. */
export function wetRoad(w: number, h: number, grain: Texture, strength = 0.9) {
  const mirror = new Reflector(new PlaneGeometry(w, h), {
    textureWidth: 720, textureHeight: 480, clipBias: 0.002, multisample: 0,
    shader: {
      name: "WetRoad",
      uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, grain: { value: null }, shift: { value: 0 }, power: { value: strength } },
      vertexShader: `
        uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vAt;
        void main(){ vUv = textureMatrix * vec4(position, 1.0); vec4 p = modelMatrix * vec4(position, 1.0); vAt = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }`,
      fragmentShader: `
        uniform sampler2D tDiffuse; uniform sampler2D grain; uniform float shift; uniform float power; varying vec4 vUv; varying vec3 vAt;
        void main(){
          vec2 at = vec2(vAt.x + shift, vAt.z);
          float g = texture2D(grain, at * 0.31).r;
          float pool = texture2D(grain, at * 0.021).g;
          float wet = smoothstep(0.18, 0.5, pool) * 0.75 + 0.25;
          vec2 uv = vUv.xy / vUv.w;
          float far = clamp(length(vAt - cameraPosition) / 26.0, 0.0, 1.0);
          float spread = mix(0.05, 0.012, far) * (1.35 - wet * 0.7);
          vec3 sum = vec3(0.0); float total = 0.0;
          for (int i = -6; i <= 6; i++) {
            float k = float(i) / 6.0, weight = exp(-k * k * 2.2);
            vec2 o = vec2((g - 0.27) * 0.05 * (1.0 + abs(k)), k * spread * 1.9 + (g - 0.27) * 0.02);
            sum += min(texture2D(tDiffuse, uv + o).rgb, vec3(3.0)) * weight; total += weight;
          }
          vec3 toEye = normalize(cameraPosition - vAt);
          float glance = 0.16 + 0.84 * pow(1.0 - max(toEye.y, 0.0), 4.0);
          gl_FragColor = vec4(sum / total * glance * wet * power, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    },
  });
  const mat = mirror.material as import("three").ShaderMaterial;
  mat.uniforms.grain.value = grain;
  mat.transparent = true;
  mat.blending = AdditiveBlending;
  mat.depthWrite = false;
  mirror.rotation.x = -Math.PI / 2;
  mirror.position.y = 0.016;
  return { mirror, move(dist: number) { mat.uniforms.shift.value = dist % 4096; } };
}

/** Soft cloudy noise that tiles, for grit and puddles. Read as numbers, not as a colour. */
export const cloudy = (random: () => number) => {
  const map = paint(256, 256, (c) => {
  c.fillStyle = "#454545"; c.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 260; i++) {
    const r = 6 + random() * 38, x = random() * 256, y = random() * 256, v = random() < 0.5 ? 0 : 150;
    for (const dx of [-256, 0, 256]) for (const dy of [-256, 0, 256]) {
      const g = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
      g.addColorStop(0, `rgba(${v},${v},${v},.22)`); g.addColorStop(1, `rgba(${v},${v},${v},0)`);
      c.fillStyle = g; c.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
    }
  }
  });
  map.colorSpace = NoColorSpace;
  map.wrapS = map.wrapT = RepeatWrapping;
  return map;
};

export interface Lane { z: number; color: string; speed: number; count: number }

/** The streaks of light that passing traffic leaves in a long exposure. */
export function lightTrails(lanes: Lane[], random: () => number, span = 190) {
  const fade = paint(256, 4, (c) => {
    const g = c.createLinearGradient(0, 0, 256, 0);
    g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(0.5, "rgba(120,120,120,1)"); g.addColorStop(0.97, "#fff"); g.addColorStop(1, "#000");
    c.fillStyle = "#000"; c.fillRect(0, 0, 256, 4); c.fillStyle = g; c.fillRect(0, 0, 256, 4);
  });
  const trails = lanes.flatMap((lane) => Array.from({ length: lane.count }, () => {
    const x = random() * span, length = 10 + random() * 34, y = 0.35 + random() * 0.85, speed = lane.speed * (0.75 + random() * 0.6), thick = 0.05 + random() * random() * 0.16;
    // Lamps come in pairs.
    return [-0.55, 0.55].map((side) => ({ x, length, y, z: lane.z + side * (0.8 + random() * 0.25), speed, thick, color: lane.color, flip: lane.speed < 0 }));
  }).flat());
  const mesh = new InstancedMesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: fade, blending: AdditiveBlending, transparent: true, depthWrite: false, fog: false, side: 2 }), trails.length);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage);
  mesh.frustumCulled = false;
  const tone = new Color(), m = new Matrix4();
  trails.forEach((t, i) => mesh.setColorAt(i, tone.set(t.color).multiplyScalar(1.1 + (i % 5) * 0.35)));
  return {
    mesh,
    /** `time` in seconds; the camera travels with the bike, so speeds are relative to it. */
    at(time: number) {
      trails.forEach((t, i) => {
        const x = ((((t.x + time * t.speed) % span) + span) % span) - span * 0.55;
        mesh.setMatrixAt(i, m.makeScale(t.flip ? -t.length : t.length, t.thick, 1).setPosition(x, t.y, t.z));
      });
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
