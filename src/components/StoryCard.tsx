import Link from "next/link";
import { CraftArt } from "@/components/CraftArt";
import { Tag } from "@/components/ui";
import type { Story } from "@/data/types";
import { cx, formatDate } from "@/lib/format";

export function StoryCard({
  story,
  className,
  featured = false,
}: {
  story: Story;
  className?: string;
  featured?: boolean;
}) {
  return (
    <article className={cx("group relative flex flex-col", className)}>
      <div
        className={cx(
          "relative overflow-hidden rounded-[1.75rem] border-2 border-ink bg-sand",
          featured ? "aspect-[16/10]" : "aspect-[3/2]",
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

      <p className="mt-4 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-ink-faint">
        {formatDate(story.date)} · {story.readMinutes} min read
      </p>

      <h3 className={cx("mt-2 leading-tight", featured ? "text-3xl" : "text-xl")}>
        <Link
          href={`/stories/${story.slug}`}
          className="transition-colors hover:text-clay after:absolute after:inset-0"
        >
          {story.title}
        </Link>
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
        {story.excerpt}
      </p>

      <p className="hand-label mt-4">— {story.author}</p>
    </article>
  );
}
