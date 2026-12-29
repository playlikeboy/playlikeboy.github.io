import type { Metadata } from "next";
import { CaseStudy, Part, caseStudyMetadata } from "../case-study";

export const metadata: Metadata = caseStudyMetadata(
  "campusloop",
  "CampusLoop: the social app for college students",
  "A campus feed, free courses with notes and past papers, events and chat. Anyone can join, and a college email or the GitHub Student Pack earns a verified tick. Built and run by one engineer.",
);

export default function CampusLoopCaseStudy() {
  return (
    <CaseStudy
      id="campusloop"
      lede={<p>A campus feed, free courses with notes and past papers, events and chat. Anyone can join. A college email or the GitHub Student Pack earns the tick.</p>}
      fields={[
        ["Since", "2026"],
        ["Where it is", "Live on the web, Android in beta"],
        ["My part", "Founder and only engineer"],
        ["Built with", "Next.js, PostgreSQL, Redis, Cloudflare Workers, Expo"],
      ]}
      links={[["Launch on Peerlist", "https://peerlist.io/sh20raj/project/campusloop"]]}
    >
      <Part title="Why it exists">
        <p>Students already talk online, in places that weren&apos;t made for them. A WhatsApp group shows everyone your phone number. A public subreddit can be flooded by anyone. An anonymous app checks nothing.</p>
        <p>None of them can tell you whether the person posting is at your college.</p>
      </Part>
      <Part title="What&apos;s inside">
        <ul>
          <li><strong>Feed.</strong> Posts, confessions, polls and stories from your campus, ranked by what interests you.</li>
          <li><strong>Learn.</strong> Free courses, notes and past papers, by branch. You can start a course without an account.</li>
          <li><strong>Events.</strong> Fests and hackathons.</li>
          <li><strong>Chat.</strong> Direct messages and groups for a batch.</li>
          <li><strong>You.</strong> Streaks, points and a Secret Crush.</li>
        </ul>
      </Part>
      <Part title="Known, but not named">
        <p>Checking who you are and letting you stay anonymous pull against each other. The app has to know you&apos;re a student, and still let you post without your name.</p>
        <p>So the two live in separate records. The verified account stands behind a post, and the post shows only a pseudonym. Verified students can post that way and use Campus Match. Everyone else can read, join and post under their name.</p>
      </Part>
      <Part title="How it runs">
        <p>Next.js on Cloudflare Workers, with pages cached at the edge, data in Neon Postgres and a scheduled job every five minutes. Notifications go out through Web Push and Expo.</p>
        <p>The Android beta exists as three builds side by side: Expo, Capacitor and a wrapped web app.</p>
      </Part>
      <Part title="Where it stands">
        <p>Live, and in active development. It launched on Peerlist in December 2026, the month sign-up opened to every email address.</p>
        <p>The directory lists 35,352 colleges in 199 countries. That is how many colleges you can find in it, not how many people use it.</p>
      </Part>
    </CaseStudy>
  );
}
