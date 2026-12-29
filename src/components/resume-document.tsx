import { Fragment, type ReactNode } from "react";
import { EDUCATION, PERSON, RESUMES, type Variant } from "@/data/resume-variants";

// The résumé as a web page. The words come from src/data/resume-variants.ts, and
// the PDFs in public/ are typeset from the same file with LaTeX
// (scripts/resume-pdf.mjs), so the two always say the same thing.

export type { Variant };

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="whitespace-nowrap underline decoration-neutral-400 underline-offset-2">
      {children}
    </a>
  );
}

/** Turns **bold** and [label](link) into elements. */
function Rich({ text }: { text: string }) {
  return text.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}><Rich text={part.slice(2, -2)} /></strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? <A key={i} href={link[2]}>{link[1]}</A> : <Fragment key={i}>{part}</Fragment>;
  });
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-5">
      <h2 className="mb-1.5 border-b border-neutral-400 font-sans text-[1em] font-bold uppercase leading-snug tracking-normal">{title}</h2>
      {children}
    </section>
  );
}

/** Two ends of a line that stack when there's no room for both. */
function Line({ left, right }: { left: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-4">
      <p>{left}</p>
      {right && <p className="shrink-0">{right}</p>}
    </div>
  );
}

/** "Name | about it", or two lines on a phone. */
function Pair({ a, b }: { a: ReactNode; b?: string }) {
  return (
    <>
      {a}
      {b && <><span className="max-sm:hidden"> | </span><span className="max-sm:block">{b}</span></>}
    </>
  );
}

const Points = ({ items }: { items: string[] }) => (
  <ul className="list-disc pl-4">
    {items.map((point) => (
      <li key={point}><Rich text={point} /></li>
    ))}
  </ul>
);

export function ResumeDocument({ variant }: { variant: Variant }) {
  const spec = RESUMES[variant];
  return (
    <article className="bg-white font-sans text-[15px] leading-[1.4] text-neutral-900 [text-wrap:pretty] print:text-[13px] print:leading-[1.27] print:text-black">
      <h1 className="font-sans text-[2em] font-bold leading-tight tracking-tight">{PERSON.name}</h1>
      <Line left={<span className="text-[1.1em] font-bold">{spec.role}, {spec.open}</span>} right={PERSON.place} />
      <ul className="flex flex-wrap gap-x-4">
        <li><a href={`mailto:${PERSON.email}`}>{PERSON.email}</a></li>
        {PERSON.links.map((l) => (
          <li key={l}><a href={`https://${l}`}>{l}</a></li>
        ))}
      </ul>

      <Section title="Education">
        <Line left={<Pair a={<strong>{EDUCATION.school}</strong>} b={EDUCATION.place} />} right={EDUCATION.when} />
        <p><em>{EDUCATION.degree}</em></p>
      </Section>

      <Section title="Experience">
        {spec.experience.map((job) => (
          <div key={job.org} className="mb-3 break-inside-avoid">
            <Line left={<Pair a={<strong>{job.org}</strong>} b={job.about} />} right={job.when} />
            <Line left={<Pair a={<em>{job.title}</em>} b={job.tech} />} right={job.place} />
            <Points items={job.points} />
          </div>
        ))}
      </Section>

      <Section title="Projects">
        {spec.projects.map((project) => (
          <div key={project.name} className="mb-3 break-inside-avoid">
            <Line left={<Pair a={<strong>{project.name}</strong>} b={project.tech} />} right={<a href={`https://${project.link}`}>{project.link}</a>} />
            <Points items={project.points} />
          </div>
        ))}
      </Section>

      <Section title="Technical Skills">
        {spec.skills.map(([label, value]) => (
          <p key={label}><strong>{label}:</strong> <Rich text={value} /></p>
        ))}
      </Section>

      <Section title="Leadership and Awards">
        <Points items={spec.awards} />
      </Section>
    </article>
  );
}

export const VARIANTS: { slug: Exclude<Variant, "general">; title: string; pdf: string }[] = [
  { slug: "sde", title: "Software Development Engineer", pdf: "/resume-sde.pdf" },
  { slug: "fde", title: "Forward Deployed Engineer", pdf: "/resume-fde.pdf" },
  { slug: "devops", title: "DevOps / Platform Engineer", pdf: "/resume-devops.pdf" },
  { slug: "ai", title: "AI Engineer", pdf: "/resume-ai.pdf" },
  { slug: "fullstack", title: "Full-Stack / Product Engineer", pdf: "/resume-fullstack.pdf" },
  { slug: "founding", title: "Founding Engineer", pdf: "/resume-founding.pdf" },
];
