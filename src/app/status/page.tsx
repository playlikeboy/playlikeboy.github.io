import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { Ext, Page, PageHead } from "@/components/sign";
import { StatusClient } from "./status-client";

const description =
  "Are the products Shaswat Raj runs up right now? Checked a few times a day by GitHub Actions, with the results in public.";

export const metadata: Metadata = {
  title: { absolute: `Status | ${DATA.name}` },
  description,
  alternates: { canonical: `${DATA.url}/status` },
};

export default function StatusPage() {
  return (
    <Page>
      <PageHead sign="lights" title="Is it up?" fields={[["Checked since", "11 November 2026"]]}>
        <p>
          GitHub Actions opens each of my products a few times a day and writes down what came back. The{" "}
          <Ext href="https://github.com/playlikeboy/playlikeboy.github.io/tree/status">results</Ext> and the{" "}
          <Ext href="https://github.com/playlikeboy/playlikeboy.github.io/blob/main/scripts/uptime.mjs">script</Ext> are public.
        </p>
      </PageHead>
      <StatusClient />
    </Page>
  );
}
