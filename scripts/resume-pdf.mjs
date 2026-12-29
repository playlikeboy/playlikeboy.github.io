// Builds the résumé PDFs with LaTeX: one general version and one per role.
//   src/data/resume-variants.ts -> resume/*.tex -> public/resume*.pdf
// Usage: npm run resume:pdf   (needs `lualatex`; TinyTeX is enough, see README)
//
// Portals and recruiters often want a phone number and a CGPA, which don't belong
// on a public website. Set either one and everything goes to private-resumes/
// (ignored by git) instead:
//   RESUME_PHONE="+91 ..." RESUME_CGPA="x.xx/10" npm run resume:pdf
import { execFile } from "node:child_process";
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { EDUCATION, PERSON, RESUMES } from "../src/data/resume-variants.ts";

const run = promisify(execFile);
const { RESUME_PHONE: phone, RESUME_CGPA: cgpa } = process.env;
const isPrivate = Boolean(phone || cgpa);
const texDir = isPrivate ? "private-resumes" : "resume";
const pdfDir = isPrivate ? "private-resumes" : "public";
const tinytex = join(homedir(), ".TinyTeX/bin/x86_64-linux/lualatex");
const lualatex = process.env.LUALATEX ?? (existsSync(tinytex) ? tinytex : "lualatex");

const escape = (s) => s.replace(/[\\{}$&#%_^~]/g, (c) => ({ "\\": "\\textbackslash{}", "^": "\\textasciicircum{}", "~": "\\textasciitilde{}" })[c] ?? `\\${c}`);
const url = (s) => s.replace(/[%#&]/g, "\\$&");
const LINK = /\[([^\]]+)\]\(([^)]+)\)/;
/** **bold** and [label](link) to LaTeX. A label never breaks across lines. */
const links = (s) => {
  const found = s.match(LINK);
  if (!found) return escape(s);
  const [whole, label, href] = found;
  return `${escape(s.slice(0, found.index))}\\link{${url(href)}}{${escape(label).replaceAll(" ", "~")}}${links(s.slice(found.index + whole.length))}`;
};
const tex = (s) => s.split(/\*\*(.+?)\*\*/).map((part, i) => (i % 2 ? `\\textbf{${links(part)}}` : links(part))).join("");
const plain = (s) => s.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

const points = (list) => ["\\begin{points}", ...list.map((p) => `  \\item ${tex(p)}`), "\\end{points}"].join("\n");

function document(spec) {
  const contact = [phone && escape(phone), `\\link{mailto:${PERSON.email}}{${PERSON.email}}`, ...PERSON.links.map((l) => `\\link{https://${l}}{${l}}`)].filter(Boolean);
  return String.raw`% Written by scripts/resume-pdf.mjs from src/data/resume-variants.ts. Edit that file, not this one.
% To use it by itself (Overleaf, for example), take this file and resume.cls and build with LuaLaTeX.
\DocumentMetadata{lang=en-GB, pdfversion=1.7, pdfstandard=ua-1, tagging=on}
\documentclass{resume}
\hypersetup{
  pdftitle={${escape(PERSON.name)}, ${escape(spec.role)}: résumé},
  pdfauthor={${escape(PERSON.name)}},
  pdfsubject={${escape(spec.role)}, ${escape(spec.open)}},
  pdfkeywords={${escape(spec.skills.map(([, v]) => plain(v)).join(", "))}},
}
\begin{document}

\heading{${escape(PERSON.name)}}{${escape(spec.role)}, ${escape(spec.open)}}{${escape(PERSON.place)}}{%
  ${contact.join("\\sep\n  ")}}

\section{Education}
\job{${escape(EDUCATION.school)}}{${escape(EDUCATION.place)}}{${escape(EDUCATION.when)}}{${escape(EDUCATION.degree)}}{}{${cgpa ? `CGPA: ${escape(cgpa)}` : ""}}

\section{Experience}
${spec.experience.map((j) => `\\job{${escape(j.org)}}{${escape(j.about)}}{${escape(j.when)}}{${escape(j.title)}}{${escape(j.tech ?? "")}}{${escape(j.place)}}\n${points(j.points)}`).join("\n")}

\section{Projects}
${spec.projects.map((p) => `\\project{${escape(p.name)}}{${escape(p.tech)}}{${p.link}}\n${points(p.points)}`).join("\n")}

\section{Technical Skills}
${spec.skills.map(([k, v]) => `\\skill{${escape(k)}}{${tex(v)}}`).join("\n")}

\section{Leadership and Awards}
${points(spec.awards)}

\end{document}
`;
}

/** Every word that must come back out of the PDF, in the order it was written. */
const wording = (spec) =>
  [
    PERSON.name, spec.role, PERSON.place, PERSON.email, ...PERSON.links, "EDUCATION", EDUCATION.school, EDUCATION.when, EDUCATION.degree, "EXPERIENCE",
    ...spec.experience.flatMap((j) => [j.org, j.when, j.title, j.place, ...j.points]), "PROJECTS",
    ...spec.projects.flatMap((p) => [p.name, p.link, ...p.points]), "TECHNICAL SKILLS",
    ...spec.skills.flat(), "LEADERSHIP AND AWARDS", ...spec.awards,
  ].map(plain);
const squash = (s) => s.replace(/['’]/g, "'").replace(/\s+/g, "");

await mkdir(texDir, { recursive: true });
const work = await mkdtemp(join(tmpdir(), "resume-"));
if (isPrivate) await copyFile("resume/resume.cls", join(texDir, "resume.cls"));

async function build([variant, spec]) {
  const name = variant === "general" ? "resume" : `resume-${variant}`;
  const source = join(texDir, `${name}.tex`), target = join(pdfDir, `${name}.pdf`);
  await writeFile(source, document(spec));
  const args = ["-interaction=nonstopmode", "-halt-on-error", `-output-directory=${work}`, `${name}.tex`];
  // Twice, because the tags are only complete on the second pass.
  for (let pass = 0; pass < 2; pass++)
    await run(lualatex, args, { cwd: texDir, maxBuffer: 1 << 26 }).catch(async (e) => {
      throw new Error(`${name}: LaTeX failed\n${(e.stdout ?? String(e)).split("\n").filter((l) => /^!|^l\.|rror/.test(l)).slice(0, 8).join("\n")}`);
    });
  const log = await readFile(join(work, `${name}.log`), "utf8");
  const pages = Number(log.match(/\((\d+) pages?/)?.[1]);
  const problems = pages === 1 ? [] : [`${pages} pages, not one`];
  if (/Overfull \\hbox/.test(log)) problems.push("a line runs into the margin");
  const text = await run("pdftotext", ["-raw", join(work, `${name}.pdf`), "-"]).then((r) => squash(r.stdout), () => null);
  let from = 0;
  if (text !== null)
    for (const words of wording(spec)) {
      const at = text.indexOf(squash(words), from);
      if (at < 0) problems.push(`not readable in order: "${words.slice(0, 60)}"`);
      else from = at;
    }
  await copyFile(join(work, `${name}.pdf`), target);
  console.log(`${problems.length ? "PROBLEM" : "wrote"} ${target}${problems.length ? `: ${problems.join("; ")}` : ""}`);
  if (problems.length) process.exitCode = 1;
}

const results = await Promise.allSettled(Object.entries(RESUMES).map(build));
for (const r of results) if (r.status === "rejected") { console.error(r.reason.message); process.exitCode = 1; }
if (process.exitCode) console.error(`LaTeX logs are in ${work}`);
else await rm(work, { recursive: true });
