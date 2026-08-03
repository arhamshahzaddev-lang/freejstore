"use client";

import { useState } from "react";
import type { Product, Vendor } from "@/data/types";
import { useCart } from "@/components/CartProvider";
import { Button } from "@/components/ui";
import { formatPrice } from "@/lib/format";

const toLine = (product: Product, vendor: Vendor) => ({
  slug: product.slug,
  name: product.name,
  price: product.price,
  vendorSlug: vendor.slug,
  vendorName: vendor.name,
  motif: product.motif,
  palette: product.palette,
  leadTimeDays: product.leadTimeDays,
});

/** Compact add button that appears on hover over a product card. */
export function QuickAdd({
  product,
  vendor,
}: {
  product: Product;
  vendor: Vendor;
}) {
  const { add } = useCart();

  if (!product.inStock) {
    return (
      <span className="pointer-events-none inline-flex w-full items-center justify-center rounded-full bg-ink/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
        Sold out
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        add(toLine(product, vendor));
      }}
      className="w-full rounded-full bg-ink px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-cream transition-colors hover:bg-clay"
    >
      Add to basket
    </button>
  );
}

/** Full quantity + add control used on the product page. */
export function AddToCartPanel({
  product,
  vendor,
}: {
  product: Product;
  vendor: Vendor;
}) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="flex items-center gap-1 rounded-full border-2 border-ink bg-cream p-1">
        <button
          type="button"
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold transition-colors hover:bg-sand"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span
          className="w-8 text-center text-base font-bold tabular-nums"
          aria-live="polite"
        >
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => setQuantity((q) => Math.min(20, q + 1))}
          className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold transition-colors hover:bg-sand"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      <Button
        size="lg"
        className="flex-1"
        disabled={!product.inStock}
        onClick={() => add(toLine(product, vendor), quantity)}
      >
        {product.inStock
          ? `Add to basket · ${formatPrice(product.price * quantity)}`
          : "Sold out"}
      </Button>
    </div>
  );
}
