"use client";

import { useState } from "react";
import { cx } from "@/lib/format";

/**
 * Newsletter capture. There is no mailing-list provider wired up yet, so the
 * form validates and confirms locally — replace `onSubmit` with a server
 * action once a provider is chosen.
 */
export function NewsletterForm({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const dark = variant === "dark";

  if (done) {
    return (
      <p
        className={cx(
          "rounded-full px-6 py-4 text-center text-sm font-semibold",
          dark ? "bg-saffron text-ink" : "bg-palm-soft text-palm",
        )}
        role="status"
      >
        You are in. Look out for us at the start of the month.
      </p>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (email.trim()) setDone(true);
      }}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <label className="sr-only" htmlFor={`newsletter-${variant}`}>
        Email address
      </label>
      <input
        id={`newsletter-${variant}`}
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@example.com"
        className={cx(
          "flex-1 rounded-full border-2 px-5 py-3.5 text-sm outline-none transition-colors",
          dark
            ? "border-cream/25 bg-transparent text-cream placeholder:text-cream/40 focus:border-saffron"
            : "border-ink bg-cream text-ink placeholder:text-ink-faint focus:border-clay",
        )}
      />
      <button
        type="submit"
        className={cx(
          "rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors",
          dark
            ? "bg-saffron text-ink hover:bg-cream"
            : "bg-ink text-cream hover:bg-clay",
        )}
      >
        Subscribe
      </button>
    </form>
  );
}
