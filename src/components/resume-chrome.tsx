import Link from "next/link";
import { Meta } from "@/components/sign";
import { VARIANTS } from "@/components/resume-document";

export function ResumeChrome({ pdf, current }: { pdf: string; current?: string }) {
  return (
    <div className="print:hidden mx-auto max-w-[800px] px-4 sm:px-6 pt-8 pb-4">
      <Meta k="Download">
        <a href={pdf} download={`Shaswat-Raj-${current ? `${current}-` : ""}resume.pdf`} className="a-link">{pdf.slice(1)}</a> (1 page, A4)
      </Meta>
      <Meta k="Source">
        <a href={`https://github.com/playlikeboy/playlikeboy.github.io/blob/main/resume${pdf.replace(".pdf", ".tex")}`} className="a-link">LaTeX</a>
      </Meta>
      <Meta k="Tailored">
        <Link href="/resume" className={current ? "a-link" : "font-semibold text-foreground"}>general</Link>
        {VARIANTS.map((v) => (
          <span key={v.slug}>
            {", "}
            <Link href={`/resume/${v.slug}`} className={current === v.slug ? "font-semibold text-foreground" : "a-link"}>
              {v.slug}
            </Link>
          </span>
        ))}
      </Meta>
    </div>
  );
}

