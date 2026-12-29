import type { Metadata } from "next";
import { CaseStudy, Part, caseStudyMetadata } from "../case-study";

export const metadata: Metadata = caseStudyMetadata(
  "sketchflow",
  "SketchFlow: diagrams and notes in your own GitHub repo",
  "An Excalidraw canvas beside a notes editor. Drafts are kept in the browser, and each save is one commit to a GitHub repository you own.",
);

export default function SketchFlowCaseStudy() {
  return (
    <CaseStudy
      id="sketchflow"
      lede={<p>A canvas on one side, notes on the other. Every save is a commit to a GitHub repository you own, so your drawings outlive the app you made them in.</p>}
      fields={[
        ["Since", "January 2025, revived in May 2026"],
        ["Where it is", "Live at sketchflow.space"],
        ["My part", "Founder and only engineer"],
        ["Built with", "Next.js, Excalidraw, BlockNote, PostgreSQL, Cloudflare Workers"],
      ]}
      links={[["How saving works", "/blog/local-first-excalidraw-git-tree-sync"], ["Why I revived it", "/blog/reviving-sketchflow"]]}
    >
      <Part title="Why it exists">
        <p>Diagram tools keep your work in a format you can&apos;t search, on a server you don&apos;t own. If you want it in Git, you export it by hand, every time.</p>
        <p>SketchFlow splits the job. Your browser makes editing instant. Your repository keeps the files.</p>
      </Part>
      <Part title="What happens when you draw">
        <ul>
          <li><strong>While you type,</strong> a draft is stored in your browser. It is tied to your account, so two people on one computer never see each other&apos;s drafts.</li>
          <li><strong>When you save,</strong> the drawing, the notes and the project file go into a single commit. All of it is saved or none of it.</li>
          <li><strong>On my side,</strong> the database knows which repository is yours and little else. Drawings never pass through it.</li>
        </ul>
      </Part>
      <Part title="A small thing I&apos;m proud of">
        <p>Switch from a light canvas to a dark one and black lines turn white, without reloading the editor and without losing your undo history.</p>
      </Part>
    </CaseStudy>
  );
}
