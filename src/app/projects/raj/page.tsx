import type { Metadata } from "next";
import { CaseStudy, Part, caseStudyMetadata } from "../case-study";

export const metadata: Metadata = caseStudyMetadata(
  "raj",
  "RAJ: an open-world game set in Calcutta, 1940",
  "A crime story in 36 missions across 15 districts of 1940 Calcutta, written from scratch in Three.js. It runs in a browser tab on a phone or a computer.",
);

export default function RajCaseStudy() {
  return (
    <CaseStudy
      id="raj"
      lede={<p>It&apos;s 1940, and Arjun Sen steps off the train at Howrah. The whole game runs in a browser tab, on a phone or a computer. There is nothing to download and no account.</p>}
      fields={[
        ["Year", "2026"],
        ["Where it is", "Playable at raj.campusloop.space"],
        ["Built with", "JavaScript and Three.js, with no game engine"],
      ]}
    >
      <Part title="The city">
        <p>Fifteen districts, among them Burrabazar&apos;s lanes, Kumartuli, College Street, Chowringhee, Kalighat and the docks. The pontoon bridge still crosses the Hooghly, with the new Howrah Bridge going up beside it. Beyond the city there is a Bengal village and the Sundarbans.</p>
      </Part>
      <Part title="The story">
        <p>36 missions in seven chapters, with cutscenes, chases, boat runs, disguises and buildings you can walk into. It has two endings.</p>
      </Part>
      <Part title="What moves">
        <p>Period cars, taxis, lorries, trams on rails, tongas, boats and steam trains. There is a monsoon, day turns to night, and each district has its own sound. You can record a clip or replay the last moments without leaving the game.</p>
      </Part>
      <Part title="Why no engine">
        <p>Without Unity or Unreal, every part is yours to get right. Each frame has to fit its budget, the city has to load quickly on a modest phone, and 36 missions mustn&apos;t trip over each other.</p>
      </Part>
    </CaseStudy>
  );
}
