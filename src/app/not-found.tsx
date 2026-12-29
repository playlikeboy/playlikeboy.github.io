import Link from "next/link";
import { Page, PageHead } from "@/components/sign";

export default function NotFound() {
  return (
    <Page>
      <PageHead sign="deadend" title="Dead end">
        <p>The road stops here. This page doesn&apos;t exist, or it moved when I rebuilt the site.</p>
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
