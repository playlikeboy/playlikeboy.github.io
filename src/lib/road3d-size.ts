import type { Object3D } from "three";
import type { createRoad } from "@/lib/road3d";

// What pages need to know about the 3D road before three.js has loaded.

/** Metres from the centre line to the edge of the tarmac. */
export const HALF_ROAD = 3.6;

/** Metres between the big screens on /projects. A multiple of the lamp spacing. */
export const SCREEN_GAP = 60;

/** A product picture on a roadside screen, and the colour it throws on the road. */
export interface Screen { id: string; src: string; glow: string }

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
  /** /projects: 0 parked at a screen, 1 on the way to the next */
  riding?: number;
  /** /projects: radians, half a turn when heading back */
  turn?: number;
  /** /projects: metres on the clock, which only go up */
  odo?: number;
  /** /projects: the camera leans towards the pointer, -0.5 to 0.5 each way */
  sway?: { x: number; y: number };
}

export interface Prop { object: Object3D; kind: "bug" | "merge" }
