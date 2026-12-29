// Photographs the first frame of the 3D road, shown until the live scene loads
// and to anyone without WebGL or with reduced motion: public/models/road-*.webp.
// Usage: node scripts/road-poster.mjs <url of a running site>   (needs `playwright`)
import { writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const url = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

const shoot = async (name, width, height, scale) => {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale });
  // Freeze the road on its first frame.
  await page.addInitScript(() => { window.requestAnimationFrame = () => 0; });
  await page.goto(url);
  await page.waitForSelector(".hero-road[data-live]", { timeout: 60000 });
  const clip = await page.evaluate(() => {
    const hero = document.querySelector(".hero").getBoundingClientRect();
    const signs = Math.max(...[...document.querySelectorAll(".gantry")].map((g) => g.getBoundingClientRect().bottom));
    const css = document.createElement("style");
    css.textContent = ".hero-in > *, .hero-in::before, .hero-pause, .hero-ride, nextjs-portal { visibility: hidden !important; } .hero-road canvas { transition: none !important; }";
    document.head.append(css);
    return { x: 0, y: signs - 48, width: hero.width, height: hero.bottom - signs + 48 };
  });
  const shot = (await page.screenshot({ clip, timeout: 60000 })).toString("base64");
  const webp = await page.evaluate(async (data) => {
    const img = new Image();
    img.src = `data:image/png;base64,${data}`;
    await img.decode();
    const canvas = Object.assign(document.createElement("canvas"), { width: img.width, height: img.height });
    const c = canvas.getContext("2d");
    c.drawImage(img, 0, 0);
    c.globalCompositeOperation = "destination-in"; // melt the top edge into the hero's sky
    const fade = c.createLinearGradient(0, 0, 0, img.height * 0.22);
    fade.addColorStop(0, "transparent");
    fade.addColorStop(1, "#000");
    c.fillStyle = fade;
    c.fillRect(0, 0, img.width, img.height);
    return canvas.toDataURL("image/webp", 0.8).split(",")[1];
  }, shot);
  const file = Buffer.from(webp, "base64");
  await writeFile(`public/models/road-${name}.webp`, file);
  console.log(`road-${name}.webp ${(file.length / 1024).toFixed(0)} KB, ${clip.width}x${clip.height}`);
};
await Promise.all([shoot("wide", 1920, 900, 1), shoot("tall", 430, 1300, 2)]);
await browser.close();
