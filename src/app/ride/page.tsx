import type { Metadata } from "next";
import { DATA } from "@/data/resume";
import { RideGame } from "./ride-game";

const description = "A small browser game: ride Shaswat Raj's portfolio road at night, dodge the bugs and collect merges.";

export const metadata: Metadata = {
  title: { absolute: `Ride — ${DATA.name}` },
  description,
  alternates: { canonical: `${DATA.url}/ride` },
  openGraph: { title: `Ride — ${DATA.name}`, description, url: `${DATA.url}/ride`, images: ["/og.png"] },
};

export default function RidePage() {
  return <RideGame />;
}
