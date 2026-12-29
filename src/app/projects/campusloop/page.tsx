import type { Metadata } from "next";
import { CaseStudy, caseStudyMetadata } from "../case-study";
import { shots } from "@/data/shots";
import { State } from "@/components/sign";

export const metadata: Metadata = caseStudyMetadata(
  "campusloop",
  "CampusLoop: a student network gated by college email",
  "The social app for Indian college students across 1,442 colleges: campus feed, confessions, events, free courses and PYQs, batch chat, and Android beta builds on Next.js 16, Neon Postgres, and Cloudflare Workers.",
);

export default function CampusLoopCaseStudy() {
  return (
    <CaseStudy
      shot={shots.campusloop}
      title="CampusLoop: a student network gated by college email"
      fields={[
        ["Date", "2026 – present"],
        ["Status", <span key="s"><State state="live" /> campusloop.space (Web + Android beta)</span>],
        ["Stack", "Next.js 16, React 19, Neon Postgres, Drizzle ORM, Upstash Redis, Hexclave, Cloudflare Workers (OpenNext), Expo / Capacitor"],
      ]}
      lede={
        <p>
          The social app for Indian college students where only verified students get in: sign-up accepts the institutional
          email domains of 1,442 Indian colleges. Inside are five surfaces — Home feed/confessions/polls/stories, Events,
          Learn (free courses &amp; previous-year papers), Chat, and You (streaks, Loop Points, Secret Crush) — plus three
          Android beta channels.
        </p>
      }
      links={[
        ["Live", "https://campusloop.space"],
        ["Code", "https://github.com/playlikeboy/campusloop", "playlikeboy/campusloop"],
      ]}
    >
      <h2>The problem</h2>
      <p>
        Students talk across WhatsApp groups that expose phone numbers, public subreddits that anyone can flood, and
        anonymous apps with no verification at all. None of them can tell you that the person posting is actually at your
        college.
      </p>

      <h2>What I built</h2>
      <ul>
        <li>
          Institutional email verification across a seeded directory of 1,442 Indian college domains (<code>.ac.in</code>,{" "}
          <code>.edu.in</code>, and institute-specific domains) via Hexclave + Google and a custom OAuth/OIDC server for
          mobile clients, scoping every campus space privately.
        </li>
        <li>
          Dual-identity separation: verified student accounts back anonymous confessions and sensitive topics through an
          isolated pseudonymous persona.
        </li>
        <li>
          Five core tabs: ranked campus feed with a value model and personal interest vector, fests/hackathons events,
          branch-wise free courses and PYQs, direct &amp; batch group chat, plus streaks, Loop Points, Secret Crush, and
          batch time capsules.
        </li>
        <li>
          Cloudflare Workers edge runtime (<code>@opennextjs/cloudflare</code> with R2 cache, D1 tag cache, and a
          5-minute Worker <code>scheduled</code> cron), Neon Serverless Postgres + Drizzle ORM, Upstash Redis, and Web
          Push (RFC 8291 VAPID) + Expo Push alongside three parallel Android beta APKs (Expo, Capacitor, TWA).
        </li>
      </ul>

      <h2>The trade-off</h2>
      <p>
        Verification and anonymity pull against each other: the system has to know you are a student and still let you
        post without your name. Keeping the verified identity and the posting identity in separate records is how CampusLoop
        holds both.
      </p>

      <h2>Where it stands</h2>
      <p>
        Live at campusloop.space alongside Android beta builds, in active development. 1,442 is the number of college
        domains supported in the seeded directory, not a user count.
      </p>
    </CaseStudy>
  );
}
