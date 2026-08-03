import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { ShopFilters } from "@/components/ShopFilters";
import { ButtonLink } from "@/components/ui";
import { CraftArt } from "@/components/CraftArt";
import {
  allProductsWithVendor,
  categoryBySlug,
  vendorEmirates,
} from "@/lib/catalog";
import type { ProductWithVendor } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Shop the market",
  description:
    "Browse handmade goods from families across the UAE and GCC — pottery, Sadu weaving, oud and bakhoor, pantry, calligraphy, toys and coastal pieces.",
};

type SearchParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

function applyFilters(
  products: ProductWithVendor[],
  params: SearchParams,
): ProductWithVendor[] {
  const category = first(params.category);
  const emirate = first(params.emirate);
  const madeToOrder = first(params.madeToOrder) === "1";
  const query = first(params.q)?.toLowerCase().trim();
  const sort = first(params.sort) ?? "featured";

  let result = products;

  if (category) result = result.filter((p) => p.categorySlug === category);
  if (emirate) result = result.filter((p) => p.madeIn === emirate);
  if (madeToOrder) result = result.filter((p) => p.leadTimeDays >= 12);

  if (query) {
    result = result.filter((product) =>
      [
        product.name,
        product.blurb,
        product.vendor.name,
        product.vendor.craft,
        product.madeIn,
        ...product.tags,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }

  const sorted = [...result];
  switch (sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case "new":
      sorted.sort(
        (a, b) => Number(b.badge === "New") - Number(a.badge === "New"),
      );
      break;
    default:
      sorted.sort(
        (a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount,
      );
  }
  return sorted;
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const category = first(params.category);
  const activeCategory = category ? categoryBySlug(category) : undefined;
  const results = applyFilters(allProductsWithVendor(), params);

  return (
    <>
      <PageHeader
        eyebrow={activeCategory ? activeCategory.arabic : "the whole street"}
        title={activeCategory ? activeCategory.name : "Shop the market"}
        intro={
          activeCategory
            ? activeCategory.tagline
            : "Everything on Freejstore is made, grown or blended by a family. Filter by craft, by emirate, or by whether you are willing to wait for it."
        }
        crumbs={[{ href: "/shop", label: "Shop" }]}
      />

      <section className="bg-cream py-14 lg:py-20">
        <div className="container-x">
          <Suspense fallback={<div className="h-64" aria-hidden="true" />}>
            <ShopFilters
              emirates={vendorEmirates()}
              resultCount={results.length}
            />
          </Suspense>

          {results.length === 0 ? (
            <div className="mt-16 flex flex-col items-center gap-6 rounded-[2rem] border-2 border-dashed border-sand-deep py-20 text-center">
              <div className="h-28 w-24 overflow-hidden arch border-2 border-ink">
                <CraftArt motif="arch" palette="sand" seed="empty-shop" />
              </div>
              <div>
                <p className="hand-label text-2xl">Nothing down this alley</p>
                <p className="mt-2 max-w-sm text-sm text-ink-soft">
                  Try widening the filters, or have a look at what the whole
                  market is offering today.
                </p>
              </div>
              <ButtonLink href="/shop">Reset filters</ButtonLink>
            </div>
          ) : (
            <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
              {results.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
