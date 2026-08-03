import { cx } from "@/lib/format";

/**
 * The hand-drawn layer.
 *
 * These are the marker-pen squiggles, stars and arrows scattered behind the
 * layout. They are decorative only — every one is `aria-hidden` and none of
 * them should ever carry meaning a screen reader would miss.
 */

type DoodleProps = {
  className?: string;
  /** Any CSS colour; defaults to `currentColor` so it inherits from a parent. */
  color?: string;
  strokeWidth?: number;
};

const base = "pointer-events-none select-none";

export function Squiggle({
  className,
  color = "currentColor",
  strokeWidth = 6,
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 200 40"
      fill="none"
      aria-hidden="true"
      className={cx(base, className)}
    >
      <path
        d="M4 28C22 4 40 4 58 22s36 18 54 0 36-18 54 0 26 14 30 6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Underline({
  className,
  color = "currentColor",
  strokeWidth = 7,
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 260 24"
      fill="none"
      /* Stretched, not fitted — the stroke has to span whatever it underlines. */
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cx(base, className)}
    >
      <path
        d="M6 16c48-9 122-13 248-8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M30 21c46-6 108-8 200-5"
        stroke={color}
        strokeWidth={strokeWidth - 3}
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

export function Sparkle({ className, color = "currentColor" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cx(base, className)}
    >
      <path
        d="M24 2c1.8 12.4 7.8 18.4 20.2 20.2C31.8 24 25.8 30 24 42.4 22.2 30 16.2 24 3.8 22.2 16.2 20.4 22.2 14.4 24 2Z"
        fill={color}
      />
    </svg>
  );
}

export function Starburst({ className, color = "currentColor" }: DoodleProps) {
  const points = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    const radius = i % 2 === 0 ? 24 : 11;
    return `${(24 + Math.cos(angle) * radius).toFixed(2)},${(24 + Math.sin(angle) * radius).toFixed(2)}`;
  }).join(" ");
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cx(base, className)}
    >
      <polygon points={points} fill={color} />
    </svg>
  );
}

export function Spiral({
  className,
  color = "currentColor",
  strokeWidth = 4,
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cx(base, className)}
    >
      <path
        d="M32 32c0-4 4-6 7-4s3 8-2 11-13 1-16-6 2-17 11-20 21 3 25 14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CurvedArrow({
  className,
  color = "currentColor",
  strokeWidth = 4,
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 90 70"
      fill="none"
      aria-hidden="true"
      className={cx(base, className)}
    >
      <path
        d="M6 8c26 6 46 22 54 46"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M44 50c8 3 13 4 16 4 2-4 3-9 3-16"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A single date-palm frond — the local motif that replaces Krafti's leaves. */
export function PalmFrond({ className, color = "currentColor" }: DoodleProps) {
  const leaves = Array.from({ length: 9 }, (_, i) => {
    const t = i / 8;
    const y = 8 + t * 68;
    const spread = 22 * Math.sin(Math.PI * (0.25 + t * 0.7));
    return (
      <g key={i}>
        <path
          d={`M32 ${y} Q ${32 - spread} ${y - 5} ${32 - spread * 1.4} ${y + 8}`}
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M32 ${y} Q ${32 + spread} ${y - 5} ${32 + spread * 1.4} ${y + 8}`}
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    );
  });
  return (
    <svg
      viewBox="0 0 64 90"
      fill="none"
      aria-hidden="true"
      className={cx(base, className)}
    >
      <path
        d="M32 4v82"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {leaves}
    </svg>
  );
}

/** A small keyhole arch, echoing the `.arch` shape used across the layout. */
export function ArchOutline({
  className,
  color = "currentColor",
  strokeWidth = 4,
}: DoodleProps) {
  return (
    <svg
      viewBox="0 0 60 80"
      fill="none"
      aria-hidden="true"
      className={cx(base, className)}
    >
      <path
        d="M6 76V32a24 24 0 0 1 48 0v44"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M18 76V34a12 12 0 0 1 24 0v42"
        stroke={color}
        strokeWidth={strokeWidth - 2}
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export function DottedRing({ className, color = "currentColor" }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={cx(base, className)}
    >
      <circle
        cx="40"
        cy="40"
        r="34"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="1 12"
      />
    </svg>
  );
}

/** Repeating triangle band lifted from Sadu weaving — used as a rule. */
export function SaduBand({
  className,
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  // An SVG is a replaced element: without an explicit width it collapses to
  // its intrinsic size, and the pattern id must differ per colour or the first
  // band in the document wins for every other one.
  const id = `sadu-band-${color.replace(/[^a-z0-9]/gi, "")}`;
  // A wide viewBox keeps each woven triangle small once the band is stretched
  // to full width — a short one would blow them up into bunting.
  return (
    <svg
      viewBox="0 0 1200 12"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cx(base, "block w-full", className)}
    >
      <defs>
        <pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 12 6 0l6 12Z" fill={color} />
          <path d="M-6 12 0 0l0 12Z" fill={color} opacity="0.4" />
        </pattern>
      </defs>
      <rect width="1200" height="12" fill={`url(#${id})`} />
    </svg>
  );
}

/** Full-bleed wavy divider that sits between two coloured bands. */
export function WaveDivider({
  className,
  color = "currentColor",
  flip = false,
}: {
  className?: string;
  color?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cx(base, "block w-full", flip && "rotate-180", className)}
    >
      <path
        d="M0 34c120-28 240-28 360 0s240 28 360 0 240-28 360 0 240 28 360 0v26H0Z"
        fill={color}
      />
    </svg>
  );
}
