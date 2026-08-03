# Freejstore

A family-driven, community-style **multivendor marketplace** for artisans and small
creators across the UAE and the wider GCC.

*Freej* is the old word for the neighbourhood cluster — the handful of houses that
shared a courtyard, a well and everybody's business. The storefront is built to that
brief: the family is the first thing you see on a product, the maker's story is a
first-class page rather than a footnote, and made-to-order lead times are printed in
plain language everywhere a price appears.

---

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run typecheck
```

Node 20+ recommended. There is no database, no API key and no paid service in the
stack — `npm install && npm run build` is the whole setup.

## Stack

| Concern    | Choice                                          |
| ---------- | ----------------------------------------------- |
| Framework  | Next.js (App Router) + React 19, TypeScript      |
| Styling    | Tailwind CSS v4, tokens declared in `@theme`     |
| Imagery    | Procedural SVG (`CraftArt`) — no binary assets   |
| Catalogue  | Typed static data in `src/data`                  |
| Basket     | React context + `localStorage`                   |

Almost every route prerenders to static HTML, so the site deploys to any static-capable
host (Vercel, Netlify, Cloudflare Pages) on a free tier and stays fast without a server
to run. `/shop` is the one dynamic route, because it filters on query parameters.

## Design language

Adapted from the reference theme's arts-and-crafts vocabulary and re-pointed at Gulf
material culture.

- **The arch.** A mashrabiya / souq-doorway silhouette (`.arch`, `.arch-soft`) masks
  every hero, product, vendor portrait and category tile. It is the strongest single
  shape signature on the site.
- **Palette.** Sun-bleached plaster and sand grounds (`cream`, `sand`) under fired clay
  (`clay`), saffron, date-palm green, souq teal, dusty rose and plum. Declared once in
  `src/app/globals.css`; hex equivalents for SVG live in `src/lib/palette.ts`.
- **Type.** Fraunces (display, soft/wonky axes on) for headings, Plus Jakarta Sans for
  body, Caveat for the handwritten labels that annotate sections. Loaded via a
  stylesheet `<link>` rather than a bundler font pipeline, so there is nothing to
  maintain and the build never needs the network.
- **Hand-drawn layer.** `src/components/Doodles.tsx` — squiggles, starbursts, spirals,
  a date-palm frond, keyhole arches and a Sadu triangle band. All decorative and
  `aria-hidden`.
- **Chunky borders and offset shadows.** 2px ink outlines with hard `0 6px 0` drops
  that collapse on `:active`, so buttons physically press.

### Procedural artwork instead of photography

`<CraftArt motif palette seed />` draws each product, vendor and story panel: a soft
ground, one of three textures, and a motif rendered in the item's colour. Eight motifs
(`pottery`, `weave`, `arch`, `bloom`, `grain`, `lantern`, `wave`, `star`) cover the
catalogue, and several carry seed-driven variants — a potter's grid resolves to a bowl,
a belly jar, a tall vase and a pot rather than one silhouette repeated.

This keeps the repo free of image assets and means no listing ever renders as a broken
frame. When real photography arrives, add an `image` field to `Product` / `Vendor` and
render `<Image>` with `CraftArt` as the fallback — nothing else needs to change.

## Project layout

```
src/
  app/
    page.tsx                 home
    shop/                    catalogue with filters, search and sort
    product/[slug]/          product detail + maker panel
    vendors/                 family directory
    vendors/[slug]/          shop page: story, "meet the family", catalogue
    stories/                 storytelling index
    stories/[slug]/          long-form story + shop-this-family panel
    about/  sell/  contact/  cart/
  components/
    CraftArt.tsx             procedural artwork
    Doodles.tsx              hand-drawn decorative SVG
    CartProvider.tsx         basket state, grouped by vendor
    home/                    homepage sections
  data/                      catalogue: types, categories, vendors, products, stories
  lib/
    catalog.ts               the read layer — every page goes through this
    format.ts                currency, dates, lead-time phrasing, palette classes
    palette.ts               hex values for SVG
```

## Multivendor model

Vendors are the primary entity, not a tag on a product.

- Every `Product` carries a `vendorSlug`; the vendor's name is the first line of every
  product card, above the product's own name.
- Each vendor has a `story` (long form), `meetTheFamily` (a three-question panel filled
  in before their first listing goes live), `values`, an emirate and a founding year.
- The **basket groups by seller**. `CartProvider` exposes a `byVendor` view, and the
  drawer, cart page and summary all read that grouping — an order spanning three shops
  is presented as three parcels, with the longest lead time surfaced explicitly.
- `leadTimeDays` is rendered through `formatLeadTime()` on the card, the product page,
  the drawer and the cart, so a made-to-order wait is never discoverable only at
  checkout.

## Replacing the static catalogue

`src/lib/catalog.ts` is the single read layer. Every page imports from it; no component
touches `src/data` directly (aside from a couple of nav lists). To move to a CMS or
commerce API, reimplement those functions against the new source and keep the shapes in
`src/data/types.ts`. The pages do not change.

## What is not wired up

Deliberately out of scope for this build — each is isolated behind one submit handler:

- **Checkout / payments.** The cart is complete and the checkout button is disabled with
  a note explaining why.
- **Forms.** Newsletter (`NewsletterForm`), seller application
  (`VendorApplicationForm`) and contact (`ContactForm`) validate and confirm in place.
  Point their `onSubmit` at a server action when a provider is chosen; the seller form's
  field names already match what a vendor record needs.
- **Auth and seller dashboards.** The public storefront is the deliverable here.

## Accessibility & performance notes

- Skip link, breadcrumb `nav` landmarks, visible 3px focus rings, `aria-pressed` filter
  chips, labelled icon buttons, and `sr-only` text behind every star rating.
- Decorative SVG is `aria-hidden` throughout.
- `prefers-reduced-motion` disables the marquee, the drifting doodles and all transitions.
- Quick-add is hover-revealed on pointer devices and permanently visible on touch.
