import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CraftArt } from "@/components/CraftArt";
import { VendorApplicationForm } from "@/components/VendorApplicationForm";
import { ButtonLink, SectionHeading, Tag } from "@/components/ui";
import {
  CurvedArrow,
  DottedRing,
  SaduBand,
  Sparkle,
  Starburst,
} from "@/components/Doodles";

export const metadata: Metadata = {
  title: "Sell with us",
  description:
    "Open a shop on Freejstore. No listing fees, no monthly charge, a flat 8% commission when something sells — and your family's name on everything.",
};

const steps = [
  {
    number: "01",
    title: "Tell us who you are",
    body: "A short application: your name, your family, what you make and where. A person reads every one, usually within three days.",
    motif: "arch" as const,
    palette: "clay" as const,
  },
  {
    number: "02",
    title: "Write one story",
    body: "Before your first listing goes live you write something true about your craft. We help shape it. We never write it for you.",
    motif: "weave" as const,
    palette: "teal" as const,
  },
  {
    number: "03",
    title: "List your pieces",
    body: "Photos, prices and — this part is not optional — an honest lead time for anything you make to order.",
    motif: "pottery" as const,
    palette: "saffron" as const,
  },
  {
    number: "04",
    title: "Get paid, keep making",
    body: "Payouts every two weeks straight to your account. You set your prices; we take a flat cut only when something sells.",
    motif: "grain" as const,
    palette: "palm" as const,
  },
];

const included = [
  "Your own shop page with your family's story",
  "Unlimited listings, no listing fee",
  "Lead times shown honestly across the whole site",
  "Order and message management in one place",
  "Payouts every two weeks",
  "Photography guidance from our team",
  "A place in the monthly letter when you join",
  "Someone who answers the phone",
];

export default function SellPage() {
  return (
    <>
      <PageHeader
        eyebrow="is your family making something?"
        title="Open a shop in the freej"
        intro="If your family makes, grows or blends something you would put your name on, there is room on this street. No listing fees, no monthly cost, and a flat commission only when you sell."
        crumbs={[{ href: "/sell", label: "Sell with us" }]}
      >
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="#apply" size="lg">
            Apply to sell
          </ButtonLink>
          <ButtonLink href="#fees" variant="outline" size="lg">
            See what it costs
          </ButtonLink>
        </div>
      </PageHeader>

      {/* How it works */}
      <section id="how" className="scroll-mt-32 bg-cream py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="how it works"
            title="Four steps, no surprises"
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <article
                key={step.number}
                className="relative rounded-[1.75rem] border-2 border-ink bg-cream-deep p-7"
              >
                {index < steps.length - 1 && (
                  <CurvedArrow className="absolute -right-6 top-10 hidden h-10 w-12 text-clay opacity-40 lg:block" />
                )}
                <div className="h-20 w-16 overflow-hidden arch border-2 border-ink">
                  <CraftArt
                    motif={step.motif}
                    palette={step.palette}
                    seed={step.title}
                  />
                </div>
                <span className="mt-5 block font-[family-name:var(--font-display)] text-sm font-bold text-clay">
                  {step.number}
                </span>
                <h3 className="mt-1 text-xl leading-snug">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fees */}
      <section
        id="fees"
        className="relative scroll-mt-32 overflow-hidden bg-ink py-16 text-cream lg:py-24"
      >
        <DottedRing className="absolute -left-16 top-10 h-64 w-64 opacity-15" color="#fbf5ea" />
        <Starburst className="absolute right-[8%] bottom-16 h-14 w-14 text-saffron" />

        <div className="container-x relative">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="hand-label text-2xl text-saffron">
                the whole fee schedule
              </p>
              <h2 className="mt-3 text-4xl leading-tight sm:text-5xl">
                One number. That is the schedule.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-cream/70">
                We charge a flat 8% when something sells, and nothing at any
                other time. There is no listing fee, no monthly subscription, no
                promoted placement to buy, and no fee to leave.
              </p>

              <div className="mt-9 grid gap-4 sm:grid-cols-3">
                {[
                  ["8%", "per sale"],
                  ["AED 0", "to list"],
                  ["AED 0", "per month"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="rounded-2xl border-2 border-cream/20 bg-cream/5 p-5"
                  >
                    <span className="block font-[family-name:var(--font-display)] text-3xl font-semibold text-saffron">
                      {value}
                    </span>
                    <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-cream/60">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-7 text-sm leading-relaxed text-cream/50">
                Payment processing is charged at cost and shown on every payout
                statement. We do not mark it up.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-[2rem] border-2 border-cream/25 bg-cream/5 p-8 lg:p-10">
              <SaduBand className="absolute inset-x-0 top-0 h-3" color="#e9a93c" />
              <Sparkle className="absolute right-7 top-9 h-7 w-7 text-saffron" />

              <h3 className="mt-3 text-2xl text-saffron">
                What that 8% includes
              </h3>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <svg
                      viewBox="0 0 20 20"
                      className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 10.5l4 4 8-9"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-cream/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Who we're looking for */}
      <section className="bg-sand py-16 lg:py-24">
        <div className="container-x">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <Tag tone="clay">Who we take</Tag>
              <h2 className="mt-5 text-4xl leading-tight sm:text-5xl">
                We are not fussy about scale. We are fussy about hands.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-ink-soft">
                It does not matter whether you have been going for thirty years
                or three months, whether you work from a workshop or the kitchen
                table, or whether you sell six pieces a month.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                What matters is that your family made it, and that you are willing
                to say so publicly.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-[1.75rem] border-2 border-ink bg-cream p-7">
                <h3 className="text-xl text-palm">Yes to</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                  {[
                    "Handmade and hand-finished goods",
                    "Small-batch food and pantry",
                    "Heritage crafts of the Gulf",
                    "Family farms and growers",
                    "Collectives and craft groups",
                    "Makers just starting out",
                  ].map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[1.75rem] border-2 border-ink bg-cream p-7">
                <h3 className="text-xl text-clay">Not for us</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                  {[
                    "Resold or drop-shipped stock",
                    "White-label goods with a new label",
                    "Mass-manufactured imports",
                    "Anonymous house brands",
                    "Anything you cannot describe making",
                  ].map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application */}
      <section id="apply" className="scroll-mt-32 bg-cream py-16 lg:py-24">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="hand-label -rotate-2 text-2xl">last step</p>
              <h2 className="mt-2 text-4xl leading-tight sm:text-5xl">
                Tell us about your family
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-soft">
                A person reads every application — usually within three working
                days. If it is a fit, we will come back asking for photos and
                your one story.
              </p>

              <div className="mt-10 w-48 overflow-hidden arch border-2 border-ink shadow-[8px_8px_0_0_#2b2118]">
                <div className="aspect-[3/4] w-full">
                  <CraftArt motif="bloom" palette="rose" seed="sell-apply" />
                </div>
              </div>
            </div>

            <VendorApplicationForm />
          </div>
        </div>
      </section>
    </>
  );
}
