import { categories, categoryBySlug } from "@/data/categories";
import { products, productBySlug } from "@/data/products";
import { stories, storyBySlug } from "@/data/stories";
import { vendors, vendorBySlug } from "@/data/vendors";
import type { Product, Story, Vendor } from "@/data/types";

/**
 * The read layer for the storefront.
 *
 * Every page goes through these functions rather than importing the raw
 * arrays, so the static catalogue can be replaced with a CMS or commerce API
 * without touching a single component.
 */

export { categories, products, stories, vendors };
export { categoryBySlug, productBySlug, storyBySlug, vendorBySlug };

export function getProduct(slug: string) {
  const product = productBySlug(slug);
  if (!product) return null;
  return {
    ...product,
    vendor: vendorBySlug(product.vendorSlug)!,
    category: categoryBySlug(product.categorySlug)!,
  };
}

export type ProductWithRelations = NonNullable<ReturnType<typeof getProduct>>;

export function withVendor(product: Product) {
  return { ...product, vendor: vendorBySlug(product.vendorSlug)! };
}

export type ProductWithVendor = ReturnType<typeof withVendor>;

export function allProductsWithVendor(): ProductWithVendor[] {
  return products.map(withVendor);
}

export function productsByVendor(vendorSlug: string): ProductWithVendor[] {
  return products.filter((p) => p.vendorSlug === vendorSlug).map(withVendor);
}

export function productsByCategory(categorySlug: string): ProductWithVendor[] {
  return products.filter((p) => p.categorySlug === categorySlug).map(withVendor);
}

export function featuredProducts(limit = 8): ProductWithVendor[] {
  return [...products]
    .sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount)
    .slice(0, limit)
    .map(withVendor);
}

export function newArrivals(limit = 4): ProductWithVendor[] {
  return products
    .filter((p) => p.badge === "New" || p.badge === "Limited")
    .slice(0, limit)
    .map(withVendor);
}

export function madeToOrder(limit = 4): ProductWithVendor[] {
  return products
    .filter((p) => p.leadTimeDays >= 12)
    .sort((a, b) => b.leadTimeDays - a.leadTimeDays)
    .slice(0, limit)
    .map(withVendor);
}

export function relatedProducts(
  product: Product,
  limit = 4,
): ProductWithVendor[] {
  const sameVendor = products.filter(
    (p) => p.vendorSlug === product.vendorSlug && p.slug !== product.slug,
  );
  const sameCategory = products.filter(
    (p) =>
      p.categorySlug === product.categorySlug &&
      p.slug !== product.slug &&
      p.vendorSlug !== product.vendorSlug,
  );
  const seen = new Set<string>();
  return [...sameVendor, ...sameCategory]
    .filter((p) => (seen.has(p.slug) ? false : (seen.add(p.slug), true)))
    .slice(0, limit)
    .map(withVendor);
}

export function featuredVendors(limit = 4): Vendor[] {
  return [...vendors]
    .sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount)
    .slice(0, limit);
}

export function storiesByVendor(vendorSlug: string): Story[] {
  return stories.filter((s) => s.vendorSlug === vendorSlug);
}

export function latestStories(limit = 3): Story[] {
  return [...stories]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}

/** Distinct emirates present in the vendor roster, for filter controls. */
export function vendorEmirates(): string[] {
  return [...new Set(vendors.map((v) => v.emirate))].sort();
}

export function priceRange() {
  const prices = products.map((p) => p.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}
