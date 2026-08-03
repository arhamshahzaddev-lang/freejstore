import Link from "next/link";
import { categories } from "@/data/categories";
import { PalmFrond, SaduBand, Sparkle } from "@/components/Doodles";
import { NewsletterForm } from "@/components/NewsletterForm";

const columns = [
  {
    title: "The market",
    links: [
      { href: "/shop", label: "Everything" },
      { href: "/vendors", label: "Our families" },
      { href: "/stories", label: "Stories" },
      { href: "/shop?sort=new", label: "Just arrived" },
      { href: "/shop?madeToOrder=1", label: "Made to order" },
    ],
  },
  {
    title: "Join us",
    links: [
      { href: "/sell", label: "Sell with us" },
      { href: "/sell#how", label: "How it works" },
      { href: "/sell#fees", label: "What it costs" },
      { href: "/about", label: "Our story" },
      { href: "/contact", label: "Talk to a human" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/contact#delivery", label: "Delivery & lead times" },
      { href: "/contact#returns", label: "Returns" },
      { href: "/contact#care", label: "Caring for handmade" },
      { href: "/contact#faq", label: "Questions" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t-2 border-ink bg-ink text-cream">
      <SaduBand className="h-3 w-full text-saffron" color="#e9a93c" />

      <PalmFrond
        className="pointer-events-none absolute -left-6 top-24 h-56 w-40 opacity-[0.07]"
        color="#fbf5ea"
      />
      <Sparkle className="pointer-events-none absolute right-16 top-16 h-10 w-10 text-saffron opacity-40" />

      <div className="container-x relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <p className="font-[family-name:var(--font-display)] text-3xl font-semibold">
              Freejstore
            </p>
            <p className="hand-label mt-2 text-2xl text-saffron">
              made by our neighbours
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
              A family-run marketplace for makers across the UAE and the wider
              Gulf. Every listing carries a name, a family and an honest lead
              time.
            </p>

            <div className="mt-6 flex gap-2.5">
              {["Instagram", "TikTok", "WhatsApp"].map((label) => (
                <a
                  key={label}
                  href="#"
                  className="rounded-full border border-cream/25 px-4 py-2 text-[0.65rem] font-bold uppercase tracking-[0.14em] transition-colors hover:border-saffron hover:text-saffron"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-lg text-saffron">{column.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream/70 transition-colors hover:text-cream"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-[2rem] border-2 border-cream/20 bg-cream/5 p-8 md:p-10">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="text-3xl">One letter a month. That is all.</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">
                New families joining the freej, what is coming out of the kilns,
                and the odd recipe. No countdown timers, no daily nonsense.
              </p>
            </div>
            <NewsletterForm variant="dark" />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-cream/15 pt-8 text-xs text-cream/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Freejstore. Built for families, by a
            family.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/contact" className="transition-colors hover:text-cream">
              Privacy
            </Link>
            <Link href="/contact" className="transition-colors hover:text-cream">
              Terms
            </Link>
            <Link href="/sell" className="transition-colors hover:text-cream">
              Seller agreement
            </Link>
          </div>
        </div>

        <nav
          aria-label="Shop by category"
          className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[0.7rem] uppercase tracking-[0.14em] text-cream/35"
        >
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/shop?category=${category.slug}`}
              className="transition-colors hover:text-saffron"
            >
              {category.name}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
