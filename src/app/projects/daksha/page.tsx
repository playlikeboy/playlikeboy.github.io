import type { Metadata } from "next";
import { CaseStudy, Part, caseStudyMetadata } from "../case-study";

export const metadata: Metadata = caseStudyMetadata(
  "daksha",
  "Daksha: an assistant that remembers your life",
  "Keep a journal by writing, voice or video, then ask Daksha about your own life. Answers link to the entries they came from. An early version, built by one engineer.",
);

export default function DakshaCaseStudy() {
  return (
    <CaseStudy
      id="daksha"
      lede={<p>Write, talk or record your day. Later, ask about it in plain words, by text or by voice, and every answer links to the entry it came from.</p>}
      fields={[
        ["Since", "2025"],
        ["Where it is", "Early version, live on the web, with an Android test build"],
        ["My part", "Founder and only engineer"],
        ["Built with", "TypeScript, React Native, Hono, PostgreSQL, LiveKit, Cloudflare Workers"],
      ]}
      links={[["Android test build", "https://github.com/playlikeboy/daksha/releases/latest/download/daksha.apk"], ["Launch on Product Hunt", "https://www.producthunt.com/products/debo"]]}
    >
      <Part title="Why it exists">
        <p>What I want to keep is scattered over voice memos, bookmarks and notes. Search finds it only if I remember the exact words. A chat model knows none of it, and when it guesses, it doesn&apos;t tell you.</p>
      </Part>
      <Part title="What it does today">
        <ul>
          <li>Keeps a journal in writing, voice or video.</li>
          <li>Answers questions about your own life, with links to the entries. If there is nothing there, it says so.</li>
          <li>Takes voice calls, with built-in characters or people you describe yourself. A copy of a voice is made only with permission.</li>
          <li>Reminds you of things, and uses connected apps only after you approve.</li>
          <li>Works with your own model keys, if you want to bring them.</li>
        </ul>
        <p>You can see what it knows, correct it, make it forget, download everything and delete everything.</p>
      </Part>
      <Part title="What it isn&apos;t yet">
        <p>Proven. Much of it is new and has had little testing in real life.</p>
      </Part>
      <Part title="What it taught me">
        <p>Searching by meaning is weak on names, initials and numbers, and those are what people look for in their own notes. A memory has to match the exact word as well as the idea.</p>
      </Part>
    </CaseStudy>
  );
}
