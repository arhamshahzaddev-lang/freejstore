import type { MotifKey, Palette } from "@/data/types";
import { paletteHex } from "@/lib/palette";
import { cx } from "@/lib/format";

/**
 * Procedural craft artwork.
 *
 * The storefront ships without photography, so every product, vendor and
 * story renders an on-brand SVG panel instead: a soft ground, a woven or
 * dotted texture, and a motif drawn in the item's palette colour.
 *
 * When real imagery arrives, add an `image` field to the data and render an
 * `<Image>` here with this component as the fallback — nothing else in the
 * codebase needs to change.
 */

interface CraftArtProps {
  motif: MotifKey;
  palette: Palette;
  /** Stable string (usually a slug) — keeps SVG ids unique and varies texture. */
  seed: string;
  className?: string;
}

const hash = (seed: string) => {
  let h = 0;
  for (let i = 0; i < seed.length; i += 1) {
    h = (h * 31 + seed.charCodeAt(i)) % 100000;
  }
  return h;
};

export function CraftArt({ motif, palette, seed, className }: CraftArtProps) {
  const { base, soft, deep } = paletteHex[palette];
  const id = `${motif}-${hash(seed)}`;
  const n = hash(seed);
  const texture = n % 3; // three ground textures, chosen deterministically

  return (
    <svg
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      role="presentation"
      aria-hidden="true"
      className={cx("h-full w-full", className)}
    >
      <defs>
        <pattern
          id={`dots-${id}`}
          width="18"
          height="18"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="4" cy="4" r="2" fill={base} opacity="0.22" />
        </pattern>
        <pattern
          id={`lines-${id}`}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="3" height="16" fill={base} opacity="0.16" />
        </pattern>
        <pattern
          id={`weave-${id}`}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 10h20M10 0v20" stroke={base} strokeWidth="2.5" opacity="0.16" />
        </pattern>
        <radialGradient id={`glow-${id}`} cx="50%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="400" fill={soft} />
      <rect
        width="400"
        height="400"
        fill={`url(#${texture === 0 ? "dots" : texture === 1 ? "lines" : "weave"}-${id})`}
      />
      <rect width="400" height="400" fill={`url(#glow-${id})`} />

      <g transform={`rotate(${(n % 7) - 3} 200 200)`}>
        <Motif
          motif={motif}
          base={base}
          deep={deep}
          soft={soft}
          n={n}
          seed={seed}
        />
      </g>
    </svg>
  );
}

interface MotifProps {
  motif: MotifKey;
  base: string;
  deep: string;
  soft: string;
  n: number;
  seed: string;
}

function Motif({ motif, base, deep, soft, n, seed }: MotifProps) {
  switch (motif) {
    case "pottery":
      return <Pottery base={base} deep={deep} soft={soft} n={n} seed={seed} />;
    case "weave":
      return <Weave base={base} deep={deep} soft={soft} n={n} />;
    case "arch":
      return <Arch base={base} deep={deep} soft={soft} />;
    case "bloom":
      return <Bloom base={base} deep={deep} soft={soft} />;
    case "grain":
      return <Grain base={base} deep={deep} soft={soft} n={n} />;
    case "lantern":
      return <Lantern base={base} deep={deep} soft={soft} />;
    case "wave":
      return <Wave base={base} deep={deep} soft={soft} />;
    case "star":
    default:
      return <Star base={base} deep={deep} soft={soft} />;
  }
}

type Shape = { base: string; deep: string; soft: string };

/**
 * A thrown vessel. Three profiles — belly jar, tall vase, wide bowl — so a
 * single potter's grid does not read as one shape repeated. The slug picks the
 * profile when it names the form, and falls back to the seed hash otherwise.
 */
