import type { Object3D } from "three";
import type { createRoad } from "@/lib/road3d";

// What pages need to know about the 3D road before three.js has loaded.

/** Metres from the centre line to the edge of the tarmac. */
export const HALF_ROAD = 3.6;

export type Road = Awaited<ReturnType<typeof createRoad>>;

export interface RoadState {
  /** metres ridden */
  dist: number;
  /** metres right of the bike's lane */
  x: number;
  /** radians, positive leans right */
  lean: number;
  /** radians, front wheel up */
  wheelie: number;
}

export interface Prop { object: Object3D; kind: "bug" | "merge" }
