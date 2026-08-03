/**
 * Domain types for the Freejstore marketplace.
 *
 * Everything the storefront renders flows through these shapes. The current
 * source is the static catalogue in `src/data/*`, but the same shapes are what
 * a CMS or commerce API should return, so swapping the source out later is a
 * matter of replacing the loader functions in `src/lib/catalog.ts`.
 */

export type Emirate =
  | "Dubai"
  | "Abu Dhabi"
  | "Sharjah"
  | "Ajman"
  | "Ras Al Khaimah"
  | "Fujairah"
  | "Umm Al Quwain"
  | "Muscat"
  | "Doha";

export type Palette =
  | "clay"
  | "saffron"
  | "palm"
  | "teal"
  | "rose"
  | "plum"
  | "sand";

export interface Category {
  slug: string;
  name: string;
  arabic: string;
  tagline: string;
  palette: Palette;
  /** Motif key rendered by `<CraftArt />` for tiles and placeholders. */
  motif: MotifKey;
}

export type MotifKey =
  | "weave"
  | "pottery"
  | "arch"
  | "bloom"
  | "grain"
  | "lantern"
  | "wave"
  | "star";

export interface Vendor {
  slug: string;
  name: string;
  /** The family or maker behind the shop — the heart of the platform. */
  family: string;
  emirate: Emirate;
  established: number;
  craft: string;
  tagline: string;
  story: string[];
  palette: Palette;
  motif: MotifKey;
  rating: number;
  reviewCount: number;
  productCount: number;
  /** Short answers shown on the vendor page as a "meet the family" panel. */
  meetTheFamily: { question: string; answer: string }[];
  values: string[];
}

export interface Product {
  slug: string;
  name: string;
  vendorSlug: string;
  categorySlug: string;
  price: number;
  compareAtPrice?: number;
  currency: "AED";
  rating: number;
  reviewCount: number;
  badge?: "New" | "Bestseller" | "Limited" | "Handmade to order";
  palette: Palette;
  motif: MotifKey;
  blurb: string;
  description: string[];
  details: { label: string; value: string }[];
  madeIn: Emirate;
  /** Days until dispatch — most items are made after the order lands. */
  leadTimeDays: number;
  tags: string[];
  inStock: boolean;
}

export interface Story {
  slug: string;
  title: string;
  excerpt: string;
  category: "Family" | "Craft" | "Community" | "Behind the stall";
  author: string;
  vendorSlug?: string;
  date: string;
  readMinutes: number;
  palette: Palette;
  motif: MotifKey;
  body: { heading?: string; paragraphs: string[] }[];
}
