"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/components/CartProvider";
import { CraftArt } from "@/components/CraftArt";
import { ButtonLink } from "@/components/ui";
import type { MotifKey, Palette } from "@/data/types";
import { formatLeadTime, formatPrice } from "@/lib/format";

const FREE_DELIVERY_AT = 250;

export function CartDrawer() {
  const { isOpen, close, byVendor, count, subtotal, remove, setQuantity } =
    useCart();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.focus();
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close]);

  if (!isOpen) return null;

  const remaining = Math.max(0, FREE_DELIVERY_AT - subtotal);

  return (
    <div className="fixed inset-0 z-[60]">
      <button
        type="button"
        onClick={close}
        aria-label="Close basket"
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
      />

      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Your basket"
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l-2 border-ink bg-cream outline-none"
      >
        <div className="flex items-center justify-between border-b-2 border-ink px-6 py-5">
          <h2 className="text-2xl">
            Your basket{" "}
            <span className="text-base font-[family-name:var(--font-sans)] font-semibold text-ink-faint">
              ({count})
            </span>
          </h2>
          <button
            type="button"
            onClick={close}
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink transition-colors hover:bg-sand"
            aria-label="Close basket"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
              <path
                d="M2 2l12 12M14 2 2 14"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {count === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <div className="h-28 w-24 overflow-hidden arch border-2 border-ink">
              <CraftArt motif="arch" palette="sand" seed="empty-basket" />
            </div>
            <p className="hand-label text-2xl">Nothing in here yet</p>
            <p className="text-sm text-ink-soft">
              Every piece is made by a family we know by name. Go and meet a few.
            </p>
            <ButtonLink href="/shop" onClick={close}>
              Browse the market
            </ButtonLink>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {/* Grouped by seller — a multivendor basket is several baskets. */}
              {byVendor.map((group) => (
                <section key={group.vendorSlug} className="mb-7 last:mb-0">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-clay" />
                    <Link
                      href={`/vendors/${group.vendorSlug}`}
                      onClick={close}
                      className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-clay hover:underline"
                    >
                      {group.vendorName}
                    </Link>
                  </div>

                  <ul className="space-y-4">
                    {group.lines.map((line) => (
                      <li key={line.slug} className="flex gap-4">
                        <Link
                          href={`/product/${line.slug}`}
                          onClick={close}
                          className="h-24 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-ink"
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
                            onClick={close}
                            className="text-sm font-semibold leading-snug hover:text-clay"
                          >
                            {line.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-ink-faint">
                            {formatLeadTime(line.leadTimeDays)}
                          </p>

                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center gap-1 rounded-full border-2 border-sand-deep">
                              <button
                                type="button"
                                onClick={() =>
                                  setQuantity(line.slug, line.quantity - 1)
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold hover:bg-sand"
                                aria-label={`Decrease quantity of ${line.name}`}
                              >
                                −
                              </button>
                              <span className="w-5 text-center text-xs font-bold tabular-nums">
                                {line.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setQuantity(line.slug, line.quantity + 1)
                                }
                                className="flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold hover:bg-sand"
                                aria-label={`Increase quantity of ${line.name}`}
                              >
                                +
                              </button>
                            </div>
                            <span className="text-sm font-bold">
                              {formatPrice(line.price * line.quantity)}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => remove(line.slug)}
                          className="self-start text-ink-faint transition-colors hover:text-clay"
                          aria-label={`Remove ${line.name}`}
                        >
                          <svg
                            viewBox="0 0 16 16"
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          >
                            <path
                              d="M2 2l12 12M14 2 2 14"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                            />
                          </svg>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <div className="border-t-2 border-ink px-6 py-5">
              {remaining > 0 ? (
                <p className="mb-3 rounded-2xl bg-saffron-soft px-4 py-2.5 text-center text-xs font-semibold">
                  {formatPrice(remaining)} more for free delivery
                </p>
              ) : (
                <p className="mb-3 rounded-2xl bg-palm-soft px-4 py-2.5 text-center text-xs font-semibold text-palm">
                  Free delivery unlocked
                </p>
              )}

              <div className="mb-4 flex items-baseline justify-between">
                <span className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">
                  Subtotal
                </span>
                <span className="text-2xl font-bold">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <p className="mb-4 text-xs leading-relaxed text-ink-faint">
                {byVendor.length > 1
                  ? `Your basket spans ${byVendor.length} families — each ships separately, so parcels may arrive on different days.`
                  : "Shipping and taxes are calculated at checkout."}
              </p>

              <ButtonLink
                href="/cart"
                onClick={close}
                size="lg"
                className="w-full"
              >
                View basket
              </ButtonLink>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
