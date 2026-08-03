import Link from "next/link";
import { CraftArt } from "@/components/CraftArt";
import { Rating } from "@/components/ui";
import { PalmFrond } from "@/components/Doodles";
import type { Vendor } from "@/data/types";
import { cx } from "@/lib/format";
import { paletteHex } from "@/lib/palette";

export function VendorCard({
  vendor,
  className,
}: {
  vendor: Vendor;
  className?: string;
}) {
  return (
    <article
      className={cx(
        "group relative flex flex-col rounded-[2rem] border-2 border-ink bg-cream p-5 transition-transform duration-300 hover:-translate-y-1.5",
        className,
      )}
    >
      <div className="relative overflow-hidden arch bg-sand">
        <div className="aspect-square w-full">
          <CraftArt
            motif={vendor.motif}
            palette={vendor.palette}
            seed={vendor.slug}
          />
        </div>
        <PalmFrond
          className="absolute -bottom-2 -right-3 h-20 w-16 opacity-70"
          color={paletteHex[vendor.palette].deep}
        />
      </div>

      <p className="mt-5 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-ink-faint">
        {vendor.emirate} · since {vendor.established}
      </p>

      <h3 className="mt-1.5 text-2xl">
        <Link
          href={`/vendors/${vendor.slug}`}
          className="transition-colors hover:text-clay after:absolute after:inset-0"
        >
          {vendor.name}
        </Link>
      </h3>

      <p className="hand-label mt-1 text-xl">{vendor.family}</p>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
        {vendor.tagline}
      </p>

      <div className="mt-5 flex items-center justify-between border-t-2 border-dashed border-sand-deep pt-4">
        <Rating value={vendor.rating} count={vendor.reviewCount} />
        <span className="text-xs font-semibold text-ink-soft">
          {vendor.productCount} pieces
        </span>
      </div>
    </article>
  );
}
