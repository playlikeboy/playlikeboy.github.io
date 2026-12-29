// Builds public/models/*.glb from models/*.sculta.
// Usage: node scripts/models.mjs   (fetches sculta-3d and @gltf-transform/cli with npx)
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "models-"));
const npx = (...args) => execFileSync("npx", ["-y", ...args], { stdio: ["ignore", "ignore", "inherit"] });

/** Sculta writes measurements for every part into the file. The browser doesn't need them. */
function dropExtras(glb) {
  const length = glb.readUInt32LE(12);
  const json = JSON.parse(glb.subarray(20, 20 + length).toString(), (key, value) => (key === "extras" ? undefined : value));
  let text = JSON.stringify(json);
  text += " ".repeat((4 - (Buffer.byteLength(text) % 4)) % 4);
  const body = Buffer.from(text);
  const head = Buffer.from(glb.subarray(0, 20));
  const rest = glb.subarray(20 + length);
  head.writeUInt32LE(20 + body.length + rest.length, 8);
  head.writeUInt32LE(body.length, 12);
  return Buffer.concat([head, body, rest]);
}

for (const name of ["bike", "props"]) {
  const raw = join(dir, `${name}.glb`), small = join(dir, `${name}.min.glb`);
  npx("sculta-3d", "eval", "--scene", "--no-strict", "--out", raw, `models/${name}.sculta`);
  npx("@gltf-transform/cli@4", "optimize", raw, small, "--compress", "meshopt", "--flatten", "false", "--join", "false", "--instance", "false", "--palette", "false", "--simplify", "false", "--texture-compress", "false");
  const out = dropExtras(readFileSync(small));
  writeFileSync(`public/models/${name}.glb`, out);
  console.log(`public/models/${name}.glb ${(out.length / 1024).toFixed(0)} KB`);
}
