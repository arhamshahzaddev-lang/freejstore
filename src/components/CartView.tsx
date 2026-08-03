"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { CraftArt } from "@/components/CraftArt";
import { Button, ButtonLink } from "@/components/ui";
import { Sparkle } from "@/components/Doodles";
import type { MotifKey, Palette } from "@/data/types";
import { formatLeadTime, formatPrice } from "@/lib/format";

const FREE_DELIVERY_AT = 250;
const FLAT_DELIVERY = 20;

export function CartView() {
  const { byVendor, count, subtotal, setQuantity, remove, clear } = useCart();

  if (count === 0) {
    return (
      <section className="bg-cream py-20 lg:py-28">
        <div className="container-x">
          <div className="mx-auto flex max-w-lg flex-col items-center gap-7 rounded-[2.5rem] border-2 border-dashed border-sand-deep py-20 text-center">
            <div className="h-32 w-28 overflow-hidden arch border-2 border-ink">
              <CraftArt motif="arch" palette="sand" seed="cart-empty" />
            </div>
            <div>
              <p className="hand-label text-2xl">Nothing in here yet</p>
              <p className="mt-3 max-w-sm px-8 text-sm leading-relaxed text-ink-soft">
                Every piece on Freejstore is made by a family we know by name.
                Go and meet a few of them.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <ButtonLink href="/shop">Browse the market</ButtonLink>
              <ButtonLink href="/vendors" variant="outline">
                Meet the families
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const delivery = subtotal >= FREE_DELIVERY_AT ? 0 : FLAT_DELIVERY;
  const remaining = Math.max(0, FREE_DELIVERY_AT - subtotal);
  // Parcels arrive when the slowest piece from each shop is finished.
  const longestWait = Math.max(
    ...byVendor.flatMap((g) => g.lines.map((l) => l.leadTimeDays)),
  );

  return (
    <section className="bg-cream py-16 lg:py-20">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div>
            {byVendor.map((group) => (
              <section
                key={group.vendorSlug}
                className="mb-8 rounded-[2rem] border-2 border-ink bg-cream-deep p-6 last:mb-0 sm:p-8"
              >
                <header className="mb-6 flex items-center justify-between gap-4 border-b-2 border-dashed border-sand-deep pb-5">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full bg-clay"
                    />
                    <Link
                      href={`/vendors/${group.vendorSlug}`}
                      className="text-sm font-bold uppercase tracking-[0.14em] transition-colors hover:text-clay"
                    >
                      {group.vendorName}
                    </Link>
                  </div>
                  <span className="text-xs text-ink-faint">
                    ships as one parcel
                  </span>
                </header>

                <ul className="space-y-7">
                  {group.lines.map((line) => (
                    <li
                      key={line.slug}
                      className="flex flex-col gap-5 sm:flex-row"
                    >
                      <Link
                        href={`/product/${line.slug}`}
                        className="h-36 w-28 shrink-0 overflow-hidden arch border-2 border-ink"
                      >
                        <CraftArt
                          motif={line.motif as MotifKey}
                          palette={line.palette as Palette}
                          seed={line.slug}
                        />
                      </Link>

                      <div className="flex flex-1 flex-col">
                        <Link
                          href={`/product/${line.slug}`}
                          className="font-[family-name:var(--font-display)] text-xl font-semibold leading-snug transition-colors hover:text-clay"
                        >
                          {line.name}
                        </Link>
                        <p className="mt-1 text-xs text-ink-faint">
                          {formatLeadTime(line.leadTimeDays)}
                        </p>
                        <p className="mt-1 text-sm text-ink-soft">
                          {formatPrice(line.price)} each
                        </p>

                        <div className="mt-auto flex flex-wrap items-center gap-5 pt-4">
                          <div className="flex items-center gap-1 rounded-full border-2 border-ink">
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(line.slug, line.quantity - 1)
                              }
                              className="flex h-9 w-9 items-center justify-center rounded-full font-bold transition-colors hover:bg-sand"
                              aria-label={`Decrease quantity of ${line.name}`}
                            >
                              −
                            </button>
                            <span className="w-7 text-center text-sm font-bold tabular-nums">
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setQuantity(line.slug, line.quantity + 1)
                              }
                              className="flex h-9 w-9 items-center justify-center rounded-full font-bold transition-colors hover:bg-sand"
                              aria-label={`Increase quantity of ${line.name}`}
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => remove(line.slug)}
                            className="text-xs font-bold uppercase tracking-[0.14em] text-ink-faint underline decoration-2 underline-offset-4 transition-colors hover:text-clay"
                          >
                            Remove
                          </button>

                          <span className="ml-auto font-[family-name:var(--font-display)] text-xl font-semibold">
                            {formatPrice(line.price * line.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <ButtonLink href="/shop" variant="ghost">
                ← Keep browsing
              </ButtonLink>
              <Button variant="ghost" onClick={clear}>
                Empty the basket
              </Button>
            </div>
          </div>

          {/* Summary */}
          <aside className="lg:sticky lg:top-40 lg:self-start">
            <div className="rounded-[2rem] border-2 border-ink bg-sand p-8">
              <h2 className="text-2xl">Order summary</h2>

              <dl className="mt-7 space-y-4 border-b-2 border-dashed border-sand-deep pb-6 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">
                    Subtotal ({count} {count === 1 ? "item" : "items"})
                  </dt>
                  <dd className="font-semibold">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Delivery</dt>
                  <dd className="font-semibold">
                    {delivery === 0 ? "Free" : formatPrice(delivery)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Families shipping</dt>
                  <dd className="font-semibold">{byVendor.length}</dd>
                </div>
              </dl>

              <div className="mt-6 flex items-baseline justify-between">
                <span className="text-sm font-bold uppercase tracking-[0.14em]">
                  Total
                </span>
                <span className="font-[family-name:var(--font-display)] text-3xl font-semibold">
                  {formatPrice(subtotal + delivery)}
                </span>
              </div>

              {remaining > 0 && (
                <p className="mt-5 rounded-2xl bg-saffron-soft px-4 py-3 text-center text-xs font-semibold">
                  {formatPrice(remaining)} more for free delivery
                </p>
              )}

              <p className="mt-5 flex items-start gap-2.5 rounded-2xl bg-cream px-4 py-3.5 text-xs leading-relaxed text-ink-soft">
                <Sparkle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clay" />
                <span>
                  Longest lead time in this basket:{" "}
                  <strong className="font-semibold">
                    {formatLeadTime(longestWait)}
                  </strong>
                  . Each family ships as soon as their own piece is finished, so
                  parcels may arrive on different days.
                </span>
              </p>

              <Button size="lg" className="mt-7 w-full" disabled>
                Checkout
              </Button>
              <p className="mt-3 text-center text-xs text-ink-faint">
                Checkout is not connected yet — this build is the storefront.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
