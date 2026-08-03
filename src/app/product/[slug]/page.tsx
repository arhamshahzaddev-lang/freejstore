import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AddToCartPanel } from "@/components/AddToCart";
import { CraftArt } from "@/components/CraftArt";
import { ProductCard } from "@/components/ProductCard";
import { ButtonLink, Rating, SectionHeading, Tag } from "@/components/ui";
import { SaduBand, Sparkle, Squiggle } from "@/components/Doodles";
import { getProduct, products, relatedProducts } from "@/lib/catalog";
import { formatLeadTime, formatPrice } from "@/lib/format";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Not found" };
  return {
    title: product.name,
    description: product.blurb,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const { vendor, category } = product;
  const related = relatedProducts(product);

  return (
    <>
      <section className="bg-cream-deep py-10 lg:py-14">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
              <li>
                <Link href="/" className="hover:text-clay">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="opacity-40">
                /
              </li>
              <li>
                <Link href="/shop" className="hover:text-clay">
                  Shop
                </Link>
              </li>
              <li aria-hidden="true" className="opacity-40">
                /
              </li>
              <li>
                <Link
                  href={`/shop?category=${category.slug}`}
                  className="hover:text-clay"
                >
                  {category.name}
                </Link>
              </li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Gallery — one large arch plus three motif variations */}
            <div>
              <div className="relative overflow-hidden arch border-2 border-ink bg-sand shadow-[10px_10px_0_0_#2b2118]">
                <div className="aspect-[4/5] w-full">
                  <CraftArt
                    motif={product.motif}
                    palette={product.palette}
                    seed={product.slug}
                  />
                </div>
                {product.badge && (
                  <span className="absolute left-1/2 top-6 -translate-x-1/2 -rotate-2">
                    <Tag tone="clay">{product.badge}</Tag>
                  </span>
                )}
              </div>

              {/* Stand-in gallery: the same piece re-drawn in sibling palettes
                  so the strip reads as several shots rather than one repeated. */}
              <div className="mt-5 grid grid-cols-3 gap-4">
                {["detail", "in-use", "packaging"].map((view, index) => (
                  <div
                    key={view}
                    className="overflow-hidden rounded-2xl border-2 border-ink bg-sand"
                  >
                    <div className="aspect-square w-full">
                      <CraftArt
                        motif={product.motif}
                        palette={
                          index === 1 ? product.category.palette : product.palette
                        }
                        seed={`${product.slug}-${view}-${index}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Link
                href={`/vendors/${vendor.slug}`}
                className="inline-flex items-center gap-3 rounded-full border-2 border-ink bg-cream py-1.5 pl-1.5 pr-5 transition-colors hover:bg-sand"
              >
                <span className="h-9 w-8 overflow-hidden arch">
                  <CraftArt
                    motif={vendor.motif}
                    palette={vendor.palette}
                    seed={vendor.slug}
                  />
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.14em]">
                  {vendor.name}
                </span>
              </Link>

              <h1 className="mt-6 text-4xl leading-tight sm:text-5xl">
                {product.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-5">
                <Rating value={product.rating} count={product.reviewCount} />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
                  Made in {product.madeIn}
                </span>
              </div>

              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                {product.blurb}
              </p>

              <div className="mt-8 flex items-baseline gap-4">
                <span className="font-[family-name:var(--font-display)] text-4xl font-semibold">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && (
                  <>
                    <span className="text-xl text-ink-faint line-through">
                      {formatPrice(product.compareAtPrice)}
                    </span>
                    <Tag tone="palm">
                      Save {formatPrice(product.compareAtPrice - product.price)}
                    </Tag>
                  </>
                )}
              </div>

              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-saffron-soft px-4 py-2 text-sm font-semibold">
                <Sparkle className="h-3.5 w-3.5 text-clay" />
                {formatLeadTime(product.leadTimeDays)}
              </p>

              <div className="mt-8">
                <AddToCartPanel product={product} vendor={vendor} />
              </div>

              <ul className="mt-8 grid gap-3 border-t-2 border-dashed border-sand-deep pt-7 sm:grid-cols-2">
                {[
                  "Free delivery over AED 250",
                  "Ships direct from the maker",
                  "14-day returns on ready-made pieces",
                  "Gift note written by hand",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink-soft"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Description, spec table and the maker's own words */}
      <section className="bg-cream py-16 lg:py-20">
        <div className="container-x">
          <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="text-3xl">About this piece</h2>
              <div className="mt-6 space-y-4">
                {product.description.map((paragraph, index) => (
                  <p key={index} className="text-base leading-relaxed text-ink-soft">
                    {paragraph}
                  </p>
                ))}
              </div>

              <Squiggle className="mt-10 h-8 w-44 text-rose" />

              <h3 className="mt-10 text-2xl">The details</h3>
              <dl className="mt-5 divide-y-2 divide-dashed divide-sand-deep border-y-2 border-dashed border-sand-deep">
                {product.details.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex flex-wrap gap-x-6 gap-y-1 py-4"
                  >
                    <dt className="w-40 text-xs font-bold uppercase tracking-[0.14em] text-ink-faint">
                      {detail.label}
                    </dt>
                    <dd className="flex-1 text-sm">{detail.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/shop?q=${encodeURIComponent(tag)}`}
                    className="rounded-full border-2 border-sand-deep px-4 py-1.5 text-xs font-semibold transition-colors hover:border-ink"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>

            {/* Maker panel — the storytelling hook on every product page */}
            <aside className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-sand p-8">
              <SaduBand className="absolute inset-x-0 top-0 h-3 text-clay" color="#c4562c" />

              <p className="hand-label mt-3 text-2xl">who made this</p>
              <h3 className="mt-2 text-2xl">{vendor.name}</h3>
              <p className="text-sm font-semibold text-ink-soft">
                {vendor.family} · {vendor.emirate}
              </p>

              <div className="mt-6 overflow-hidden arch border-2 border-ink">
                <div className="aspect-[4/3] w-full">
                  <CraftArt
                    motif={vendor.motif}
                    palette={vendor.palette}
                    seed={`${vendor.slug}-maker`}
                  />
                </div>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-ink-soft">
                {vendor.story[0]}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {vendor.values.map((value) => (
                  <li key={value}>
                    <Tag tone="cream">{value}</Tag>
                  </li>
                ))}
              </ul>

              <ButtonLink
                href={`/vendors/${vendor.slug}`}
                className="mt-7 w-full"
              >
                Visit the shop
              </ButtonLink>
            </aside>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-cream-deep py-16 lg:py-20">
          <div className="container-x">
            <SectionHeading
              eyebrow="you might also like"
              title="From the same street"
              action={
                <ButtonLink href="/shop" variant="outline">
                  Shop everything
                </ButtonLink>
              }
            />
            <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
