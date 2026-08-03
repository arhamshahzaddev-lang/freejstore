import type { Palette } from "@/data/types";

const currency = new Intl.NumberFormat("en-AE", {
  style: "currency",
  currency: "AED",
  maximumFractionDigits: 0,
});

export const formatPrice = (value: number) => currency.format(value);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

/**
 * Lead times are the honest centre of this marketplace, so they get phrased
 * like a person would say them rather than as a raw number of days.
 */
export function formatLeadTime(days: number) {
  if (days <= 3) return "Ships in 2–3 days";
  if (days <= 7) return `Ships in about a week`;
  if (days <= 14) return `Made to order · about ${Math.round(days / 7)} weeks`;
  return `Made to order · ${Math.round(days / 7)}–${Math.round(days / 7) + 1} weeks`;
}

/**
 * Tailwind cannot see dynamically built class names, so every palette variant
 * is written out in full here and looked up by key.
 */
export const paletteClasses: Record<
  Palette,
  { bg: string; softBg: string; text: string; border: string; ring: string }
> = {
  clay: {
    bg: "bg-clay",
    softBg: "bg-clay-soft",
    text: "text-clay",
    border: "border-clay",
    ring: "ring-clay",
  },
  saffron: {
    bg: "bg-saffron",
    softBg: "bg-saffron-soft",
    text: "text-saffron",
    border: "border-saffron",
    ring: "ring-saffron",
  },
  palm: {
    bg: "bg-palm",
    softBg: "bg-palm-soft",
    text: "text-palm",
    border: "border-palm",
    ring: "ring-palm",
  },
  teal: {
    bg: "bg-teal",
    softBg: "bg-teal-soft",
    text: "text-teal",
    border: "border-teal",
    ring: "ring-teal",
  },
  rose: {
    bg: "bg-rose",
    softBg: "bg-rose-soft",
    text: "text-rose",
    border: "border-rose",
    ring: "ring-rose",
  },
  plum: {
    bg: "bg-plum",
    softBg: "bg-plum-soft",
    text: "text-plum",
    border: "border-plum",
    ring: "ring-plum",
  },
  sand: {
    bg: "bg-sand-deep",
    softBg: "bg-sand",
    text: "text-ink-soft",
    border: "border-sand-deep",
    ring: "ring-sand-deep",
  },
};

export const cx = (...parts: (string | false | null | undefined)[]) =>
  parts.filter(Boolean).join(" ");
