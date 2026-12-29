import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { bugs, type BugStatus } from "@/data/bugs";
import { Ext, Page, PageHead, State, Meta } from "@/components/sign";

const description =
  "Bugs Shaswat Raj found in open-source projects maintained by others: ORAS, Kiwix/openZIM, Kmesh, Jaeger, gemini-cli and more. Each one reproduced, filed upstream, and fixed where possible.";

export const metadata: Metadata = {
  title: { absolute: `Bug journal — ${DATA.name}` },
  description,
  alternates: { canonical: `${DATA.url}/bugs` },
  openGraph: { title: `Bug journal — ${DATA.name}`, description, url: `${DATA.url}/bugs`, images: ["/og.png"] },
};

const order: BugStatus[] = ["fixed (merged)", "fix in review", "fix ready", "reported"];

export default function BugsPage() {
  const sorted = [...bugs].sort(
    (a, b) => order.indexOf(a.status) - order.indexOf(b.status) || b.date.localeCompare(a.date),
  );
  const count = (s: BugStatus) => bugs.filter((b) => b.status === s).length;
  const projects = new Set(bugs.map((b) => b.project)).size;

  return (
    <Page>
      <PageHead
        sign="beetle"
        title="Bugs I found in code I don't maintain"
        fields={[
          ["Found", `${bugs.length} bugs in ${projects} projects`],
          ["Fixed", `${count("fixed (merged)")} merged, ${count("fix in review") + count("fix ready")} written and waiting`],
        ]}
      >
        <p>
          Each of these I reproduced first, then filed with the maintainers. Where I could, I wrote the fix. Every entry links to
          the public issue or pull request, so you can read the conversation with the maintainers yourself.
        </p>
      </PageHead>

      <ol className="-mt-6 divide-y divide-border">
        {sorted.map((bug) => (
          <li key={(bug.issueUrl ?? bug.fixUrl) as string} className="py-7">
            <p className="flex flex-wrap items-center gap-x-3 text-[0.9375rem] text-muted-foreground">
              <State state={bug.status} />
              <span className="font-bold text-foreground">{bug.project}</span>
              <span>{bug.language}</span>
              <span>{bug.date}</span>
            </p>
            <h2 className="mt-2.5 max-w-[48ch] text-[1.4rem] leading-tight [overflow-wrap:anywhere]">{bug.title}</h2>
            <div className="mt-2 max-w-measure space-y-1.5 [overflow-wrap:anywhere]">
              <p>
                <b>Bug: </b>
                {bug.symptom}
              </p>
              {bug.fix && (
                <p>
                  <b>Fix: </b>
                  {bug.fix}
                </p>
              )}
            </div>
            <div className="mt-2">
              {bug.issueUrl && (
                <Meta k="Reported-in">
                  <Ext href={bug.issueUrl}>{bug.issueUrl.replace("https://github.com/", "").replace("/issues/", "#")}</Ext>
                </Meta>
              )}
              {bug.fixUrl && (
                <Meta k="Fix">
                  <Ext href={bug.fixUrl}>{bug.fixLabel ?? "link"}</Ext>
                </Meta>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Page>
  );
}
