import { cx } from "@/lib/format";

/**
 * Two tilted ribbons of scrolling text, running against each other.
 *
 * The reference vocabulary uses a text ribbon as a section break; ours carries
 * the family names rather than slogans, so the decoration is also the roster —
 * scrolling past the shops is the point of a marketplace like this.
 */
export function MarqueeRibbon({
  top,
  bottom,
  className,
}: {
  top: string[];
  bottom: string[];
  className?: string;
}) {
  return (
    <div
      className={cx("relative overflow-hidden py-10", className)}
      aria-hidden="true"
    >
      {/* Parallel, not crossed — counter-rotation makes the bands converge at
          one end and clip each other's text. The opposed scroll gives the
          movement instead. */}
      <Ribbon
        items={top}
        className="-rotate-2 border-y-2 border-ink bg-ink text-cream"
      />
      <Ribbon
        items={bottom}
        reverse
        className="mt-2 -rotate-2 border-y-2 border-ink bg-saffron text-ink"
      />
    </div>
  );
}

/* Overhang so the tilt never exposes a ribbon end inside the viewport. */
const OVERHANG = "-ml-[6%] w-[112%]";

function Ribbon({
  items,
  reverse = false,
  className,
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
}) {
  // Duplicated once so the loop can reset at -50% without a visible seam.
  const track = [...items, ...items];

  return (
    <div className={cx("relative overflow-hidden py-3", OVERHANG, className)}>
      <div
        className="flex w-max gap-8"
        style={{
          animation: `${reverse ? "marquee-reverse" : "marquee"} 42s linear infinite`,
        }}
      >
        {track.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-8 font-[family-name:var(--font-display)] text-xl font-semibold whitespace-nowrap sm:text-2xl"
          >
            {item}
            <Dot />
          </span>
        ))}
      </div>
    </div>
  );
}

function Dot() {
  return (
    <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0" aria-hidden="true">
      <circle cx="12" cy="12" r="6" fill="currentColor" />
    </svg>
  );
}
