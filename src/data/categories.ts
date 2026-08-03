import type { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "home-and-majlis",
    name: "Home & Majlis",
    arabic: "المجلس",
    tagline: "Cushions, rugs and the things that make a room sit down",
    palette: "clay",
    motif: "weave",
  },
  {
    slug: "clay-and-table",
    name: "Clay & Table",
    arabic: "الفخار",
    tagline: "Thrown, pinched and fired by hands you can name",
    palette: "teal",
    motif: "pottery",
  },
  {
    slug: "scent-and-oud",
    name: "Scent & Oud",
    arabic: "العود",
    tagline: "Bakhoor, blends and oils from family recipes",
    palette: "plum",
    motif: "lantern",
  },
  {
    slug: "kitchen-and-pantry",
    name: "Kitchen & Pantry",
    arabic: "المونة",
    tagline: "Dates, spice, honey and small-batch preserves",
    palette: "saffron",
    motif: "grain",
  },
  {
    slug: "wear-and-carry",
    name: "Wear & Carry",
    arabic: "الملبس",
    tagline: "Embroidery, weaving and bags built to be handed down",
    palette: "rose",
    motif: "bloom",
  },
  {
    slug: "little-ones",
    name: "Little Ones",
    arabic: "الصغار",
    tagline: "Toys, books and keepsakes made for small hands",
    palette: "palm",
    motif: "star",
  },
  {
    slug: "paper-and-ink",
    name: "Paper & Ink",
    arabic: "الخط",
    tagline: "Calligraphy, prints and stationery with a steady hand",
    palette: "sand",
    motif: "arch",
  },
  {
    slug: "sea-and-shore",
    name: "Sea & Shore",
    arabic: "البحر",
    tagline: "Pearl, rope and driftwood from the coast",
    palette: "teal",
    motif: "wave",
  },
];

export const categoryBySlug = (slug: string) =>
  categories.find((c) => c.slug === slug);
