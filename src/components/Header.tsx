"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { categories } from "@/data/categories";
import { cx } from "@/lib/format";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/vendors", label: "Our families" },
  { href: "/stories", label: "Stories" },
  { href: "/about", label: "About" },
  { href: "/sell", label: "Sell with us" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, open } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const shopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setShopOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the shop dropdown on an outside click or Escape.
  useEffect(() => {
    if (!shopOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!shopRef.current?.contains(event.target as Node)) setShopOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShopOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [shopOpen]);

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50">
      <AnnouncementBar />

      <div
        className={cx(
          "border-b-2 border-ink bg-cream transition-shadow duration-300",
          scrolled && "shadow-[0_6px_0_0_rgba(43,33,24,0.08)]",
        )}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <div ref={shopRef} className="relative">
              <button
                type="button"
                onClick={() => setShopOpen((v) => !v)}
                aria-expanded={shopOpen}
                className={cx(
                  "flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:bg-sand",
                  pathname.startsWith("/shop") && "bg-sand",
                )}
              >
                Shop
                <svg
                  viewBox="0 0 12 8"
                  className={cx(
                    "h-2 w-3 transition-transform",
                    shopOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                >
                  <path
                    d="M1 1l5 5 5-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              {shopOpen && (
                <div className="absolute left-0 top-full mt-3 w-[30rem] rounded-3xl border-2 border-ink bg-cream p-3 shadow-[0_10px_0_0_rgba(43,33,24,0.12)]">
                  <div className="grid grid-cols-2 gap-1">
                    {categories.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/shop?category=${category.slug}`}
                        className="rounded-2xl px-4 py-2.5 transition-colors hover:bg-sand"
                      >
                        <span className="block text-sm font-semibold">
                          {category.name}
                        </span>
                        <span
                          className="block text-xs text-ink-faint"
                          lang="ar"
                          dir="rtl"
                        >
                          {category.arabic}
                        </span>
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/shop"
                    className="mt-2 block rounded-2xl bg-ink px-4 py-3 text-center text-xs font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:bg-clay"
                  >
                    Browse everything
                  </Link>
                </div>
              )}
            </div>

            {nav.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cx(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:bg-sand",
                  pathname.startsWith(item.href) && "bg-sand",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <form
              onSubmit={submitSearch}
              role="search"
              className="hidden xl:block"
            >
              <label className="sr-only" htmlFor="site-search">
                Search the marketplace
              </label>
              <div className="flex items-center gap-2 rounded-full border-2 border-ink bg-white/60 px-4 py-2">
                <SearchIcon />
                <input
                  id="site-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search makers & goods"
                  className="w-44 bg-transparent text-sm outline-none placeholder:text-ink-faint"
                />
              </div>
            </form>

            <button
              type="button"
              onClick={open}
              className="relative flex h-11 items-center gap-2 rounded-full bg-ink px-4 text-cream transition-colors hover:bg-clay"
              aria-label={`Open basket, ${count} item${count === 1 ? "" : "s"}`}
            >
              <BasketIcon />
              <span className="text-sm font-bold tabular-nums">{count}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink lg:hidden"
              aria-expanded={mobileOpen}
              aria-label="Toggle menu"
            >
              <span className="relative block h-3 w-5">
                <span
                  className={cx(
                    "absolute left-0 block h-0.5 w-5 bg-ink transition-transform",
                    mobileOpen ? "top-1.5 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cx(
                    "absolute bottom-0 left-0 block h-0.5 w-5 bg-ink transition-transform",
                    mobileOpen ? "bottom-1.5 -rotate-45" : "",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b-2 border-ink bg-cream lg:hidden">
          <div className="container-x space-y-1 py-4">
            <form onSubmit={submitSearch} role="search" className="mb-3">
              <label className="sr-only" htmlFor="mobile-search">
                Search the marketplace
              </label>
              <div className="flex items-center gap-2 rounded-full border-2 border-ink px-4 py-2.5">
                <SearchIcon />
                <input
                  id="mobile-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search makers & goods"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-ink-faint"
                />
              </div>
            </form>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-2xl px-4 py-3 text-base font-semibold transition-colors hover:bg-sand"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function AnnouncementBar() {
  const messages = [
    "Made by families across the UAE & GCC",
    "Free delivery over AED 250",
    "Every maker is named — no anonymous listings",
    "Made-to-order lead times shown up front",
  ];
  // Duplicated once so the marquee can loop seamlessly at -50%.
  const track = [...messages, ...messages];

  return (
    <div className="overflow-hidden border-b-2 border-ink bg-clay py-2 text-cream">
      <div className="flex w-max animate-[marquee_34s_linear_infinite] gap-10 pr-10">
        {track.map((message, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-10 text-[0.7rem] font-bold uppercase tracking-[0.2em]"
          >
            {message}
            <svg viewBox="0 0 48 48" className="h-3 w-3" aria-hidden="true">
              <path
                d="M24 2c1.8 12.4 7.8 18.4 20.2 20.2C31.8 24 25.8 30 24 42.4 22.2 30 16.2 24 3.8 22.2 16.2 20.4 22.2 14.4 24 2Z"
                fill="currentColor"
              />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 44 44" className="h-10 w-10" aria-hidden="true">
        <rect width="44" height="44" rx="14" fill="#c4562c" />
        <path
          d="M13 33V21a9 9 0 0 1 18 0v12"
          stroke="#fbf5ea"
          strokeWidth="3.2"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M9 33h26" stroke="#fbf5ea" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="22" cy="22" r="3" fill="#e9a93c" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight">
          Freejstore
        </span>
        <span className="text-[0.6rem] font-bold uppercase tracking-[0.22em] text-ink-faint">
          Neighbourhood made
        </span>
      </span>
    </span>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" aria-hidden="true">
      <circle
        cx="9"
        cy="9"
        r="6"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M13.5 13.5 18 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BasketIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M4 8h16l-1.6 11.2a2 2 0 0 1-2 1.8H7.6a2 2 0 0 1-2-1.8Z"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 8V6a3.5 3.5 0 1 1 7 0v2"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
