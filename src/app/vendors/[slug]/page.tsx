import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CraftArt } from "@/components/CraftArt";
import { ProductCard } from "@/components/ProductCard";
import { StoryCard } from "@/components/StoryCard";
import { ButtonLink, Rating, SectionHeading, Tag } from "@/components/ui";
import { PalmFrond, SaduBand, Sparkle, Starburst } from "@/components/Doodles";
import {
  productsByVendor,
  storiesByVendor,
  vendorBySlug,
  vendors,
} from "@/lib/catalog";

export function generateStaticParams() {
  return vendors.map((vendor) => ({ slug: vendor.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vendor = vendorBySlug(slug);
  if (!vendor) return { title: "Not found" };
  return {
    title: `${vendor.name} — ${vendor.family}`,
    description: vendor.tagline,
  };
}

export default async function VendorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vendor = vendorBySlug(slug);
  if (!vendor) notFound();

  const items = productsByVendor(vendor.slug);
  const vendorStories = storiesByVendor(vendor.slug);

  return (
    <>
      {/* Shop banner */}
      <section className="relative overflow-hidden bg-cream-deep py-12 lg:py-16">
        <PalmFrond className="absolute -right-6 top-0 h-64 w-44 text-palm opacity-20" />
        <Starburst className="absolute left-[6%] bottom-10 h-12 w-12 text-saffron" />

        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
              <li>
                <Link href="/" className="hover:text-clay">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="opacity-40">
                /
              </li>
              <li>
                <Link href="/vendors" className="hover:text-clay">
                  Our families
                </Link>
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
            <div className="mx-auto w-full max-w-xs">
              <div className="overflow-hidden arch border-2 border-ink bg-sand shadow-[10px_10px_0_0_#2b2118]">
                <div className="aspect-[4/5] w-full">
                  <CraftArt
                    motif={vendor.motif}
                    palette={vendor.palette}
                    seed={vendor.slug}
                  />
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink-faint">
                {vendor.craft} · {vendor.emirate} · since {vendor.established}
              </p>

              <h1 className="mt-3 text-5xl leading-tight lg:text-6xl">
                {vendor.name}
              </h1>

              <p className="hand-label mt-2 text-2xl">{vendor.family}</p>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                {vendor.tagline}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-6">
                <Rating value={vendor.rating} count={vendor.reviewCount} />
                <span className="text-sm font-semibold text-ink-soft">
                  {items.length} pieces listed
                </span>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2">
                {vendor.values.map((value) => (
                  <li key={value}>
                    <Tag tone="cream">{value}</Tag>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-4">
                <ButtonLink href="#pieces">Shop the collection</ButtonLink>
                <ButtonLink href="#story" variant="outline">
                  Read their story
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story + meet the family */}
      <section id="story" className="scroll-mt-32 bg-cream py-16 lg:py-20">
        <div className="container-x">
          <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="hand-label -rotate-2 text-2xl">how it started</p>
              <h2 className="mt-2 text-4xl">The story</h2>

              <div className="mt-7 space-y-5">
                {vendor.story.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-relaxed text-ink-soft"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                {[
                  ["Established", vendor.established.toString()],
                  ["Based in", vendor.emirate],
                  ["Craft", vendor.craft],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-2xl border-2 border-ink bg-sand p-5"
                  >
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-ink-faint">
                      {label}
                    </p>
                    <p className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-semibold leading-tight">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Family Q&A — the participation piece the brief asks for */}
            <aside className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-ink p-8 text-cream">
              <SaduBand className="absolute inset-x-0 top-0 h-3" color="#e9a93c" />
              <Sparkle className="absolute right-6 top-8 h-7 w-7 text-saffron" />

              <p className="hand-label mt-3 text-2xl text-saffron">
                meet the family
              </p>
              <h3 className="mt-2 text-2xl">Three quick questions</h3>

              <dl className="mt-7 space-y-6">
                {vendor.meetTheFamily.map((item) => (
                  <div key={item.question}>
                    <dt className="text-sm font-bold text-saffron">
                      {item.question}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-cream/75">
                      {item.answer}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-8 border-t border-cream/20 pt-5 text-xs leading-relaxed text-cream/50">
                Every family on Freejstore answers these before their first
                listing goes live.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* Their catalogue */}
      <section id="pieces" className="scroll-mt-32 bg-cream-deep py-16 lg:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="everything they make"
            title={`From ${vendor.name}`}
            action={
              <ButtonLink href="/shop" variant="outline">
                Shop the whole market
              </ButtonLink>
            }
          />

          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
            {items.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {vendorStories.length > 0 && (
        <section className="bg-cream py-16 lg:py-20">
          <div className="container-x">
            <SectionHeading
              eyebrow="in their own words"
              title="Stories from this family"
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {vendorStories.map((story) => (
                <StoryCard key={story.slug} story={story} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
