import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { CraftArt } from "@/components/CraftArt";
import { SectionHeading } from "@/components/ui";
import { Squiggle } from "@/components/Doodles";

export const metadata: Metadata = {
  title: "Contact & help",
  description:
    "Talk to a human at Freejstore. Delivery, lead times, returns, caring for handmade pieces, and everything else people ask us.",
};

const helpSections = [
  {
    id: "delivery",
    title: "Delivery & lead times",
    motif: "grain" as const,
    palette: "saffron" as const,
    items: [
      {
        q: "How long will my order take?",
        a: "It depends entirely on whether the piece exists yet. Ready-made items ship in two to three days. Made-to-order pieces show their lead time on the product card, on the product page and in your basket — anywhere from a week to six weeks for the larger woven work.",
      },
      {
        q: "Why do parcels arrive separately?",
        a: "Every family ships their own work directly, so an order spanning three shops arrives as three parcels on three different days. It keeps the piece in the maker's hands until the last possible moment and keeps their costs down.",
      },
      {
        q: "What does delivery cost?",
        a: "Free over AED 250. Below that it is a flat AED 20 anywhere in the UAE. GCC delivery is quoted at checkout by weight.",
      },
    ],
  },
  {
    id: "returns",
    title: "Returns",
    motif: "arch" as const,
    palette: "clay" as const,
    items: [
      {
        q: "Can I return something?",
        a: "Ready-made pieces can come back within 14 days, unused and in their packaging. Tell us first so the family knows to expect it.",
      },
      {
        q: "What about made-to-order and commissions?",
        a: "These cannot be returned simply because you changed your mind — someone spent weeks making it specifically for you. If it arrives damaged or is not what was agreed, we sort it out completely, every time.",
      },
      {
        q: "Something arrived broken.",
        a: "Send us a photo within 48 hours and we will replace it or refund you in full. You do not pay return shipping on a damaged piece and you do not argue with anybody about it.",
      },
    ],
  },
  {
    id: "care",
    title: "Caring for handmade",
    motif: "pottery" as const,
    palette: "teal" as const,
    items: [
      {
        q: "The glaze on my bowl looks different to the photo.",
        a: "It will. Small gas kilns fire unevenly and that is the reason the piece looks the way it does. Every listing photograph is representative, not a promise of an exact match.",
      },
      {
        q: "How do I wash woven pieces?",
        a: "Spot clean with cold water and dry flat, out of direct sun. Naturally dyed Sadu will soften over years rather than fade in months — that is the dye working correctly.",
      },
      {
        q: "How long does bakhoor keep?",
        a: "Indefinitely if it is sealed and out of the light. It genuinely improves for the first year or so, which is why the families age it before it ever reaches you.",
      },
    ],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="talk to a human"
        title="We answer our own messages"
        intro="There is no ticket queue and no bot. A small team reads everything that comes in, usually the same day and always within two."
        crumbs={[{ href: "/contact", label: "Contact" }]}
      />

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="text-3xl">Find us</h2>

              <dl className="mt-8 space-y-7">
                {[
                  ["WhatsApp", "+971 50 000 0000", "Fastest, 9am–7pm GST"],
                  ["Email", "hello@freejstore.com", "Replies within two days"],
                  ["Sellers", "makers@freejstore.com", "Applications & payouts"],
                  ["Press", "press@freejstore.com", "Stories & partnerships"],
                ].map(([label, value, note]) => (
                  <div key={label}>
                    <dt className="text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink-faint">
                      {label}
                    </dt>
                    <dd className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold">
                      {value}
                    </dd>
                    <dd className="text-xs text-ink-soft">{note}</dd>
                  </div>
                ))}
              </dl>

              <Squiggle className="mt-10 h-8 w-40 text-rose" />

              <div className="mt-10 rounded-[1.75rem] border-2 border-ink bg-sand p-7">
                <p className="hand-label text-xl">a small request</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  If your question is about a specific piece, the family who made
                  it usually knows best. Their shop page has a message link and
                  they answer faster than we do.
                </p>
                <Link
                  href="/vendors"
                  className="mt-4 inline-block text-xs font-bold uppercase tracking-[0.14em] text-clay underline decoration-2 underline-offset-4"
                >
                  Find the maker
                </Link>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-32 bg-cream-deep py-16 lg:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="before you write"
            title="Everything people ask us"
            intro="Grouped by the three things that come up most. If none of it helps, the form above always reaches a person."
          />

          <div className="mt-14 space-y-12">
            {helpSections.map((section) => (
              <div
                key={section.id}
                id={section.id}
                className="scroll-mt-32 grid gap-8 lg:grid-cols-[16rem_1fr]"
              >
                <div>
                  <div className="h-24 w-20 overflow-hidden arch border-2 border-ink">
                    <CraftArt
                      motif={section.motif}
                      palette={section.palette}
                      seed={section.id}
                    />
                  </div>
                  <h3 className="mt-5 text-2xl leading-tight">
                    {section.title}
                  </h3>
                </div>

                <dl className="divide-y-2 divide-dashed divide-sand-deep border-y-2 border-dashed border-sand-deep">
                  {section.items.map((item) => (
                    <div key={item.q} className="py-6">
                      <dt className="text-lg font-semibold">{item.q}</dt>
                      <dd className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {item.a}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
