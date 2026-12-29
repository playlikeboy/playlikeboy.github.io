import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { ResumeDocument } from "@/components/resume-document";
import { ResumeChrome } from "@/components/resume-chrome";

export const metadata: Metadata = {
  title: { absolute: `Résumé | ${DATA.name}` },
  description:
    "One-page résumé of Shaswat Raj: 153 pull requests merged in other people's projects in 12 months, Tech Lead for Bitotsav '26, B.Tech CSE at BIT Mesra (2028).",
  alternates: { canonical: `${DATA.url}/resume` },
};

export default function ResumePage() {
  return (
    <>
      <ResumeChrome pdf="/resume.pdf" />
      <div className="mx-auto w-full max-w-[800px] px-4 sm:px-6 pb-8 print:p-0 print:max-w-none">
        <div className="border border-border bg-white p-5 sm:p-8 print:border-0 print:p-0">
          <ResumeDocument variant="general" />
        </div>
      </div>
    </>
  );
}
