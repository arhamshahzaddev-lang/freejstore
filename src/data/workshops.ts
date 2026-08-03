import type { MotifKey, Palette } from "./types";

/**
 * Family-run workshops.
 *
 * The families teach as well as sell — it is how these crafts survive, and it
 * is the part of the marketplace a product listing cannot carry. Each session
 * is hosted by a vendor, so every card links back to their shop.
 */
export interface Workshop {
  slug: string;
  title: string;
  vendorSlug: string;
  host: string;
  where: string;
  duration: string;
  price: number;
  seats: number;
  ages: string;
  blurb: string;
  palette: Palette;
  motif: MotifKey;
}

export const workshops: Workshop[] = [
  {
    slug: "throw-a-bowl",
    title: "Throw a bowl on a wobbly wheel",
    vendorSlug: "beit-al-teen",
    host: "Mariam Al Marzooqi",
    where: "Ras Al Khaimah",
    duration: "3 hours",
    price: 320,
    seats: 6,
    ages: "12 and up",
    blurb:
      "Centre the clay, pull a wall, and fail at both for the first hour. You leave with whatever survives; Mariam fires it and posts it on.",
    palette: "teal",
    motif: "pottery",
  },
  {
    slug: "sadu-first-band",
    title: "Weave your first Sadu band",
    vendorSlug: "sadu-sisters",
    host: "Noura & Hessa Al Kaabi",
    where: "Abu Dhabi",
    duration: "Half day",
    price: 280,
    seats: 8,
    ages: "10+ with an adult",
    blurb:
      "Set up a small ground loom and weave the running triangle from page eleven of their grandmother's notebook. Tension is the hard part.",
    palette: "clay",
    motif: "weave",
  },
  {
    slug: "blend-your-bakhoor",
    title: "Blend a bakhoor to take home",
    vendorSlug: "attar-house",
    host: "Rania Bilal",
    where: "Sharjah",
    duration: "2 hours",
    price: 240,
    seats: 10,
    ages: "16 and up",
    blurb:
      "Work through the oils, build a blend on paper first, then mix it. You take a sealed jar and instructions not to open it for six weeks.",
    palette: "plum",
    motif: "lantern",
  },
];
