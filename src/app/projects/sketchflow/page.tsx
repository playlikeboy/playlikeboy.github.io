import Link from "next/link";
import type { Metadata } from "next";
import { CaseStudy, caseStudyMetadata } from "../case-study";
import { shots } from "@/data/shots";
import { State } from "@/components/sign";

export const metadata: Metadata = caseStudyMetadata(
  "sketchflow",
  "SketchFlow: canvas and notes backed by your own GitHub repo",
  "Excalidraw + BlockNote synced as .excalidraw.json and Markdown via atomic GitHub Git Data Trees commits, 0ms user-partitioned IndexedDB drafts, and live stroke contrast sync on Cloudflare Workers.",
);

export default function SketchFlowCaseStudy() {
  return (
    <CaseStudy
      shot={shots.sketchflow}
      title="SketchFlow: local-first canvas + Markdown synced via atomic Git Trees"
      fields={[
        ["Date", "2024 – present"],
        ["Status", <span key="s"><State state="live" /> sketchflow.space</span>],
        ["Stack", "Next.js 16, React 19, Excalidraw, BlockNote, IndexedDB, Neon Postgres, Drizzle, Cloudflare Workers"],
      ]}
      lede={
        <p>
          SketchFlow puts an Excalidraw canvas side-by-side with a BlockNote Markdown editor. Instead of locking your
          diagrams in a vendor database, every keystroke saves locally in IndexedDB at 0ms and every durable sync writes
          an atomic commit straight to a GitHub repository you own.
        </p>
      }
      links={[
        ["Live", "https://sketchflow.space"],
        ["Code", "https://github.com/playlikeboy/sketchflow", "playlikeboy/sketchflow"],
        ["Deep-dive", "/blog/local-first-excalidraw-git-tree-sync", "Local-first architecture & Git Tree commits"],
      ]}
    >
      <h2>Why build it this way</h2>
      <p>
        Diagramming tools either store scenes in proprietary blobs you cannot grep or force manual exports when you want
        version control in Git. SketchFlow splits responsibility cleanly: <strong>IndexedDB owns instant editing UX</strong>,
        while <strong>your GitHub repository holds every durable file</strong> (<code>.excalidraw.json</code> scenes,{" "}
        <code>notes.md</code>, <code>project.json</code>, and <code>exports/</code>).
      </p>

      <h2>Architecture</h2>
      <ul>
        <li>
          <strong>User-partitioned IndexedDB drafts:</strong> keys are scoped by{" "}
          <code>userId:workspaceId:projectId:sketchId</code> with 500ms debounced writes, preventing cross-account draft
          leaks while tracking <code>Draft</code> vs <code>Synced</code> state against the remote <code>HEAD</code> SHA.
        </li>
        <li>
          <strong>Atomic Git Data API commits:</strong> instead of cloning full repos inside a 128 MB Cloudflare Worker or
          issuing sequential file updates that can leave partial saves, sync builds a Git Tree and Commit referencing
          the updated scene, notes, and metadata files and fast-forwards the branch ref atomically.
        </li>
        <li>
          <strong>Zero private content in Postgres:</strong> Neon Postgres + Drizzle store only repo pointers, sync state,
          and Better Auth sessions; OAuth tokens stay in encrypted cookies and scene bytes never touch SketchFlow&apos;s
          database.
        </li>
        <li>
          <strong>Runtime stroke contrast engine:</strong> switching between light (<code>#ffffff</code>) and dark (
          <code>#121212</code>) canvases normalizes neutral black/white strokes via <code>api.updateScene</code> and{" "}
          <code>api.refresh()</code> without remounting Excalidraw or losing undo history.
        </li>
      </ul>

      <h2>Engineering write-up</h2>
      <p>
        I wrote up the full local-first IndexedDB layout, Git Tree atomic commit sequence, and live canvas contrast code
        in <Link href="/blog/local-first-excalidraw-git-tree-sync" className="a-link">Building SketchFlow</Link>.
      </p>
    </CaseStudy>
  );
}
