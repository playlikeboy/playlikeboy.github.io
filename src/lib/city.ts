import { board, mergedPatches } from "@/lib/series";

// The open-source city: one building per project, one lit window per merged
// pull request. Published as /city.json so pages only fetch it when the city
// is about to come into view.

export interface CityWindow { title: string; repo: string; number: number; date: string; url: string }
export interface CityBuilding { name: string; windows: CityWindow[] }

// Owners of several small repositories get one building between them.
const NAMES: [prefix: string, name: string][] = [
  ...board.rows.map((r): [string, string] => [r.match, r.name]),
  ["Haseeb-MernStack/commune", "Commune"],
  ["shoka-jp/", "Shoka"],
  ["codepacct/", "Codepact"],
  ["stratus-emulator/", "Stratus"],
  ["pacocartones/free-llm-api-hub", "LLM API Hub"],
  ["mohdzain98/", "Gnost"],
  ["pingdotgg/t3code", "T3 Code"],
  ["asyncapi/", "AsyncAPI"],
  ["Termix-SSH/", "Termix"],
  ["OWASP/", "OWASP"],
  ["traceopt-ai/", "TraceML"],
  ["jannskiee/", "Floe"],
];
const nameOf = (repo: string) => NAMES.find(([prefix]) => repo.startsWith(prefix))?.[1] ?? repo.split("/")[1];

const groups = new Map<string, CityWindow[]>();
for (const { title, repo, number, date, url } of [...mergedPatches].sort((a, b) => a.date.localeCompare(b.date) || a.number - b.number)) {
  const name = nameOf(repo);
  groups.set(name, [...(groups.get(name) ?? []), { title, repo, number, date, url }]);
}
export const city: CityBuilding[] = [...groups].map(([name, windows]) => ({ name, windows })).sort((a, b) => b.windows.length - a.windows.length);
