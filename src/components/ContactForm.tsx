"use client";

import { useState } from "react";
import { Button } from "@/components/ui";

const topics = [
  "An order I've placed",
  "Delivery & lead times",
  "Returns",
  "Selling on Freejstore",
  "Press & partnerships",
  "Something else",
];

/**
 * Contact form. No mail transport is wired up yet — swap `onSubmit` for a
 * server action once an inbox or ticketing provider is chosen.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div
        role="status"
        className="rounded-[2rem] border-2 border-ink bg-palm-soft p-10 text-center"
      >
        <p className="hand-label text-2xl text-palm">Message received</p>
        <h3 className="mt-2 text-2xl">We'll be in touch</h3>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">
          A real person replies to everything, usually the same day and always
          within two.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
      className="rounded-[2rem] border-2 border-ink bg-cream p-8 lg:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-ink-faint"
          >
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            className="w-full rounded-full border-2 border-ink bg-cream px-5 py-3 text-sm outline-none transition-colors focus:border-clay"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-ink-faint"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            className="w-full rounded-full border-2 border-ink bg-cream px-5 py-3 text-sm outline-none transition-colors focus:border-clay"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-topic"
          className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-ink-faint"
        >
          What's it about?
        </label>
        <select
          id="contact-topic"
          name="topic"
          className="w-full rounded-full border-2 border-ink bg-cream px-5 py-3 text-sm outline-none transition-colors focus:border-clay"
        >
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-ink-faint"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          className="w-full rounded-2xl border-2 border-ink bg-cream px-5 py-4 text-sm leading-relaxed outline-none transition-colors focus:border-clay"
        />
      </div>

      <Button type="submit" size="lg" className="mt-8 w-full">
        Send message
      </Button>
    </form>
  );
}
