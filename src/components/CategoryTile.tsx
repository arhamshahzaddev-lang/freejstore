import Link from "next/link";
import { CraftArt } from "@/components/CraftArt";
import type { Category } from "@/data/types";
import { cx } from "@/lib/format";

export function CategoryTile({
  category,
  className,
}: {
  category: Category;
  className?: string;
}) {
  return (
    <Link
      href={`/shop?category=${category.slug}`}
      className={cx("group flex flex-col items-center text-center", className)}
    >
      <div className="relative w-full overflow-hidden arch border-2 border-ink bg-sand transition-transform duration-300 group-hover:-translate-y-2">
        <div className="aspect-[3/4] w-full">
          <CraftArt
            motif={category.motif}
            palette={category.palette}
            seed={category.slug}
          />
        </div>
      </div>
      <p className="mt-4 text-xl leading-tight font-[family-name:var(--font-display)] font-semibold transition-colors group-hover:text-clay">
        {category.name}
      </p>
      <p className="mt-0.5 text-sm text-ink-faint" lang="ar" dir="rtl">
        {category.arabic}
      </p>
    </Link>
  );
}
