// Takes the still pictures behind the name on the home page
// (public/models/hero-*.webp), shown until the 3D scene is ready and wherever
// WebGL is off. The letters are left out: the page's own heading is in their place.
//   npm run dev            then    npm run hero:poster -- http://localhost:3000
// Needs `playwright` and `sharp`.
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const sharp = require("sharp");
const base = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

await Promise.all([["wide", 1920, 1000, 1], ["tall", 430, 932, 2]].map(async ([name, width, height, scale]) => {
  // Reduced motion draws one still frame.
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: "reduce" });
  // Hold the scene back until the heading has been emptied.
  await page.addInitScript(() => { window.requestIdleCallback = (f) => { window.__start = f; return 1; }; });
  await page.goto(base, { waitUntil: "load" });
  await page.waitForFunction(() => window.__start);
  await page.evaluate(() => {
    for (const span of document.querySelectorAll(".hero-name span")) span.firstChild.data = "";
    const css = document.createElement("style");
    css.textContent = ".hero-copy, .hero-pause, .hero-back::after, .hero-back img, .site-bar, nextjs-portal { display: none !important; } .hero-back canvas { transition: none !important; }";
    document.head.append(css);
    window.__start();
  });
  await page.waitForSelector(".hero[data-live]", { timeout: 60000 });
  await page.waitForTimeout(1500);
  const png = await page.locator(".hero").screenshot({ timeout: 60000 });
  const { size } = await sharp(png).webp({ quality: 74 }).toFile(`public/models/hero-${name}.webp`);
  console.log(`wrote public/models/hero-${name}.webp (${Math.round(size / 1024)} KB)`);
}));
await browser.close();
