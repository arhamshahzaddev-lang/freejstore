import { CraftArt } from "@/components/CraftArt";
import { ButtonLink } from "@/components/ui";
import { Squiggle, Starburst } from "@/components/Doodles";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-cream-deep py-24 lg:py-32">
      <Starburst className="absolute left-[8%] top-16 h-14 w-14 text-saffron" />
      <Squiggle className="absolute right-[10%] bottom-20 h-9 w-44 text-rose opacity-70" />

      <div className="container-x relative">
        <div className="mx-auto flex max-w-lg flex-col items-center text-center">
          <div className="h-40 w-32 overflow-hidden arch border-2 border-ink shadow-[8px_8px_0_0_#2b2118]">
            <CraftArt motif="arch" palette="clay" seed="not-found" />
          </div>

          <p className="hand-label mt-8 text-2xl">wrong door</p>
          <h1 className="mt-2 text-5xl leading-tight sm:text-6xl">
            Nobody lives here
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-soft">
            This page has either moved or never existed. Both happen on a street
            this old.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/" size="lg">
              Back to the market
            </ButtonLink>
            <ButtonLink href="/vendors" variant="outline" size="lg">
              Meet the families
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
