// Takes the still pictures of the open-source city (public/city/*.webp), shown
// until the 3D one is ready and wherever WebGL is off. Run it after refreshing
// src/data/contributions.ts, with the site running:
//   npm run dev            then    npm run city:poster -- http://localhost:3000
// Needs `playwright` and `sharp`.
import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const sharp = require("sharp");
const base = process.argv[2] ?? "http://localhost:3000";

await mkdir("public/city", { recursive: true });
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
await Promise.all([["wide", 1920, 1000, 1], ["tall", 430, 900, 2]].map(async ([name, width, height, scale]) => {
  // Reduced motion turns every light on at once.
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, reducedMotion: "reduce" });
  await page.goto(`${base}/open-source`, { waitUntil: "load" });
  await page.locator(".city").scrollIntoViewIfNeeded();
  await page.waitForSelector(".city[data-live]", { timeout: 60000 });
  await page.addStyleTag({ content: ".city-words,.city-bar,header,nextjs-portal{visibility:hidden!important}" });
  await page.waitForTimeout(2500);
  const png = await page.locator(".city").screenshot();
  const { size } = await sharp(png).webp({ quality: 72 }).toFile(`public/city/${name}.webp`);
  console.log(`wrote public/city/${name}.webp (${Math.round(size / 1024)} KB)`);
}));
await browser.close();
