// Real captures of the live products (public/shots). `widths` lists the files
// that exist as /shots/<name>-<width>.webp; the last one is the default src.
export interface Shot {
  name: string;
  widths: number[];
  width: number;
  height: number;
  alt: string;
}

export const shots = {
  campusloop: { name: "campusloop", widths: [720, 1440], width: 1440, height: 900, alt: "CampusLoop's campus feed on desktop, with a poll about late-night food at BIT Mesra" },
  campusloopPhone: { name: "campusloop-phone", widths: [585], width: 585, height: 1266, alt: "The same CampusLoop feed on a phone" },
  ruxs: { name: "ruxs", widths: [720, 1440], width: 1440, height: 815, alt: "RUXs home page: One app for your neighbourhood, above an illustrated street and the app on a phone" },
  sopkit: { name: "sopkit", widths: [720, 1440], width: 1440, height: 900, alt: "SopKit home page: a search box over browser tools for PDFs, images, text and code" },
  indexfast: { name: "indexfast", widths: [720, 1440], width: 1440, height: 900, alt: "IndexFast home page: You ship pages. We get them found." },
  scriptly: { name: "scriptly", widths: [720, 1440], width: 1440, height: 900, alt: "ScriptlyStore home page with a template for sale" },
  sketchflow: { name: "sketchflow", widths: [720, 1440], width: 1440, height: 900, alt: "SketchFlow home page: a system diagram saved as files in a GitHub repository" },
  daksha: { name: "daksha", widths: [720, 1440], width: 1440, height: 900, alt: "Daksha home page: Remember more. Worry less." },
  raj: { name: "raj", widths: [960], width: 960, height: 540, alt: "RAJ title screen: Calcutta 1940, a crime story in seven chapters" },
  rajRiver: { name: "raj-river", widths: [960], width: 960, height: 540, alt: "In-game view over the Hooghly river and its steel bridge at Burrabazar" },
} satisfies Record<string, Shot>;
