import type { Palette } from "@/data/types";

/**
 * Raw hex values, needed wherever colour has to reach SVG `fill`/`stroke`
 * attributes rather than a Tailwind class.
 */
export const paletteHex: Record<
  Palette,
  { base: string; soft: string; deep: string }
> = {
  clay: { base: "#c4562c", soft: "#f0d3c6", deep: "#a03f1c" },
  saffron: { base: "#e9a93c", soft: "#f8e3bd", deep: "#c9862a" },
  palm: { base: "#3e6b52", soft: "#cfe0d3", deep: "#2d5240" },
  teal: { base: "#2e7c7b", soft: "#cbe2e0", deep: "#1f5e5d" },
  rose: { base: "#d98670", soft: "#f6dcd4", deep: "#b96650" },
  plum: { base: "#7c5a86", soft: "#e6d9ea", deep: "#5f4268" },
  sand: { base: "#b79a6c", soft: "#efe0c6", deep: "#8f7549" },
};

export const inkHex = "#2b2118";
export const creamHex = "#fbf5ea";

/** Rotates through the palette so adjacent items never share a colour. */
export const paletteCycle: Palette[] = [
  "clay",
  "teal",
  "saffron",
  "plum",
  "palm",
  "rose",
  "sand",
];

export const paletteAt = (index: number): Palette =>
  paletteCycle[index % paletteCycle.length];
