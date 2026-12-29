import type { Metadata } from "next";
import { CaseStudy, Part, caseStudyMetadata } from "../case-study";

const POST = "https://www.linkedin.com/posts/sh20raj_sopplayer-html5videoplayer-opensourcelove-activity-7279897143249715201-4gO6";

export const metadata: Metadata = caseStudyMetadata(
  "sopplayer",
  "SopPlayer: a video player in one script tag",
  "An open-source video player for any web page. Add one script tag, mark a video element, and it brings the controls, skins and Picture-in-Picture.",
);

export default function SopPlayerCaseStudy() {
  return (
    <CaseStudy
      name="SopPlayer"
      line="A video player you add with one script tag."
      lede={<p>An open-source player that depends on nothing. Mark a <code>&lt;video&gt;</code> element and it brings the controls, the skins and Picture-in-Picture.</p>}
      fields={[
        ["Since", "2024"],
        ["Where it is", "Served from jsDelivr"],
        ["Built with", "Plain JavaScript and CSS"],
      ]}
      links={[["Code", "https://github.com/playlikeboy/Sopplayer"], ["Where the usage numbers come from", POST], ["My newer one, Tomato Player", "/blog/tomato-player-25-packages"]]}
    >
      <Part title="Why it exists">
        <p>The well-known players are heavy, and many expect a build step. A blog that wants its video to look decent shouldn&apos;t need either.</p>
      </Part>
      <Part title="How you use it">
        <pre tabIndex={0}>{`<script src="https://cdn.jsdelivr.net/gh/playlikeboy/Sopplayer/dist/sopplayer.min.js"></script>
<video class="sopplayer" controls>
  <source src="video.mp4" type="video/mp4" />
</video>`}</pre>
        <p>You get a seek bar that shows what has loaded, volume, speed, fullscreen and Picture-in-Picture. The skins are CSS, so the player can match the page.</p>
      </Part>
      <Part title="Who uses it">
        <p>jsDelivr had counted about 1.18 million requests and 38 GB when I posted about it. I reported those numbers myself.</p>
      </Part>
    </CaseStudy>
  );
}
