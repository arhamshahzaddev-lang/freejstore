import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { StoryCard } from "@/components/StoryCard";
import { NewsletterForm } from "@/components/NewsletterForm";
import { stories } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Stories",
  description:
    "Family stories from the Freejstore marketplace — wheels built from truck axles, notebooks full of Sadu patterns, and a cabinet nobody is allowed to open.",
};

export default function StoriesPage() {
  const ordered = [...stories].sort((a, b) => b.date.localeCompare(a.date));
  const [lead, ...rest] = ordered;

  return (
    <>
      <PageHeader
        eyebrow="from the majlis"
        title="Stories from the freej"
        intro="A marketplace is people. This is where the families get to talk properly — about the craft, the arguments, and why a wobbly wheel is worth keeping."
        crumbs={[{ href: "/stories", label: "Stories" }]}
      />

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-x">
          <StoryCard story={lead} featured className="lg:grid lg:grid-cols-2 lg:gap-10" />

          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((story) => (
              <StoryCard key={story.slug} story={story} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand py-16 lg:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="hand-label text-2xl">keep up with the street</p>
            <h2 className="mt-3 text-4xl">One letter a month</h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              New families, new stories, and whatever came out of the kiln that
              week. Nothing else, ever.
            </p>
            <div className="mt-8">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
