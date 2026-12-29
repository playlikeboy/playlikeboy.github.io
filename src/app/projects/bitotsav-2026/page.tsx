import type { Metadata } from "next";
import { CaseStudy, Part, caseStudyMetadata } from "../case-study";

const POST =
  "https://www.linkedin.com/posts/sh20raj_bitotsav-2026-what-a-journey-what-a-responsibility-activity-7442608760193216512-Y_nn";

export const metadata: Metadata = caseStudyMetadata(
  "bitotsav-2026",
  "Bitotsav '26: the platform behind a festival of 5,000",
  "How Shaswat Raj led the technology for BIT Mesra's annual festival: registration, teams, points, and entry gates that worked without a mobile network.",
);

export default function BitotsavCaseStudy() {
  return (
    <CaseStudy
      name="Bitotsav ’26"
      line="The platform behind a festival of about 5,000 people."
      diagram="gate"
      lede={<p>I was the tech lead for BIT Mesra&apos;s annual festival. I led the build, then ran it live through the event.</p>}
      fields={[
        ["When", "2025 to 2026"],
        ["My part", "Tech Lead. The year before, I was on the web team"],
        ["Built with", "Next.js, PostgreSQL, Redis, Cloudflare"],
      ]}
      links={[["How offline entry works", "/blog/offline-entry-with-signed-qr"], ["My post about the event", POST]]}
    >
      <Part title="What had to work">
        <ul>
          <li>The festival&apos;s website and registration.</li>
          <li>Creating teams, joining them, and the points table.</li>
          <li>An admin panel and tools for organisers and volunteers.</li>
          <li>Entry at the gates.</li>
        </ul>
      </Part>
      <Part title="The gate with no signal">
        <p>Everyone arrives at the gate at once, and that is exactly where mobile data gives out. A scanner that asks a server about every pass fails when it is needed most.</p>
        <p>So each pass carries a signature. The volunteer&apos;s scanner can check it on the spot, and the queue keeps moving when the network doesn&apos;t.</p>
      </Part>
      <Part title="The people">
        <p>The users were organisers, gate volunteers and the college administration, not engineers. Requirements changed until the last day. I collected them, presented the design to the college&apos;s leadership and stayed on call through the festival.</p>
      </Part>
      <Part title="What it taught me">
        <p>Plan for the bad day first: no network, wrong data, a schedule that changes the night before. A good day looks after itself.</p>
      </Part>
    </CaseStudy>
  );
}
