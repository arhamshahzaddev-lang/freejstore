import Link from "next/link";
import { CraftArt } from "@/components/CraftArt";
import { QuickAdd } from "@/components/AddToCart";
import { Rating, Tag } from "@/components/ui";
import type { ProductWithVendor } from "@/lib/catalog";
import { cx, formatLeadTime, formatPrice } from "@/lib/format";

export function ProductCard({
  product,
  className,
}: {
  product: ProductWithVendor;
  className?: string;
}) {
  const { vendor } = product;

  return (
    <article className={cx("group relative flex flex-col", className)}>
      <Link
        href={`/product/${product.slug}`}
        className="relative block overflow-hidden arch-soft bg-sand"
      >
        <div className="aspect-[4/5] w-full transition-transform duration-500 group-hover:scale-[1.04]">
          <CraftArt
            motif={product.motif}
            palette={product.palette}
            seed={product.slug}
          />
        </div>

        {/* Centred, because the arch's domed top clips the corners away. */}
        {product.badge && (
          <span className="absolute left-1/2 top-5 -translate-x-1/2 -rotate-2">
            <Tag tone={product.badge === "Bestseller" ? "clay" : "cream"}>
              {product.badge}
            </Tag>
          </span>
        )}

        {/* Quick-add slides up on hover, and is always visible on touch. */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 max-md:translate-y-0 max-md:opacity-100">
          <QuickAdd product={product} vendor={vendor} />
        </div>
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <Link
          href={`/vendors/${vendor.slug}`}
          className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-clay transition-colors hover:text-clay-deep"
        >
          {vendor.name}
        </Link>

        <h3 className="mt-1.5 text-lg leading-snug">
          <Link
            href={`/product/${product.slug}`}
            className="transition-colors hover:text-clay"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1 text-xs text-ink-faint">
          {formatLeadTime(product.leadTimeDays)}
        </p>

        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="flex items-baseline gap-2">
            <span className="text-lg font-bold">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-sm text-ink-faint line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </p>
          <Rating value={product.rating} />
        </div>
      </div>
    </article>
  );
}
