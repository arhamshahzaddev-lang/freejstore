import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { VendorCard } from "@/components/VendorCard";
import { ButtonLink } from "@/components/ui";
import { CraftArt } from "@/components/CraftArt";
import { Squiggle } from "@/components/Doodles";
import { vendors } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Our families",
  description:
    "Every shop on Freejstore is run by a family. Meet the potters, weavers, blenders, farmers and calligraphers behind the marketplace.",
};

export default function VendorsPage() {
  const emirates = [...new Set(vendors.map((v) => v.emirate))];
  const totalPieces = vendors.reduce((sum, v) => sum + v.productCount, 0);

  return (
    <>
      <PageHeader
        eyebrow="knock on any door"
        title="Our families"
        intro="Freejstore has no anonymous sellers. Every shop belongs to a family, a workshop or a collective, and every one of them will tell you more than you asked about how the thing was made."
        crumbs={[{ href: "/vendors", label: "Our families" }]}
      >
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          {[
            [vendors.length.toString(), "families in the freej"],
            [emirates.length.toString(), "emirates & cities"],
            [`${totalPieces}+`, "pieces between them"],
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
      </PageHeader>

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {vendors.map((vendor) => (
              <VendorCard key={vendor.slug} vendor={vendor} />
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment panel — family participation is the point of the platform */}
      <section className="bg-sand py-16 lg:py-20">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[2.5rem] border-2 border-ink bg-cream p-10 lg:p-14">
            <Squiggle className="absolute right-10 top-8 h-8 w-40 text-rose opacity-70" />

            <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <p className="hand-label text-2xl">the door is open</p>
                <h2 className="mt-3 text-4xl leading-tight sm:text-5xl">
                  There is room on this street
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">
                  If your family makes something — pottery, preserves, embroidery,
                  soap, furniture, anything you would put your name on — we would
                  like to hear about it. No listing fees, no monthly charge, and a
                  flat commission only when something sells.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <ButtonLink href="/sell" size="lg">
                    Apply to sell
                  </ButtonLink>
                  <Link
                    href="/about"
                    className="self-center text-sm font-bold uppercase tracking-[0.14em] text-clay underline decoration-2 underline-offset-4"
                  >
                    How we choose
                  </Link>
                </div>
              </div>

              <div className="mx-auto w-48 overflow-hidden arch border-2 border-ink shadow-[8px_8px_0_0_#2b2118]">
                <div className="aspect-[3/4] w-full">
                  <CraftArt motif="arch" palette="saffron" seed="vendors-cta" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
