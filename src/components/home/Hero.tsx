import Link from "next/link";
import { CraftArt } from "@/components/CraftArt";
import { ButtonLink } from "@/components/ui";
import {
  CurvedArrow,
  DottedRing,
  PalmFrond,
  Sparkle,
  Starburst,
  Underline,
} from "@/components/Doodles";

const stats = [
  { value: "180+", label: "families selling" },
  { value: "7", label: "emirates represented" },
  { value: "100%", label: "made, grown or blended by hand" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream-deep pb-20 pt-14 lg:pb-28 lg:pt-20">
      {/* Hand-drawn decoration layer */}
      <Starburst className="absolute left-[36%] top-10 hidden h-12 w-12 animate-[drift_9s_ease-in-out_infinite] text-saffron xl:block" />
      <Sparkle className="absolute right-[8%] top-16 hidden h-10 w-10 text-clay lg:block" />
      <DottedRing className="absolute -left-16 bottom-24 h-56 w-56 text-teal opacity-50" />
      <PalmFrond className="absolute -right-10 -bottom-10 h-64 w-44 text-palm opacity-20" />

      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div className="relative">
            <p className="hand-label -rotate-2 text-2xl">
              Ahlan wa sahlan — welcome to the freej
            </p>

            <h1 className="mt-4 text-[3.25rem] leading-[0.95] sm:text-6xl lg:text-[4.6rem]">
              The whole
              <br />
              neighbourhood,
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">on one street.</span>
                <Underline
                  className="absolute -bottom-1 left-0 h-5 w-full text-saffron"
                  color="#e9a93c"
                />
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink-soft">
              Freejstore is a marketplace of families. Potters in Ras Al Khaimah,
              weavers in Abu Dhabi, a father in Sharjah who has been aging
              bakhoor in the same cabinet for seventeen years.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href="/shop" size="lg">
                Browse the market
              </ButtonLink>
              <ButtonLink href="/vendors" variant="outline" size="lg">
                Meet the families
              </ButtonLink>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t-2 border-dashed border-sand-deep pt-7">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-[family-name:var(--font-display)] text-3xl font-semibold text-clay">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-ink-soft">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Arch-masked collage — the doorway silhouette that anchors the brand */}
          <div className="relative">
            <div className="relative mx-auto w-full max-w-md">
              <div className="overflow-hidden arch border-2 border-ink bg-sand shadow-[10px_10px_0_0_#2b2118]">
                <div className="aspect-[4/5] w-full">
                  <CraftArt motif="pottery" palette="teal" seed="hero-primary" />
                </div>
              </div>

              <div className="absolute -bottom-8 -left-10 w-40 overflow-hidden rounded-[1.5rem] border-2 border-ink bg-sand shadow-[6px_6px_0_0_#2b2118] sm:w-48">
                <div className="aspect-square w-full">
                  <CraftArt motif="weave" palette="clay" seed="hero-weave" />
                </div>
              </div>

              <div className="absolute -right-6 top-10 w-32 overflow-hidden rounded-[1.25rem] border-2 border-ink bg-sand shadow-[6px_6px_0_0_#2b2118] sm:w-36">
                <div className="aspect-square w-full">
                  <CraftArt motif="grain" palette="saffron" seed="hero-grain" />
                </div>
              </div>

              {/* Rotating maker seal */}
              <Link
                href="/sell"
                className="group absolute -right-4 bottom-6 flex h-28 w-28 items-center justify-center rounded-full bg-ink text-cream transition-transform hover:scale-105 sm:-right-10"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="absolute h-full w-full animate-[spin_22s_linear_infinite]"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="seal-path"
                      d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0"
                    />
                  </defs>
                  {/* Sized to run exactly once around the 36r circle (~226 units). */}
                  <text
                    fill="currentColor"
                    fontSize="9"
                    fontWeight="700"
                    letterSpacing="1.6"
                  >
                    <textPath href="#seal-path">
                      SELL WITH US · FAMILY MADE ·
                    </textPath>
                  </text>
                </svg>
                <CurvedArrow className="h-8 w-9 text-saffron" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
