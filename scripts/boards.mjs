// Draws the product boards used on the 3D road: public/models/boards.webp.
// Usage: next build, then node scripts/boards.mjs   (needs `playwright`; set CHROMIUM to use a browser of your own)
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = join(process.cwd(), "out");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const server = createServer(async (req, res) => {
  const path = new URL(req.url, "http://x").pathname;
  try {
    const body = await readFile(join(root, path === "/" ? "index.html" : path));
    res.writeHead(200, { "content-type": types[extname(path) || ".html"] ?? "application/octet-stream" }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise((resolve) => server.listen(0, resolve));

// Same order as src/data/roadside.ts, two columns by four rows.
const source = await readFile("src/data/roadside.ts", "utf8");
const boards = [...source.matchAll(/id: "([^"]+)", name: "([^"]+)", bg: "([^"]+)", ink: "([^"]+)"/g)].map(([, id, name, bg, ink]) => ({ id, name, bg, ink }));

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM, args: ["--no-sandbox"] } : {});
const page = await browser.newPage({ viewport: { width: 2048, height: 1200 }, reducedMotion: "reduce" });
// Only the markup and fonts are needed; React would redraw the page over the boards.
await page.route("**/*.js", (route) => route.abort());
await page.goto(`http://localhost:${server.address().port}/`);
await page.evaluate(async (boards) => {
  const logos = Object.fromEntries(boards.map((b) => [b.id, document.querySelector(`label[for="pick-${b.id}"] svg`).outerHTML]));
  const font = getComputedStyle(document.body).fontFamily;
  document.body.innerHTML = `<div style="position:fixed;inset:0;z-index:999;display:grid;grid-template-columns:1024px 1024px;grid-auto-rows:300px;background:#fff;font-family:${font.replaceAll('"', "'")}">${boards
    .map((b) => `<div style="box-sizing:border-box;border:14px solid #f4f6f8;background:${b.bg};color:${b.ink};display:flex;align-items:center;justify-content:center;gap:36px;padding:0 24px"><span style="width:176px;flex:none">${logos[b.id]}</span><span style="font-size:${b.name.length > 9 ? 112 : 132}px;font-weight:800;letter-spacing:-0.03em;line-height:1;padding-top:.12em;white-space:nowrap">${b.name}</span></div>`)
    .join("")}</div>`;
  await document.fonts.ready;
}, boards);
const png = await page.screenshot();
const webp = await page.evaluate(async (data) => {
  const img = new Image();
  img.src = `data:image/png;base64,${data}`;
  await img.decode();
  const canvas = Object.assign(document.createElement("canvas"), { width: 2048, height: 1200 });
  canvas.getContext("2d").drawImage(img, 0, 0);
  return canvas.toDataURL("image/webp", 0.86).split(",")[1];
}, png.toString("base64"));
await writeFile("public/models/boards.webp", Buffer.from(webp, "base64"));
console.log(`public/models/boards.webp ${(webp.length * 0.75 / 1024).toFixed(0)} KB`);
await browser.close();
server.close();
