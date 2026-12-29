import Link from "next/link";
import { Page, PageHead } from "@/components/sign";

export default function NotFound() {
  return (
    <Page>
      <PageHead sign="deadend" title="Dead end">
        <p>There&apos;s no page at this address. It may have moved when the site was rebuilt.</p>
        <p className="mt-6 flex flex-wrap gap-3 text-base">
          <Link href="/" className="btn btn-solid">Go to the home page</Link>
          <Link href="/projects" className="btn">Projects</Link>
          <Link href="/blog" className="btn">Writing</Link>
          <Link href="/ride" className="btn">Ride instead</Link>
        </p>
      </PageHead>
    </Page>
  );
}
