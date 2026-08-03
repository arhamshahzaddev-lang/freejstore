import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "@/lib/format";

/* ---------------------------------------------------------------- Button */

type ButtonVariant = "primary" | "ink" | "outline" | "ghost" | "cream";
type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-clay text-cream hover:bg-clay-deep shadow-[0_6px_0_0_#7d2f11]",
  ink: "bg-ink text-cream hover:bg-ink/90 shadow-[0_6px_0_0_#120d09]",
  cream: "bg-cream text-ink hover:bg-white shadow-[0_6px_0_0_#d8c8ac]",
  outline:
    "border-2 border-ink text-ink hover:bg-ink hover:text-cream shadow-[0_6px_0_0_#2b2118]",
  ghost: "text-ink hover:bg-sand/70 shadow-none",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase tracking-[0.12em] " +
  "transition-all duration-150 active:translate-y-[3px] active:shadow-none " +
  "disabled:cursor-not-allowed disabled:opacity-45 disabled:active:translate-y-0";

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <button
      className={cx(buttonBase, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <Link
      className={cx(buttonBase, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ Tag */

export function Tag({
  children,
  tone = "cream",
  className,
}: {
  children: ReactNode;
  tone?: "cream" | "clay" | "ink" | "palm" | "saffron";
  className?: string;
}) {
  const tones = {
    cream: "bg-cream text-ink border-sand-deep",
    clay: "bg-clay text-cream border-clay-deep",
    ink: "bg-ink text-cream border-ink",
    palm: "bg-palm text-cream border-palm",
    saffron: "bg-saffron text-ink border-saffron",
  } as const;
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* --------------------------------------------------------------- Rating */

export function Rating({
  value,
  count,
  className,
}: {
  value: number;
  count?: number;
  className?: string;
}) {
  return (
    <span className={cx("inline-flex items-center gap-1.5", className)}>
      <span className="flex" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5">
            <defs>
              <linearGradient id={`star-${i}-${Math.round(value * 10)}`}>
                <stop
                  offset={`${Math.max(0, Math.min(1, value - i)) * 100}%`}
                  stopColor="#e9a93c"
                />
                <stop
                  offset={`${Math.max(0, Math.min(1, value - i)) * 100}%`}
                  stopColor="#e4cfae"
                />
              </linearGradient>
            </defs>
            <path
              d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6 4.8 17.5 6 11.7 1.6 7.7l5.9-.7L10 1.6Z"
              fill={`url(#star-${i}-${Math.round(value * 10)})`}
            />
          </svg>
        ))}
      </span>
      <span className="text-xs font-semibold text-ink-soft">
        {value.toFixed(1)}
        {count !== undefined && (
          <span className="font-normal text-ink-faint"> ({count})</span>
        )}
      </span>
      <span className="sr-only">
        Rated {value.toFixed(1)} out of 5
        {count !== undefined ? ` from ${count} reviews` : ""}
      </span>
    </span>
  );
}

/* ------------------------------------------------------- Section heading */

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  action,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "flex flex-col gap-5",
        align === "center"
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cx("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && (
          <p className="hand-label mb-2 -rotate-2">{eyebrow}</p>
        )}
        <h2 className="text-4xl sm:text-5xl">{title}</h2>
        {intro && (
          <p className="mt-4 text-base leading-relaxed text-ink-soft">{intro}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
