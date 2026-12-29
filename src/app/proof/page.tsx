import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { claims } from "@/data/claims";
import { Page, PageHead } from "@/components/sign";
import { ProofList } from "@/components/proof-list";

const description =
  "Every number and award on Shaswat Raj's website and résumé, with its source. The public ones can be checked on the page: your browser asks GitHub and npm directly.";

export const metadata: Metadata = {
  title: { absolute: `Proof | ${DATA.name}` },
  description,
  alternates: { canonical: `${DATA.url}/proof` },
  openGraph: { title: `Proof | ${DATA.name}`, description, url: `${DATA.url}/proof`, images: ["/og.png"] },
};

export default function ProofPage() {
  const word = claims.filter((c) => c.kind === "self-reported").length;
  return (
    <Page>
      <PageHead
        sign="tick"
        title="Don't trust me. Check."
        fields={[
          ["On public record", `${claims.length - word} claims anyone can look up`],
          ["In my own words", `${word} claims that rest on my posts and dashboards`],
          ["For machines", <a key="j" href="/claims.json" className="a-link">claims.json</a>],
        ]}
      >
        <p>
          This is every number and award on this site and my résumé. Press a button and the page asks GitHub, live, whether it&apos;s true.
        </p>
      </PageHead>
      <ProofList claims={claims} />
    </Page>
  );
}
