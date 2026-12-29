import type { LogoName } from "@/components/logos";
import { campusloop, products, raj, ruxs, type Venture } from "@/data/ventures";

// The products in the order they are shown, on the home page's stage and along
// the road on /projects. `bg` comes from each product's own colours; `glow` is
// the light its big screen throws on the road.
export interface StageItem {
  id: LogoName;
  v: Venture;
  bg: string;
  ink: "light" | "dark";
  glow: string;
}

export const stage: StageItem[] = [
  { id: "campusloop", v: campusloop, bg: "#5b2be0", ink: "light", glow: "#7a4bff" },
  { id: "ruxs", v: ruxs, bg: "#ffe9b5", ink: "dark", glow: "#ffcf7a" },
  { id: "sopkit", v: products[0], bg: "#1c4fd6", ink: "light", glow: "#3f7bff" },
  { id: "indexfast", v: products[1], bg: "#c8f51e", ink: "dark", glow: "#b6e81c" },
  { id: "daksha", v: products[2], bg: "#ffc9bf", ink: "dark", glow: "#ff8f80" },
  { id: "sketchflow", v: products[3], bg: "#cfe6d3", ink: "dark", glow: "#a8e6b8" },
  { id: "scriptly", v: products[4], bg: "#1d2024", ink: "light", glow: "#8fb4ff" },
  { id: "raj", v: raj, bg: "#5a1a10", ink: "light", glow: "#ff6a3a" },
];
