import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CraftArt } from "@/components/CraftArt";
import { ProductCard } from "@/components/ProductCard";
import { StoryCard } from "@/components/StoryCard";
import { ButtonLink, SectionHeading, Tag } from "@/components/ui";
import { Squiggle } from "@/components/Doodles";
import {
  productsByVendor,
  stories,
  storyBySlug,
  vendorBySlug,
} from "@/lib/catalog";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = storyBySlug(slug);
  if (!story) return { title: "Not found" };
  return { title: story.title, description: story.excerpt };
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = storyBySlug(slug);
  if (!story) notFound();

  const vendor = story.vendorSlug ? vendorBySlug(story.vendorSlug) : undefined;
  const vendorPieces = vendor ? productsByVendor(vendor.slug).slice(0, 4) : [];
  const more = stories.filter((s) => s.slug !== story.slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="bg-cream-deep py-12 lg:py-16">
          <div className="container-x">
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
                  <Link href="/stories" className="hover:text-clay">
                    Stories
                  </Link>
                </li>
              </ol>
            </nav>

            <div className="mx-auto max-w-3xl">
              <Tag tone="clay">{story.category}</Tag>
              <h1 className="mt-5 text-4xl leading-tight sm:text-5xl lg:text-6xl">
                {story.title}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                {story.excerpt}
              </p>
              <p className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-ink-faint">
                {story.author} · {formatDate(story.date)} · {story.readMinutes}{" "}
                min read
              </p>
            </div>

            <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-[2rem] border-2 border-ink bg-sand shadow-[10px_10px_0_0_#2b2118]">
              <div className="aspect-[16/9] w-full">
                <CraftArt
                  motif={story.motif}
                  palette={story.palette}
                  seed={story.slug}
                />
              </div>
            </div>
          </div>
        </header>

        <div className="bg-cream py-16 lg:py-20">
          <div className="container-x">
            <div className="mx-auto max-w-3xl">
              {story.body.map((section, index) => (
                <section key={index} className="mb-10 last:mb-0">
                  {section.heading && (
                    <h2 className="mb-4 mt-12 text-3xl first:mt-0">
                      {section.heading}
                    </h2>
                  )}
                  {section.paragraphs.map((paragraph, pIndex) => (
                    <p
                      key={pIndex}
                      className="mb-5 text-lg leading-[1.75] text-ink-soft last:mb-0"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}

              <Squiggle className="mx-auto mt-14 h-8 w-48 text-rose" />

              <p className="hand-label mt-8 text-center text-2xl">
                — {story.author}
              </p>
            </div>

            {vendor && (
              <aside className="mx-auto mt-16 max-w-3xl overflow-hidden rounded-[2rem] border-2 border-ink bg-sand p-8 lg:p-10">
                <div className="flex flex-col gap-7 sm:flex-row sm:items-center">
                  <div className="w-32 shrink-0 overflow-hidden arch border-2 border-ink">
                    <div className="aspect-[3/4] w-full">
                      <CraftArt
                        motif={vendor.motif}
                        palette={vendor.palette}
                        seed={`${vendor.slug}-story`}
                      />
                    </div>
                  </div>
                  <div>
                    <p className="hand-label text-xl">shop this family</p>
                    <h2 className="mt-1 text-2xl">{vendor.name}</h2>
                    <p className="text-sm font-semibold text-ink-soft">
                      {vendor.family} · {vendor.emirate}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      {vendor.tagline}
                    </p>
                    <ButtonLink
                      href={`/vendors/${vendor.slug}`}
                      size="sm"
                      className="mt-5"
                    >
                      Visit the shop
                    </ButtonLink>
                  </div>
                </div>
              </aside>
            )}
          </div>
        </div>
      </article>

      {vendorPieces.length > 0 && (
        <section className="bg-cream-deep py-16 lg:py-20">
          <div className="container-x">
            <SectionHeading
              eyebrow="what they make"
              title={`Pieces from ${vendor!.name}`}
            />
            <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
              {vendorPieces.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="keep reading"
            title="More from the freej"
            action={
              <ButtonLink href="/stories" variant="outline">
                All stories
              </ButtonLink>
            }
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {more.map((item) => (
              <StoryCard key={item.slug} story={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
