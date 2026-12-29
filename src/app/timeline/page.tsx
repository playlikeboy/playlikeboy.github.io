import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { getPostIndex } from "@/data/blog";
import { launches } from "@/data/launches";
import { CONTRIBUTIONS_REFRESHED } from "@/data/contributions";
import { mergedPatches, seriesStats } from "@/lib/series";
import { Page, PageHead } from "@/components/sign";
import { TimelineList, type Day } from "@/components/timeline-list";

const description = `A dated log of Shaswat Raj's work: ${seriesStats.merged} merged pull requests, posts and product launches, day by day.`;

export const metadata: Metadata = {
  title: { absolute: `Timeline — ${DATA.name}` },
  description,
  alternates: { canonical: `${DATA.url}/timeline` },
  openGraph: { title: `Timeline — ${DATA.name}`, description, url: `${DATA.url}/timeline`, images: ["/og.png"] },
};

export default function TimelinePage() {
  const days = new Map<string, Day>();
  const on = (date: string) => days.get(date) ?? days.set(date, { date, merges: [], posts: [], launches: [] }).get(date)!;
  mergedPatches.forEach((p) => on(p.date).merges.push({ title: p.subject, project: p.project, number: p.number, url: p.url }));
  const posts = getPostIndex();
  posts.forEach((p) => on(p.publishedAt).posts.push({ title: p.title, slug: p.slug }));
  launches.forEach(({ date, ...l }) => on(date).launches.push(l));
  const list = [...days.values()].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <Page>
      <PageHead
        sign="miles"
        title="The road so far, day by day"
        fields={[
          ["On it", `${seriesStats.merged} merged pull requests, ${posts.length} posts, ${launches.length} launches`],
          ["Merges counted", `From GitHub on ${CONTRIBUTIONS_REFRESHED}`],
        ]}
      >
        <p>Pull requests are listed on the day a maintainer merged them, and posts on the day they first went up.</p>
      </PageHead>
      <TimelineList days={list} />
    </Page>
  );
}
