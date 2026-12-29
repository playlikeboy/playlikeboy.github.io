import type { Metadata } from "next";
import { CaseStudy, Part, caseStudyMetadata } from "../case-study";

export const metadata: Metadata = caseStudyMetadata(
  "scriptly",
  "ScriptlyStore: a marketplace for production-ready code",
  "Templates, scripts and UI kits, with prices worked out on the server and downloads that open only for a verified buyer. Built and run by one engineer.",
);

export default function ScriptlyCaseStudy() {
  return (
    <CaseStudy
      id="scriptly"
      lede={<p>Templates, scripts, landing pages and UI kits. Creators keep 95% of a direct sale, and a file can be fetched only by the person who bought it.</p>}
      fields={[
        ["Since", "2026"],
        ["Where it is", "Live at scriptly.store"],
        ["My part", "Founder and only engineer"],
        ["Built with", "Next.js, PostgreSQL, Razorpay, Cloudflare Workers"],
      ]}
    >
      <Part title="Two jobs that disagree">
        <p>A code shop has to let anyone browse and buy in one step. It also has to keep the files locked until the payment is real. And it has to charge an Indian card in rupees for a price listed in dollars.</p>
      </Part>
      <Part title="What I built">
        <ul>
          <li><strong>A checkout that trusts nobody.</strong> The server works out every price again from the database, converts it, and confirms the order by signature and webhook.</li>
          <li><strong>Private files.</strong> Nothing sits at a public address. The download starts only after the order has been checked.</li>
          <li><strong>A studio for creators,</strong> with listings, coupons, payouts, affiliates and a storefront.</li>
          <li><strong>A door for agents.</strong> Products are also available as a feed, an API and an MCP server.</li>
        </ul>
      </Part>
      <Part title="Where the first products came from">
        <p>Some listings are my improved versions of open-source templates, with credit. Each one&apos;s licence is checked first and only permissive ones are used. Anything that copies someone&apos;s brand is turned down.</p>
      </Part>
      <Part title="What it taught me">
        <p>The browser can show a price. Only the server decides what is charged.</p>
      </Part>
    </CaseStudy>
  );
}