function Pottery({
  base,
  deep,
  soft,
  n,
  seed,
}: Shape & { n: number; seed: string }) {
  const profiles = [
    {
      body: "M200 96c-42 0-74 34-74 78 0 40 14 58 14 84 0 22-12 26-12 34h144c0-8-12-12-12-34 0-26 14-44 14-84 0-44-32-78-74-78Z",
      shade:
        "M200 96c-42 0-74 34-74 78 0 12 1 21 4 29 18 12 42 19 70 19s52-7 70-19c3-8 4-17 4-29 0-44-32-78-74-78Z",
      rimY: 96,
      rimR: 52,
      ridges: [168, 192, 216, 240],
      ridgeSpan: 116,
      footWidth: 160,
    },
    {
      body: "M200 92c-31 0-53 17-53 42 0 30 13 43 13 78 0 32-9 45-9 80h98c0-35-9-48-9-80 0-35 13-48 13-78 0-25-22-42-53-42Z",
      shade:
        "M200 92c-31 0-53 17-53 42 0 14 3 24 6 33 13 7 29 11 47 11s34-4 47-11c3-9 6-19 6-33 0-25-22-42-53-42Z",
      rimY: 92,
      rimR: 40,
      ridges: [150, 178, 206, 234, 262],
      ridgeSpan: 90,
      footWidth: 128,
    },
    {
      body: "M112 166h176c0 78-40 128-88 128s-88-50-88-128Z",
      shade: "M112 166h176c0 30-6 56-16 76H128c-10-20-16-46-16-76Z",
      rimY: 166,
      rimR: 88,
      ridges: [200, 226, 252],
      ridgeSpan: 150,
      footWidth: 96,
    },
  ];
  const named = /bowl|dish/.test(seed)
    ? 2
    : /vase|jug/.test(seed)
      ? 1
      : /cup|pot|dallah/.test(seed)
        ? 0
        : null;
  const p = profiles[named ?? n % profiles.length];

  return (
    <g>
      <path d={p.body} fill={base} />
      <path d={p.shade} fill={deep} opacity="0.35" />
      {p.ridges.map((y) => (
        <path
          key={y}
          d={`M${200 - p.ridgeSpan / 2} ${y}q${p.ridgeSpan / 2} 14 ${p.ridgeSpan} 0`}
          stroke={soft}
          strokeWidth="3"
          fill="none"
          opacity="0.55"
        />
      ))}
      <ellipse cx="200" cy={p.rimY + 2} rx={p.rimR} ry={p.rimR / 4} fill={deep} />
      <ellipse
        cx="200"
        cy={p.rimY}
        rx={p.rimR}
        ry={p.rimR / 4}
        fill={soft}
        opacity="0.9"
      />
      <rect
        x={200 - p.footWidth / 2}
        y="292"
        width={p.footWidth}
        height="9"
        rx="4.5"
        fill={deep}
      />
    </g>
  );
}

