import type { Metadata } from "next";
import { CaseStudy, Part, caseStudyMetadata } from "../case-study";

const POST = "https://www.linkedin.com/posts/sh20raj_indiedev-seo-growthhacking-activity-7392263918737498112-Adp_";

export const metadata: Metadata = caseStudyMetadata(
  "sopkit",
  "SopKit: 1,014 browser tools, 4.3M requests in 30 days",
  "1,014 free tools for PDFs, images, text and code. Most run on the visitor's own device, which let one person serve 4.3 million requests in 30 days.",
);

export default function SopKitCaseStudy() {
  return (
    <CaseStudy
      id="sopkit"
      lede={<p>Open a page, use the tool, leave. Most of them work on your own device. In one 30-day window SopKit answered 4.3 million requests from 213,000 visits, and I built and run it alone.</p>}
      fields={[
        ["Since", "2024"],
        ["Where it is", "Live at sopkit.space, formerly 30tools.com"],
        ["My part", "Founder and only engineer"],
        ["Built with", "Next.js, TypeScript, WebAssembly"],
      ]}
      links={[["Where the traffic numbers come from", POST], ["605 tools, zero backend", "/blog/605-tools-zero-backend"]]}
    >
      <Part title="Why it exists">
        <p>Most tool sites upload your file to a server, for work your browser can already do. That hands your document to a stranger, makes you wait, and usually ends at a sign-up wall.</p>
      </Part>
      <Part title="How it works">
        <ul>
          <li>Most tools do their work in the browser, with WebAssembly and what browsers already provide. Where one does need a server, its page says so.</li>
          <li>The pages are static, so one more visitor costs almost nothing.</li>
          <li>Every tool and category has its own page, described in a way search engines can read and submitted to them when it&apos;s new.</li>
        </ul>
      </Part>
      <Part title="Three addresses, one site">
        <p>It began as 30tools.com and outgrew the name. It moved to sopkit.github.io, and now lives at sopkit.space, where that address leads. The code is public.</p>
      </Part>
      <Part title="The numbers">
        <p>In the 30 days shown in my post, when SopKit had 605 tools: 4.3 million requests, 213,000 visits and more than 500,000 appearances in search results. I reported these myself, and the post shows the dashboards.</p>
      </Part>
      <Part title="What it taught me">
        <p>When the browser can do the work, a server is a liability. It costs money, holds data you shouldn&apos;t have and slows things down. Leaving it out let one person run something this size.</p>
      </Part>
    </CaseStudy>
  );
}
