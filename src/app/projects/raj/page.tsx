import type { Metadata } from "next";
import { CaseStudy, caseStudyMetadata } from "../case-study";
import { shots } from "@/data/shots";
import { State } from "@/components/sign";

export const metadata: Metadata = caseStudyMetadata(
  "raj",
  "RAJ — Calcutta 1940 (Three.js open-world game)",
  "A third-person open-world crime story set in 1940 Calcutta: 36 missions across 7 chapters, 15 historical districts, period vehicles and interiors, built from scratch in Three.js r187 and deployed on Cloudflare Workers.",
);

export default function RajCaseStudy() {
  return (
    <CaseStudy
      shot={shots.rajRiver}
      title="RAJ — open-world crime story in Calcutta, 1940 (Three.js)"
      fields={[
        ["Date", "2026"],
        ["Status", <span key="s"><State state="live" /> raj.campusloop.space</span>],
        ["Stack", "JavaScript, Three.js (r187), postprocessing, n8ao, esbuild, Cloudflare Workers"],
      ]}
      lede={
        <p>
          An open-world third-person game written from scratch in JavaScript and Three.js that boots directly in any
          desktop or mobile browser with no download and no account. You play Arjun Sen stepping off the train at Howrah
          in 1940 across 15 recreated Calcutta districts, the Hooghly river, and the Sundarbans.
        </p>
      }
      links={[
        ["Play", "https://raj.campusloop.space"],
        ["Code", "https://github.com/playlikeboy/RAJ", "playlikeboy/RAJ"],
      ]}
    >
      <h2>Scope and systems built</h2>
      <ul>
        <li>
          <strong>15 historical districts + countryside:</strong> Howrah Station, Burrabazar&apos;s galis, Kumartuli,
          College Street, Dalhousie Square, Tiretta Bazaar, Chowringhee, Maidan, Victoria Memorial, Park Street,
          Kalighat, Kidderpore Docks, the Hooghly pontoon bridge and Howrah Bridge under construction, plus a Bengal
          village and Sundarbans mangroves.
        </li>
        <li>
          <strong>36 missions across 7 chapters:</strong> linear story campaign with cutscenes, stealth, chases, boat
          runs, walk-in interiors, disguises, and two endings.
        </li>
        <li>
          <strong>Vehicles, weapons &amp; world systems:</strong> period saloons, taxis, Black Maria, lorries, trams on
          rails, tongas, boats and steam trains; skins/meshes for pedestrians and weapons; ambient occlusion (
          <code>n8ao</code>), bloom post-processing, monsoon weather, day/night sky cycles, district soundscapes, and
          in-browser clip recording / instant replay.
        </li>
        <li>
          <strong>Engine architecture:</strong> custom ES-module ECS-like <code>SYSTEMS</code> scheduler, preloaded asset
          pipeline, <code>localStorage</code> persistence, adaptive pixel ratio and touch controls for mobile play, bundled
          with <code>esbuild</code> and served on Cloudflare Workers.
        </li>
      </ul>

      <h2>Why build a 3D engine side project</h2>
      <p>
        Writing a multi-system 3D game from raw WebGL/Three.js primitives without Unity or Unreal forces tight frame
        budgets, clean spatial partitioning, state-machine discipline across 36 missions, and fast cold-load streaming on
        constrained client GPUs.
      </p>
    </CaseStudy>
  );
}
