import type { Metadata } from "next";
import { CaseStudy, Part, caseStudyMetadata } from "../case-study";

const COMMIT = "https://github.com/google-gemini/gemini-cli/commit/f11bd3d0797f1626929b9d095efcb5816c18900c";

export const metadata: Metadata = caseStudyMetadata(
  "gemini-cli",
  "Gemini CLI: cancel now means cancel",
  "A fix merged in Google's Gemini CLI. Stopping a turn left a second model request running in the background. Now it stops both.",
);

export default function GeminiCliCaseStudy() {
  return (
    <CaseStudy
      name="Gemini CLI"
      line="Cancel now means cancel."
      diagram="cancel"
      lede={<p>In Google&apos;s Gemini CLI, Ctrl+C stopped the answer on your screen but not the request running behind it. I found where the signal got lost and passed it on. Google merged the fix.</p>}
      fields={[
        ["Merged", "March 2026"],
        ["Pull request", "#20778"],
        ["Written in", "TypeScript"],
        ["Author", "@SH20RAJ, my earlier account. GitHub now shows it as “ghost”"],
      ]}
      links={[
        ["See the merged commit", COMMIT],
        ["The bug report", "https://github.com/google-gemini/gemini-cli/issues/20405"],
        ["The full write-up", "/blog/cancelling-a-turn-in-gemini-cli"],
      ]}
    >
      <Part title="The bug">
        <p>In a long chat, the client sometimes shortens the history before it answers. That takes a model call of its own, and nobody had told that call how to stop.</p>
        <p>So after you cancelled, it ran on. That wasted a model call, and its answer could arrive late and collide with your next question.</p>
      </Part>
      <Part title="The fix">
        <p>I followed the cancel signal from the place a turn starts, down through each layer, to the one that dropped it. Then I passed it the rest of the way. This is the shape of the change, simplified:</p>
        <pre tabIndex={0}>{`async executeTurn(prompt: string, { signal }: { signal?: AbortSignal }) {
  if (this.shouldCompressHistory()) {
    // before: compress({ history }), with no signal
    await this.compressionService.compress({ history: this.chatHistory, signal });
  }
  return this.client.streamGenerateContent(prompt, { signal });
}`}</pre>
      </Part>
      <Part title="What it taught me">
        <ul>
          <li>Cancel bugs hide in the calls that happen before the one you&apos;re watching.</li>
          <li>In code you don&apos;t know, follow one value from end to end. It&apos;s faster than reading every file.</li>
          <li>A small change with clear steps to see the bug is what gets through review.</li>
        </ul>
      </Part>
    </CaseStudy>
  );
}
