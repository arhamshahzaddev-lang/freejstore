import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CraftArt } from "@/components/CraftArt";
import { ButtonLink, SectionHeading, Tag } from "@/components/ui";
import {
  DottedRing,
  PalmFrond,
  SaduBand,
  Sparkle,
  Squiggle,
} from "@/components/Doodles";
import { vendors } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "About",
  description:
    "Freejstore is a family-driven marketplace built on one idea: a market should feel like a street you know. Here is how we run it and what we ask of every seller.",
};

const principles = [
  {
    number: "01",
    title: "Your name is on it",
    body: "Not a brand invented for a logo — the family, the workshop, the person whose hands did the work. Anonymous listings are the one thing we will not host.",
    palette: "clay" as const,
    motif: "arch" as const,
  },
  {
    number: "02",
    title: "Tell us how long it takes",
    body: "Made-to-order is not a delay to apologise for, it is the product. Lead times appear on the card, the product page and in the basket. Nobody may hide them.",
    palette: "saffron" as const,
    motif: "grain" as const,
  },
  {
    number: "03",
    title: "One story before you list",
    body: "Every family writes something about where their craft came from before their first listing goes live. It does not have to be polished. It has to be true.",
    palette: "teal" as const,
    motif: "weave" as const,
  },
  {
    number: "04",
    title: "The maker keeps the margin",
    body: "A flat 8% when something sells. No listing fees, no monthly charge, no paid ranking, and no flash sales that force a discount on a month of work.",
    palette: "palm" as const,
    motif: "star" as const,
  },
];

const timeline = [
  {
    year: "2023",
    title: "A WhatsApp group",
    body: "It started as eleven families forwarding each other orders and arguing about delivery. Somebody kept the spreadsheet. That somebody is now our operations lead.",
  },
  {
    year: "2024",
    title: "One page, six sellers",
    body: "The first version of Freejstore was a single page with six shops on it and a payment link. It was ugly. It worked, which was the point.",
  },
  {
    year: "2025",
    title: "Stories before listings",
    body: "We made the story mandatory. Half the sellers thought it was a strange requirement. Every one of them now says it is the reason people buy.",
  },
  {
    year: "2026",
    title: "The whole street",
    body: "180 families across seven emirates, plus Muscat and Doha. Still a small team. Still no ad-ranked search results.",
  },
];

