import Link from "next/link";
import { CraftArt } from "@/components/CraftArt";
import { Tag } from "@/components/ui";
import type { Story } from "@/data/types";
import { cx, formatDate } from "@/lib/format";

/**
 * Story teaser.
 *
 * `featured` is a genuinely different layout — image beside the text rather
 * than above it — so it is built here rather than assembled by the caller
 * layering grid classes over the stacked one.
 */
export function StoryCard({
  story,
  className,
  featured = false,
}: {
  story: Story;
  className?: string;
  featured?: boolean;
}) {
  const art = (
    <div
      className={cx(
        "relative overflow-hidden rounded-[1.75rem] border-2 border-ink bg-sand",
        featured ? "aspect-[4/3] lg:h-full" : "aspect-[3/2]",
      )}
    >
      <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
        <CraftArt
          motif={story.motif}
          palette={story.palette}
          seed={story.slug}
        />
      </div>
      <span className="absolute left-4 top-4">
        <Tag tone="cream">{story.category}</Tag>
      </span>
    </div>
  );

  const meta = (
    <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-ink-faint">
      {formatDate(story.date)} · {story.readMinutes} min read
    </p>
  );

  const title = (
    <h3
      className={cx(
        "leading-tight",
        featured ? "text-3xl sm:text-4xl" : "text-xl",
      )}
    >
      <Link
        href={`/stories/${story.slug}`}
        className="transition-colors hover:text-clay after:absolute after:inset-0"
      >
        {story.title}
      </Link>
    </h3>
  );

  const excerpt = (
    <p
      className={cx(
        "leading-relaxed text-ink-soft",
        featured ? "text-base" : "text-sm",
      )}
    >
      {story.excerpt}
    </p>
  );

  const byline = <p className="hand-label">— {story.author}</p>;

  if (featured) {
    return (
      <article
        className={cx(
          "group relative grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12",
          className,
        )}
      >
        {art}
        <div>
          <Tag tone="clay">Latest</Tag>
          <div className="mt-4">{meta}</div>
          <div className="mt-3">{title}</div>
          <div className="mt-4">{excerpt}</div>
          <div className="mt-6">{byline}</div>
        </div>
      </article>
    );
  }

  return (
    <article className={cx("group relative flex flex-col", className)}>
      {art}
      <div className="mt-4">{meta}</div>
      <div className="mt-2">{title}</div>
      <div className="mt-3 flex-1">{excerpt}</div>
      <div className="mt-4">{byline}</div>
    </article>
  );
}
