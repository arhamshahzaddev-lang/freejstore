import Link from "next/link";
import type { ReactNode } from "react";
import { DottedRing, PalmFrond, Sparkle, Underline } from "@/components/Doodles";
import { cx } from "@/lib/format";

/**
 * The banner every inner page opens with — keeps the arch-and-doodle
 * vocabulary consistent away from the homepage.
 */
export function PageHeader({
  eyebrow,
  title,
  intro,
  crumbs,
  children,
  tone = "cream",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  crumbs?: { href: string; label: string }[];
  children?: ReactNode;
  tone?: "cream" | "sand" | "ink";
}) {
  const tones = {
    cream: "bg-cream-deep text-ink",
    sand: "bg-sand text-ink",
    ink: "bg-ink text-cream",
  } as const;

  return (
    <section className={cx("relative overflow-hidden py-14 lg:py-20", tones[tone])}>
      <DottedRing
        className={cx(
          "absolute -right-16 -top-16 h-56 w-56",
          tone === "ink" ? "opacity-15" : "text-teal opacity-40",
        )}
        color={tone === "ink" ? "#fbf5ea" : undefined}
      />
      <PalmFrond
        className={cx(
          "absolute -left-8 bottom-0 h-52 w-36",
          tone === "ink" ? "opacity-[0.07]" : "text-palm opacity-20",
        )}
        color={tone === "ink" ? "#fbf5ea" : undefined}
      />
      <Sparkle
        className={cx(
          "absolute right-[14%] bottom-10 h-8 w-8",
          tone === "ink" ? "text-saffron" : "text-clay",
        )}
      />

      <div className="container-x relative">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
              <li>
                <Link
                  href="/"
                  className={cx(
                    "transition-colors",
                    tone === "ink"
                      ? "text-cream/60 hover:text-cream"
                      : "text-ink-faint hover:text-clay",
                  )}
                >
                  Home
                </Link>
              </li>
              {crumbs.map((crumb) => (
                <li key={crumb.href} className="flex items-center gap-2">
                  <span aria-hidden="true" className="opacity-40">
                    /
                  </span>
                  <Link
                    href={crumb.href}
                    className={cx(
                      "transition-colors",
                      tone === "ink"
                        ? "text-cream/60 hover:text-cream"
                        : "text-ink-faint hover:text-clay",
                    )}
                  >
                    {crumb.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <p
            className={cx(
              "hand-label -rotate-2",
              tone === "ink" && "text-saffron",
            )}
          >
            {eyebrow}
          </p>
        )}

        <h1 className="relative mt-3 inline-block text-4xl leading-tight sm:text-5xl lg:text-6xl">
          {title}
          <Underline
            className="absolute -bottom-2 left-0 h-4 w-full text-saffron"
            color="#e9a93c"
          />
        </h1>

        {intro && (
          <p
            className={cx(
              "mt-7 max-w-2xl text-base leading-relaxed sm:text-lg",
              tone === "ink" ? "text-cream/70" : "text-ink-soft",
            )}
          >
            {intro}
          </p>
        )}

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