export default function AboutPage() {
  const emirates = [...new Set(vendors.map((v) => v.emirate))];

  return (
    <>
      <PageHeader
        eyebrow="who we are"
        title="A market should feel like a street you know"
        intro="Freej is the old word for the neighbourhood cluster — the handful of houses that shared a courtyard, a well and everybody's business. For us it is not nostalgia. It is a specification."
        crumbs={[{ href: "/about", label: "About" }]}
      />

      {/* Origin */}
      <section className="relative overflow-hidden bg-cream py-16 lg:py-24">
        <Squiggle className="absolute right-[8%] top-12 h-8 w-44 text-rose opacity-70" />

        <div className="container-x">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div className="relative mx-auto w-full max-w-md">
              <div className="overflow-hidden arch border-2 border-ink bg-sand shadow-[12px_12px_0_0_#c4562c]">
                <div className="aspect-[4/5] w-full">
                  <CraftArt motif="arch" palette="clay" seed="about-hero" />
                </div>
              </div>
              <div className="absolute -bottom-8 -right-6 w-40 overflow-hidden rounded-[1.5rem] border-2 border-ink bg-sand shadow-[6px_6px_0_0_#2b2118]">
                <div className="aspect-square w-full">
                  <CraftArt motif="pottery" palette="teal" seed="about-inset" />
                </div>
              </div>
            </div>

            <div>
              <Tag tone="clay">Why we built it</Tag>
              <h2 className="mt-5 text-4xl leading-tight sm:text-5xl">
                Big marketplaces are very good at hiding people
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft">
                <p>
                  A family in Ras Al Khaimah spends eleven years learning to
                  throw pots, lists them on a global platform, and becomes a
                  four-star rating next to a factory in a country they have never
                  visited.
                </p>
                <p>
                  Nothing about that is illegal or even unusual. It is just a bad
                  outcome for everyone except the platform, and it is entirely a
                  design choice.
                </p>
                <p>
                  So we designed the opposite. The family is the first thing you
                  see on a product card, the story is mandatory, and the wait is
                  printed in plain language before you pay.
                </p>
              </div>

              <dl className="mt-9 grid grid-cols-3 gap-6 border-t-2 border-dashed border-sand-deep pt-7">
                {[
                  ["180+", "families"],
                  [emirates.length.toString(), "emirates & cities"],
                  ["8%", "flat commission"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="sr-only">{label}</dt>
                    <dd>
                      <span className="block font-[family-name:var(--font-display)] text-3xl font-semibold text-clay">
                        {value}
                      </span>
                      <span className="text-xs text-ink-soft">{label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="relative overflow-hidden bg-sand py-16 lg:py-24">
        <SaduBand className="absolute inset-x-0 top-0 h-3 text-clay" color="#c4562c" />
        <DottedRing className="absolute -right-20 bottom-10 h-64 w-64 text-clay opacity-25" />

        <div className="container-x relative">
          <SectionHeading
            eyebrow="the house rules"
            title="Four things we will not trade away"
            intro="They cost us money. We have been advised to drop each of them at least once."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {principles.map((principle) => (
              <article
                key={principle.number}
                className="flex gap-6 rounded-[1.75rem] border-2 border-ink bg-cream p-7"
              >
                <div className="h-20 w-16 shrink-0 overflow-hidden arch border-2 border-ink">
                  <CraftArt
                    motif={principle.motif}
                    palette={principle.palette}
                    seed={principle.title}
                  />
                </div>
                <div>
                  <span className="font-[family-name:var(--font-display)] text-sm font-bold text-clay">
                    {principle.number}
                  </span>
                  <h3 className="mt-1 text-xl leading-snug">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                    {principle.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative overflow-hidden bg-ink py-16 text-cream lg:py-24">
        <PalmFrond className="absolute -left-8 top-16 h-64 w-44 opacity-[0.07]" color="#fbf5ea" />
        <Sparkle className="absolute right-[10%] top-14 h-9 w-9 text-saffron" />

        <div className="container-x relative">
          <p className="hand-label -rotate-2 text-2xl text-saffron">
            how we got here
          </p>
          <h2 className="mt-3 text-4xl sm:text-5xl">Four years, slowly</h2>

          <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {timeline.map((entry) => (
              <li
                key={entry.year}
                className="rounded-[1.75rem] border-2 border-cream/20 bg-cream/5 p-7"
              >
                <span className="font-[family-name:var(--font-display)] text-3xl font-semibold text-saffron">
                  {entry.year}
                </span>
                <h3 className="mt-3 text-xl leading-snug">{entry.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cream/70">
                  {entry.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What we don't do */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="container-x">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <p className="hand-label -rotate-2 text-2xl">the other list</p>
              <h2 className="mt-2 text-4xl leading-tight sm:text-5xl">
                Things we deliberately do not do
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-soft">
                There are more profitable ways to run a marketplace. We have read
                about all of them and turned each one down on purpose.
              </p>
              <ButtonLink href="/sell" size="lg" className="mt-8">
                Sell with us anyway
              </ButtonLink>
            </div>

            <ul className="space-y-4">
              {[
                "Rank search results by advertising spend",
                "Run countdown timers or manufactured scarcity",
                "Force sellers into platform-wide discount events",
                "Stock anything a family did not make, grow or blend",
                "Hide the maker behind a house brand",
                "Quote a delivery date the workshop never agreed to",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 rounded-2xl border-2 border-dashed border-sand-deep bg-cream-deep p-5"
                >
                  <svg
                    viewBox="0 0 20 20"
                    className="mt-0.5 h-5 w-5 shrink-0 text-clay"
                    aria-hidden="true"
                  >
                    <circle
                      cx="10"
                      cy="10"
                      r="8"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                    />
                    <path
                      d="M6.5 6.5l7 7M13.5 6.5l-7 7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="text-sm font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