/* Sadu bands: alternating triangle rows on a warp grid. */
function Weave({ base, deep, soft, n }: Shape & { n: number }) {
  const rows = [120, 156, 192, 228, 264];
  return (
    <g>
      <rect x="96" y="104" width="208" height="196" rx="10" fill={soft} />
      <rect
        x="96"
        y="104"
        width="208"
        height="196"
        rx="10"
        fill="none"
        stroke={deep}
        strokeWidth="4"
      />
      {rows.map((y, rowIndex) => {
        const flip = (rowIndex + n) % 2 === 0;
        const color = rowIndex % 2 === 0 ? base : deep;
        return (
          <g key={y}>
            {Array.from({ length: 8 }, (_, i) => {
              const x = 104 + i * 24;
              return (
                <path
                  key={i}
                  d={
                    flip
                      ? `M${x} ${y + 24} ${x + 12} ${y} ${x + 24} ${y + 24}Z`
                      : `M${x} ${y} ${x + 12} ${y + 24} ${x + 24} ${y}Z`
                  }
                  fill={color}
                  opacity={rowIndex % 2 === 0 ? 0.9 : 0.55}
                />
              );
            })}
          </g>
        );
      })}
      {[112, 200, 288].map((y) => (
        <rect key={y} x="96" y={y} width="208" height="5" fill={deep} />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={`M${104 + i * 24} 300v18`}
          stroke={deep}
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

/* Nested keyhole arches — the doorway motif that runs through the site. */
function Arch({ base, deep, soft }: Shape) {
  return (
    <g>
      <path
        d="M108 306V194a92 92 0 0 1 184 0v112Z"
        fill={base}
      />
      <path
        d="M136 306V196a64 64 0 0 1 128 0v110Z"
        fill={soft}
      />
      <path
        d="M164 306V198a36 36 0 0 1 72 0v108Z"
        fill={deep}
        opacity="0.85"
      />
      <circle cx="200" cy="214" r="16" fill={soft} />
      <path
        d="M200 198v32M184 214h32"
        stroke={base}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect x="94" y="300" width="212" height="12" rx="6" fill={deep} />
    </g>
  );
}

/* A radial bloom — petals for embroidery and textile categories. */
function Bloom({ base, deep, soft }: Shape) {
  const petals = Array.from({ length: 8 }, (_, i) => {
    const angle = (i / 8) * 360;
    return (
      <ellipse
        key={i}
        cx="200"
        cy="130"
        rx="30"
        ry="62"
        fill={i % 2 === 0 ? base : deep}
        opacity={i % 2 === 0 ? 0.95 : 0.6}
        transform={`rotate(${angle} 200 200)`}
      />
    );
  });
  const inner = Array.from({ length: 8 }, (_, i) => (
    <ellipse
      key={i}
      cx="200"
      cy="164"
      rx="16"
      ry="32"
      fill={soft}
      opacity="0.9"
      transform={`rotate(${(i / 8) * 360 + 22} 200 200)`}
    />
  ));
  return (
    <g>
      {petals}
      {inner}
      <circle cx="200" cy="200" r="24" fill={deep} />
      <circle cx="200" cy="200" r="12" fill={soft} />
    </g>
  );
}

/* A pantry jar (or a woven basket) with a date-palm frond behind it. */
function Grain({ base, deep, soft, n }: Shape & { n: number }) {
  const asBasket = n % 2 === 1;
  return (
    <g>
      <g opacity="0.5">
        <path d="M200 300V132" stroke={deep} strokeWidth="5" strokeLinecap="round" />
        {Array.from({ length: 7 }, (_, i) => {
          const y = 140 + i * 22;
          const s = 34 * Math.sin(Math.PI * (0.3 + (i / 6) * 0.6));
          return (
            <g key={i}>
              <path
                d={`M200 ${y}q${-s} -8 ${-s * 1.4} 10`}
                stroke={deep}
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d={`M200 ${y}q${s} -8 ${s * 1.4} 10`}
                stroke={deep}
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </g>
      {asBasket ? (
        <>
          <path d="M132 186h136l-16 108a10 10 0 0 1-10 8h-84a10 10 0 0 1-10-8Z" fill={base} />
          {[204, 226, 248, 270].map((y) => (
            <path
              key={y}
              d={`M${136 + (y - 204) * 0.28} ${y}h${128 - (y - 204) * 0.56}`}
              stroke={soft}
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.6"
            />
          ))}
          {Array.from({ length: 7 }, (_, i) => (
            <path
              key={i}
              d={`M${146 + i * 18} 190v106`}
              stroke={deep}
              strokeWidth="3"
              opacity="0.35"
            />
          ))}
          <rect x="124" y="176" width="152" height="20" rx="10" fill={deep} />
        </>
      ) : (
        <>
          <rect x="140" y="176" width="120" height="128" rx="16" fill={base} />
          <rect x="140" y="176" width="120" height="40" rx="16" fill={soft} opacity="0.85" />
          <rect x="132" y="156" width="136" height="26" rx="13" fill={deep} />
          <rect x="152" y="228" width="96" height="52" rx="8" fill={soft} opacity="0.9" />
          {Array.from({ length: 9 }, (_, i) => (
            <ellipse
              key={i}
              cx={166 + (i % 3) * 34}
              cy={244 + Math.floor(i / 3) * 18}
              rx="11"
              ry="7"
              fill={deep}
              opacity="0.7"
            />
          ))}
        </>
      )}
    </g>
  );
}

/* A hanging mabkhara with rising smoke. */
function Lantern({ base, deep, soft }: Shape) {
  return (
    <g>
      <path
        d="M200 62c-10 14 8 20-2 34"
        stroke={deep}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M216 74c-12 16 10 22-2 38"
        stroke={deep}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path d="M154 148h92l-14-32h-64Z" fill={deep} />
      <path
        d="M144 148h112v92a56 56 0 0 1-56 56 56 56 0 0 1-56-56Z"
        fill={base}
      />
      {[172, 200, 228].map((x) => (
        <path
          key={x}
          d={`M${x} 164v96`}
          stroke={soft}
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.65"
        />
      ))}
      <path
        d="M158 200h84"
        stroke={soft}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.65"
      />
      <rect x="160" y="292" width="80" height="14" rx="7" fill={deep} />
      <rect x="140" y="306" width="120" height="10" rx="5" fill={deep} opacity="0.6" />
    </g>
  );
}

/* Concentric shore waves with a pearl at the centre. */
function Wave({ base, deep, soft }: Shape) {
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M60 ${232 + i * 26}q35 -26 70 0t70 0 70 0 70 0`}
          stroke={i % 2 === 0 ? base : deep}
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
          opacity={1 - i * 0.18}
        />
      ))}
      <circle cx="200" cy="152" r="52" fill={base} />
      <circle cx="200" cy="152" r="52" fill={deep} opacity="0.25" />
      <circle cx="184" cy="136" r="18" fill={soft} opacity="0.85" />
      <circle cx="200" cy="152" r="52" fill="none" stroke={deep} strokeWidth="4" />
    </g>
  );
}

/* The eight-point khatam star, drawn as two overlaid squares. */
function Star({ base, deep, soft }: Shape) {
  return (
    <g>
      <rect
        x="118"
        y="118"
        width="164"
        height="164"
        fill={base}
        transform="rotate(0 200 200)"
      />
      <rect
        x="118"
        y="118"
        width="164"
        height="164"
        fill={deep}
        opacity="0.72"
        transform="rotate(45 200 200)"
      />
      <rect
        x="152"
        y="152"
        width="96"
        height="96"
        fill={soft}
        transform="rotate(0 200 200)"
      />
      <rect
        x="152"
        y="152"
        width="96"
        height="96"
        fill={soft}
        opacity="0.8"
        transform="rotate(45 200 200)"
      />
      <circle cx="200" cy="200" r="26" fill={base} />
      <circle cx="200" cy="200" r="13" fill={soft} />
    </g>
  );
}
