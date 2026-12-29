// Prints the built /resume pages (general + one per role) to PDFs in public/.
// Usage: bun run build && bun run resume:pdf   (needs `playwright` available)
//
// Portals and recruiters often want a phone number and a CGPA, which don't belong
// on a public website. Set either one and the copies go to private-resumes/
// (ignored by git) instead:
//   RESUME_PHONE="+91 ..." RESUME_CGPA="x.xx/10" bun run resume:pdf
import { createServer } from "node:http";
import { mkdir, readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const root = join(process.cwd(), "out");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png" };

const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  for (const candidate of [path, path + ".html", join(path, "index.html")]) {
    try {
      const body = await readFile(join(root, candidate));
      res.writeHead(200, { "content-type": types[extname(candidate)] ?? "application/octet-stream" });
      return res.end(body);
    } catch {}
  }
  res.writeHead(404).end();
});
await new Promise((resolve) => server.listen(0, resolve));
const { port } = server.address();

const { RESUME_PHONE: phone, RESUME_CGPA: cgpa } = process.env;
const dir = phone || cgpa ? "private-resumes" : "public";
await mkdir(dir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
await page.emulateMedia({ media: "print", colorScheme: "light" });
// The general resume and one tailored version per role.
const targets = [
  ["/resume", "resume.pdf"],
  ["/resume/sde", "resume-sde.pdf"],
  ["/resume/fde", "resume-fde.pdf"],
  ["/resume/devops", "resume-devops.pdf"],
  ["/resume/ai", "resume-ai.pdf"],
  ["/resume/fullstack", "resume-fullstack.pdf"],
  ["/resume/founding", "resume-founding.pdf"],
];
for (const [route, file] of targets) {
  const path = `${dir}/${file}`;
  await page.goto(`http://localhost:${port}${route}`, { waitUntil: "networkidle" });
  await page.evaluate(
    (fill) => {
      for (const [key, text] of Object.entries(fill)) {
        const slot = document.querySelector(`[data-private="${key}"]`);
        if (text && slot) slot.replaceWith(text);
      }
      return document.fonts.ready;
    },
    { phone: phone && `${phone} · `, cgpa: cgpa && `CGPA ${cgpa} · ` },
  );
  const pdf = await page.pdf({
    path,
    format: "A4",
    margin: { top: "12mm", bottom: "12mm", left: "13mm", right: "13mm" },
  });
  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length;
  if (pages !== 1) process.exitCode = 1;
  console.log(`${pages === 1 ? "wrote" : "NOT ONE PAGE:"} ${path}${pages === 1 ? "" : ` (${pages})`}`);
}
await browser.close();
server.close();
