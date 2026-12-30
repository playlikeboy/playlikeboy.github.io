import stars from "@/data/exploring-stars.json";

// What /exploring lists. None of these projects are mine.
// Star counts: `node scripts/exploring.mjs`, which also checks each one is still there.

export interface Exit {
  repo: string;
  name: string;
  /** What kind of thing it is, in a word or two. */
  area: string;
  what: string;
  /** A tie to something already on this site. Leave out when there isn't one. */
  mine?: { text: string; href: string };
}

export const exits: Exit[] = [
  {
    repo: "wrong-nebula/sculta",
    name: "Sculta",
    area: "3D models",
    what: "Describe a part in a few lines of text and get a checked 3D model. No Blender, no graphics card.",
    mine: { text: "The motorbike and the roadside on this site are written in it.", href: "/ride" },
  },
  {
    repo: "libracoder/kiri",
    name: "Kiri",
    area: "Containers",
    what: "A container engine written in Rust that answers to Docker's own API, so the tools built for Docker keep working.",
    mine: { text: "My merged fixes in ORAS are close by: it moves container images around.", href: "/open-source" },
  },
  {
    repo: "jonathanmuller/NoModem",
    name: "NoModem",
    area: "Hardware",
    what: "Puts a small ESP32-S3 board on a 4G network with software alone: no modem chip and no SIM card.",
  },
  {
    repo: "AlexsJones/llmfit",
    name: "llmfit",
    area: "AI on your own computer",
    what: "Looks at your memory, processor and graphics card, and tells you which open AI models will run well on them.",
  },
  {
    repo: "openai/math",
    name: "OpenAI Math",
    area: "Mathematics",
    what: "Papers on open research problems, written by an AI model. Some come with proofs that a computer can check.",
  },
  {
    repo: "storytold/photocraft",
    name: "PhotoCraft",
    area: "Photo editing",
    what: "An open-source rebuild of Photoshop, written in Rust. It opens real PSD files and works offline.",
  },
  {
    repo: "vercel-labs/agent-browser",
    name: "agent-browser",
    area: "Browsers",
    what: "Lets an AI agent use a web browser from the command line. It reads each page as short text, with a handle for every button.",
  },
  {
    repo: "amosblomqvist/learnharness",
    name: "LearnHarness",
    area: "Learning",
    what: "Finds the point where your understanding stops, then teaches from there, one step at a time.",
  },
];

export const starsOn = stars.date;
export const starsOf = (repo: string): number => (stars.stars as Record<string, number>)[repo];
