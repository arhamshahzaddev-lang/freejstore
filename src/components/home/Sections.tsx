import Link from "next/link";
import { CategoryTile } from "@/components/CategoryTile";
import { CraftArt } from "@/components/CraftArt";
import { ProductCard } from "@/components/ProductCard";
import { StoryCard } from "@/components/StoryCard";
import { VendorCard } from "@/components/VendorCard";
import { ButtonLink, SectionHeading, Tag } from "@/components/ui";
import {
  ArchOutline,
  DottedRing,
  PalmFrond,
  SaduBand,
  Sparkle,
  Spiral,
  Squiggle,
  Starburst,
  WaveDivider,
} from "@/components/Doodles";
import { NewsletterForm } from "@/components/NewsletterForm";
import {
  categories,
  featuredProducts,
  featuredVendors,
  latestStories,
  madeToOrder,
} from "@/lib/catalog";
import { formatLeadTime, formatPrice } from "@/lib/format";
import { vendorBySlug } from "@/data/vendors";
import { workshops } from "@/data/workshops";

/* ------------------------------------------------------------ Categories */

export function CategoryStrip() {
  return (
    <section className="relative bg-cream py-20 lg:py-24">
      <Squiggle className="absolute right-[10%] top-8 h-8 w-40 text-rose opacity-70" />

      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="what's on the street"
          title="Eight corners of the market"
          intro="Each one run by families who have been doing this a long time, and a few who are just starting."
        />

        <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryTile key={category.slug} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Promise */

const promises = [
  {
    title: "A name on everything",
    body: "No anonymous listings. You always know which family made it, and often which pair of hands.",
    motif: "arch" as const,
    palette: "clay" as const,
  },
  {
    title: "Honest lead times",
    body: "Made to order is the product, not a delay. We show the wait up front and nobody may hide it.",
    motif: "grain" as const,
    palette: "saffron" as const,
  },
  {
    title: "Heritage kept working",
    body: "Sadu, talli, khoos, calligraphy — crafts stay alive by being made and sold, not archived.",
    motif: "weave" as const,
    palette: "palm" as const,
  },
  {
    title: "Families keep the margin",
    body: "A flat, low commission. We do not rank by ad spend and we do not force sellers into sales.",
    motif: "star" as const,
    palette: "teal" as const,
  },
];

export function PromiseBand() {
  return (
    <section className="relative overflow-hidden bg-sand py-20 lg:py-24">
      <SaduBand className="absolute inset-x-0 top-0 h-3 text-clay" color="#c4562c" />
      <DottedRing className="absolute -right-20 bottom-0 h-64 w-64 text-clay opacity-30" />

      <div className="container-x relative">
        <SectionHeading
          eyebrow="how we do things"
          title={
            <>
              Four rules we
              <br />
              refuse to bend
            </>
          }
          intro="They cost us money and we keep them anyway. It is the only reason a marketplace like this is worth building."
          action={
            <ButtonLink href="/about" variant="outline">
              Read our story
            </ButtonLink>
          }
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((promise) => (
            <article
              key={promise.title}
              className="rounded-[1.75rem] border-2 border-ink bg-cream p-7 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="h-16 w-14 overflow-hidden arch border-2 border-ink">
                <CraftArt
                  motif={promise.motif}
                  palette={promise.palette}
                  seed={promise.title}
                />
              </div>
              <h3 className="mt-5 text-xl leading-snug">{promise.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                {promise.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- Best sellers */

export function FeaturedProducts() {
  const items = featuredProducts(8);

  return (
    <section className="relative bg-cream py-20 lg:py-24">
      <Starburst className="absolute right-[45%] top-10 hidden h-12 w-12 text-saffron xl:block" />

      <div className="container-x">
        <SectionHeading
          eyebrow="picked up most often"
          title="What the neighbours are buying"
          action={
            <ButtonLink href="/shop" variant="outline">
              Shop everything
            </ButtonLink>
          }
        />

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Vendors */

export function VendorSpotlight() {
  const items = featuredVendors(4);

  return (
    <section className="relative overflow-hidden bg-ink py-20 text-cream lg:py-24">
      <PalmFrond className="absolute -left-10 top-10 h-72 w-52 opacity-[0.06]" color="#fbf5ea" />
      <Sparkle className="absolute right-[12%] top-14 h-9 w-9 text-saffron" />

      <div className="container-x relative">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="hand-label mb-2 -rotate-2 text-saffron">
              knock on any door
            </p>
            <h2 className="text-4xl sm:text-5xl">Meet a few of the families</h2>
            <p className="mt-4 text-base leading-relaxed text-cream/70">
              Every shop on Freejstore is run by people who will tell you exactly
              how something was made, and usually more than you asked for.
            </p>
          </div>
          <ButtonLink href="/vendors" variant="cream" className="shrink-0">
            All families
          </ButtonLink>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((vendor) => (
            <VendorCard key={vendor.slug} vendor={vendor} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------- Storytelling feature */

export function FamilyFeature() {
  const vendor = vendorBySlug("sadu-sisters")!;

  return (
    <section className="relative overflow-hidden bg-cream-deep">
      <WaveDivider className="h-12 text-ink" color="#2b2118" />

      <div className="container-x relative py-20 lg:py-24">
        <Spiral className="absolute right-[6%] top-12 h-16 w-16 text-teal opacity-60" />

        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div className="overflow-hidden rounded-[2.5rem] border-2 border-ink bg-sand shadow-[12px_12px_0_0_#c4562c]">
              <div className="aspect-[5/4] w-full">
                <CraftArt motif="weave" palette="clay" seed="family-feature" />
              </div>
            </div>

            <div className="absolute -bottom-10 right-6 w-52 rounded-[1.5rem] border-2 border-ink bg-cream p-5 shadow-[6px_6px_0_0_#2b2118]">
              <p className="hand-label text-xl">page eleven</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                The pattern their grandmother called{" "}
                <em className="not-italic font-semibold">al-shajarah</em> — the
                tree. It is on half of what they sell.
              </p>
            </div>
          </div>

          <div className="mt-14 lg:mt-0">
            <Tag tone="clay">A family story</Tag>
            <h2 className="mt-5 text-4xl leading-tight sm:text-5xl">
              &ldquo;It is a school exercise book. Blue cover, forty pages.&rdquo;
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink-soft">
              Noura and Hessa Al Kaabi weave Sadu from a notebook their
              grandmother filled with ballpoint patterns some time in the 1980s.
              There are no measurements. There are occasional notes in the margin
              like &ldquo;not this one&rdquo;, with no explanation.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Everything the sisters sell traces back to a page in it — sometimes
              exactly, sometimes after a week of arguing.
            </p>

            <div className="mt-8 flex items-center gap-4 rounded-[1.5rem] border-2 border-ink bg-cream p-4">
              <div className="h-16 w-14 shrink-0 overflow-hidden arch border-2 border-ink">
                <CraftArt
                  motif={vendor.motif}
                  palette={vendor.palette}
                  seed={vendor.slug}
                />
              </div>
              <div>
                <p className="text-sm font-bold">{vendor.family}</p>
                <p className="text-xs text-ink-faint">
                  {vendor.name} · {vendor.emirate}
                </p>
              </div>
              <ButtonLink
                href={`/vendors/${vendor.slug}`}
                size="sm"
                className="ml-auto"
              >
                Visit shop
              </ButtonLink>
            </div>

            <div className="mt-6">
              <Link
                href="/stories/grandmothers-notebook"
                className="text-sm font-bold uppercase tracking-[0.14em] text-clay underline decoration-2 underline-offset-4 hover:text-clay-deep"
              >
                Read the whole story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------- Made to order */

export function MadeToOrderBand() {
  const items = madeToOrder(4);

  return (
    <section className="relative overflow-hidden bg-palm py-20 text-cream lg:py-24">
      <ArchOutline className="absolute left-[5%] top-12 h-24 w-16 opacity-25" color="#fbf5ea" />
      <Squiggle className="absolute right-[8%] bottom-12 h-10 w-44 opacity-25" color="#fbf5ea" />

      <div className="container-x relative">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="hand-label mb-2 -rotate-2 text-saffron">
              worth the wait
            </p>
            <h2 className="text-4xl sm:text-5xl">Made after you order it</h2>
            <p className="mt-4 text-base leading-relaxed text-cream/75">
              Nothing here sits in a warehouse. Somebody sits down and makes it,
              and we tell you how long that takes before you pay.
            </p>
          </div>
          <ButtonLink href="/shop?madeToOrder=1" variant="cream" className="shrink-0">
            See all
          </ButtonLink>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/product/${product.slug}`}
                className="group flex h-full flex-col rounded-[1.75rem] border-2 border-cream/25 bg-cream/5 p-5 transition-colors hover:border-saffron"
              >
                <div className="h-28 w-24 overflow-hidden arch border-2 border-cream/30">
                  <CraftArt
                    motif={product.motif}
                    palette={product.palette}
                    seed={product.slug}
                  />
                </div>
                <p className="mt-5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-saffron">
                  {formatLeadTime(product.leadTimeDays)}
                </p>
                <h3 className="mt-2 text-xl leading-snug transition-colors group-hover:text-saffron">
                  {product.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-cream/70">
                  {product.blurb}
                </p>
                <p className="mt-5 text-lg font-bold">
                  {formatPrice(product.price)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------- Testimonials */

const testimonials = [
  {
    quote:
      "The bowl arrived with the glaze pooled to one side and a note explaining that this was the wheel's fault and not to worry. I have never liked an object more.",
    name: "Hala K.",
    place: "Dubai Marina",
    palette: "teal" as const,
  },
  {
    quote:
      "I ordered a cushion knowing it was five weeks. They emailed me a photo halfway through, mid-weave. Try getting that from a big site.",
    name: "Omar R.",
    place: "Al Ain",
    palette: "clay" as const,
  },
  {
    quote:
      "My mother recognised the talli stitch immediately and then spent forty minutes on the phone with the studio. They did not seem to mind at all.",
    name: "Reem A.",
    place: "Sharjah",
    palette: "rose" as const,
  },
];

export function Testimonials() {
  return (
    <section className="relative bg-cream py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          align="center"
          eyebrow="word gets around"
          title="What people say afterwards"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <figure
              key={testimonial.name}
              className="relative flex flex-col rounded-[1.75rem] border-2 border-ink bg-sand p-8"
              style={{ transform: `rotate(${index === 1 ? 0 : index === 0 ? -1 : 1}deg)` }}
            >
              <span
                aria-hidden="true"
                className="font-[family-name:var(--font-display)] text-6xl leading-none text-clay"
              >
                &ldquo;
              </span>
              <blockquote className="-mt-4 text-base leading-relaxed">
                {testimonial.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t-2 border-dashed border-sand-deep pt-5">
                <span className="h-11 w-9 overflow-hidden arch border-2 border-ink">
                  <CraftArt
                    motif="bloom"
                    palette={testimonial.palette}
                    seed={testimonial.name}
                  />
                </span>
                <span>
                  <span className="block text-sm font-bold">
                    {testimonial.name}
                  </span>
                  <span className="block text-xs text-ink-faint">
                    {testimonial.place}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Stories */

export function StoriesPreview() {
  const items = latestStories(3);

  return (
    <section className="relative bg-cream-deep py-20 lg:py-24">
      <Sparkle className="absolute right-[6%] top-14 h-9 w-9 text-clay" />

      <div className="container-x">
        <SectionHeading
          eyebrow="from the majlis"
          title="Stories from the freej"
          intro="A marketplace is people. This is where they get to talk at length about wheels, notebooks and cabinets nobody is allowed to open."
          action={
            <ButtonLink href="/stories" variant="outline">
              All stories
            </ButtonLink>
          }
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {items.map((story) => (
            <StoryCard key={story.slug} story={story} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Seller CTA */

export function SellCta() {
  return (
    <section className="relative overflow-hidden bg-clay py-20 text-cream lg:py-24">
      <DottedRing className="absolute -left-16 -top-16 h-64 w-64 opacity-25" color="#fbf5ea" />
      <Starburst className="absolute right-[10%] bottom-12 h-14 w-14 text-saffron" />

      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="hand-label text-2xl text-saffron">
              is your family making something?
            </p>
            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Open a shop in the freej
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/80">
              No listing fees, no monthly cost, and a flat commission only when
              something sells. Bring your craft, your family and one honest story
              about where it came from.
            </p>

            <ol className="mt-9 grid gap-4 sm:grid-cols-3">
              {[
                ["01", "Tell us who you are"],
                ["02", "Write one story"],
                ["03", "List and start selling"],
              ].map(([step, label]) => (
                <li
                  key={step}
                  className="rounded-2xl border-2 border-cream/25 bg-cream/5 p-4"
                >
                  <span className="block font-[family-name:var(--font-display)] text-2xl font-semibold text-saffron">
                    {step}
                  </span>
                  <span className="mt-1 block text-sm">{label}</span>
                </li>
              ))}
            </ol>

            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="/sell" variant="cream" size="lg">
                Apply to sell
              </ButtonLink>
              <ButtonLink
                href="/sell#fees"
                size="lg"
                className="border-2 border-cream bg-transparent text-cream shadow-[0_6px_0_0_rgba(251,245,234,0.35)] hover:bg-cream hover:text-clay"
              >
                See the fees
              </ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="overflow-hidden arch border-2 border-cream bg-sand shadow-[10px_10px_0_0_rgba(43,33,24,0.35)]">
              <div className="aspect-[4/5] w-full">
                <CraftArt motif="lantern" palette="saffron" seed="sell-cta" />
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-2xl border-2 border-ink bg-cream px-5 py-3 text-ink shadow-[5px_5px_0_0_#2b2118]">
              <p className="text-xs font-bold uppercase tracking-[0.14em]">
                Commission
              </p>
              <p className="font-[family-name:var(--font-display)] text-3xl font-semibold text-clay">
                8%
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Workshops */

export function Workshops() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 lg:py-24">
      <Spiral className="absolute left-[5%] top-14 h-14 w-14 text-plum opacity-50" />
      <Sparkle className="absolute right-[7%] bottom-20 h-9 w-9 text-clay" />

      <div className="container-x relative">
        <SectionHeading
          eyebrow="come and make something"
          title="Learn the craft from the family"
          intro="The families teach as well as sell — it is how these crafts survived long enough to be sold at all. Small groups, in their own workshops."
          action={
            <ButtonLink href="/vendors" variant="outline">
              All families
            </ButtonLink>
          }
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {workshops.map((workshop) => (
            <article
              key={workshop.slug}
              className="group relative flex flex-col rounded-[2rem] border-2 border-ink bg-cream-deep p-6 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="flex items-start gap-5">
                {/* Blob mask — the organic counterpoint to the site's arches. */}
                <div className="h-24 w-24 shrink-0 overflow-hidden blob border-2 border-ink">
                  <CraftArt
                    motif={workshop.motif}
                    palette={workshop.palette}
                    seed={workshop.slug}
                  />
                </div>
                <div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink-faint">
                    {workshop.where} · {workshop.duration}
                  </p>
                  <h3 className="mt-1.5 text-xl leading-snug">
                    {workshop.title}
                  </h3>
                  <p className="hand-label mt-1 text-lg">
                    with {workshop.host}
                  </p>
                </div>
              </div>

              <p className="mt-5 flex-1 text-sm leading-relaxed text-ink-soft">
                {workshop.blurb}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-t-2 border-dashed border-sand-deep pt-5 text-xs">
                <div>
                  <dt className="font-bold uppercase tracking-[0.14em] text-ink-faint">
                    Seats
                  </dt>
                  <dd className="mt-0.5 font-semibold">{workshop.seats} max</dd>
                </div>
                <div>
                  <dt className="font-bold uppercase tracking-[0.14em] text-ink-faint">
                    Ages
                  </dt>
                  <dd className="mt-0.5 font-semibold">{workshop.ages}</dd>
                </div>
              </dl>

              <div className="mt-5 flex items-center justify-between">
                <span className="font-[family-name:var(--font-display)] text-2xl font-semibold">
                  {formatPrice(workshop.price)}
                </span>
                <Link
                  href={`/vendors/${workshop.vendorSlug}`}
                  className="text-xs font-bold uppercase tracking-[0.14em] text-clay underline decoration-2 underline-offset-4 after:absolute after:inset-0"
                >
                  Meet the host
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------ Community gallery */

const communityPosts = [
  { handle: "@umm_khalid_rak", motif: "pottery" as const, palette: "teal" as const },
  { handle: "@thesaduhouse", motif: "weave" as const, palette: "clay" as const },
  { handle: "@liwa.dates", motif: "grain" as const, palette: "saffron" as const },
  { handle: "@fatima.talli", motif: "bloom" as const, palette: "rose" as const },
  { handle: "@bilal.oud", motif: "lantern" as const, palette: "plum" as const },
  { handle: "@amal.makes", motif: "star" as const, palette: "palm" as const },
];

export function CommunityGallery() {
  return (
    <section className="relative overflow-hidden bg-sand py-20 lg:py-24">
      <SaduBand className="absolute inset-x-0 top-0 h-3" color="#c4562c" />
      <Squiggle className="absolute right-[8%] top-16 h-8 w-40 text-teal opacity-60" />

      <div className="container-x relative">
        <SectionHeading
          align="center"
          eyebrow="tag us and we will share it"
          title={
            <>
              <span className="marker">#MadeInTheFreej</span>
            </>
          }
          intro="What the families are making this week, and what turned up in your houses afterwards."
        />

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {communityPosts.map((post, index) => (
            <li key={post.handle}>
              <a
                href="#"
                className="group relative block overflow-hidden rounded-[1.25rem] border-2 border-ink bg-cream"
                style={{ rotate: `${index % 2 === 0 ? -1.5 : 1.5}deg` }}
              >
                <div className="aspect-square w-full transition-transform duration-500 group-hover:scale-110">
                  <CraftArt
                    motif={post.motif}
                    palette={post.palette}
                    seed={post.handle}
                  />
                </div>
                <span className="absolute inset-x-0 bottom-0 bg-ink/80 px-2 py-1.5 text-center text-[0.6rem] font-bold uppercase tracking-[0.1em] text-cream opacity-0 transition-opacity group-hover:opacity-100">
                  {post.handle}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Newsletter */

export function CommunityStrip() {
  return (
    <section className="bg-cream py-20 lg:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-ink bg-saffron-soft p-10 lg:p-14">
          <PalmFrond className="absolute -right-6 -top-6 h-56 w-40 text-saffron opacity-50" />

          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="hand-label text-2xl">stay on the street</p>
              <h2 className="mt-3 text-4xl leading-tight sm:text-5xl">
                One letter a month
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft">
                New families joining, what is coming out of the kilns, and the
                occasional recipe. Nothing else.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </div>
    </section>
  );
}
