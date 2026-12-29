import type { Metadata } from "next";
import { CaseStudy, Part, caseStudyMetadata } from "../case-study";

export const metadata: Metadata = caseStudyMetadata(
  "indexfast",
  "IndexFast: you ship pages, it gets them found",
  "IndexFast finds pages that search engines haven't, and submits them through official channels. People use the dashboard, AI agents use its MCP server, API and command line.",
);

export default function IndexFastCaseStudy() {
  return (
    <CaseStudy
      id="indexfast"
      lede={<p>New pages can wait weeks for a search engine to notice them. IndexFast watches your sitemap, finds the ones that are missing and submits them the way each engine asks. Set it up once, and an AI agent can run the rest.</p>}
      fields={[
        ["Since", "2025"],
        ["Where it is", "Live at indexfast.co"],
        ["My part", "Founder and only engineer"],
        ["Built with", "Next.js, PostgreSQL, Cloudflare Workers, MCP"],
      ]}
      links={[["On npm", "https://www.npmjs.com/package/indexfast"], ["Designing it for agents", "/blog/an-mcp-server-agents-can-use"]]}
    >
      <Part title="Why it exists">
        <p>Directories, stores and AI-built apps publish pages faster than crawlers visit them. Most “instant indexing” tools answer that with tricks.</p>
        <p>I wanted the honest version: send each page to every engine that accepts submissions, and keep a record of what each one said.</p>
      </Part>
      <Part title="What I built">
        <ul>
          <li><strong>Proof of ownership.</strong> Adding a site creates a key, and the site has to host it. Nothing is submitted for a site you can&apos;t prove is yours.</li>
          <li><strong>A queue that doesn&apos;t forget.</strong> A scheduled job reads the sitemaps and works through the submissions. When an engine says slow down, it does.</li>
          <li><strong>Four ways in, one core.</strong> A dashboard, an API, a command line on npm and an MCP server for agents. All four call the same code.</li>
          <li><strong>Prepaid plans,</strong> and free SEO tools that need no account.</li>
        </ul>
      </Part>
      <Part title="Decisions I&apos;d defend">
        <ul>
          <li>Google&apos;s Indexing API is used only for the pages Google allows: job postings and livestreams. IndexFast never promises that Google will index you.</li>
          <li>When a tool fails, the agent gets the failure as a readable result, not a broken connection. It can then do something about it.</li>
          <li>The servers have 128 MB of memory and little time, so sitemaps are read in small batches.</li>
        </ul>
      </Part>
      <Part title="What it taught me">
        <p>Building for agents changes an API. Every answer has to explain the next step in plain words, because the caller is a model reading it, not a person looking at a screen.</p>
      </Part>
    </CaseStudy>
  );
}
