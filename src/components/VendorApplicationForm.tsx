"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { CraftArt } from "@/components/CraftArt";
import { categories } from "@/data/categories";

const emirates = [
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
  "Umm Al Quwain",
  "Elsewhere in the GCC",
];

/**
 * Seller application.
 *
 * There is no backend yet, so submission is captured client-side and
 * confirmed in place. Point `onSubmit` at a server action or form endpoint
 * when the vendor pipeline is built — the field names are already the ones a
 * vendor record needs.
 */
export function VendorApplicationForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="rounded-[2rem] border-2 border-ink bg-cream p-10 text-center">
        <div className="mx-auto h-28 w-24 overflow-hidden arch border-2 border-ink">
          <CraftArt motif="lantern" palette="saffron" seed="application-sent" />
        </div>
        <p className="hand-label mt-6 text-2xl">That is all we need for now</p>
        <h3 className="mt-2 text-3xl">Welcome to the street</h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
          Someone from the team reads every application personally — usually
          within three working days. If your craft is a good fit we will ask for
          photos and your one story next.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-[2rem] border-2 border-ink bg-cream p-8 lg:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" required />
        <Field label="Family or shop name" name="shopName" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="WhatsApp number" name="phone" type="tel" required />

        <Select label="Where you're based" name="emirate" options={emirates} />
        <Select
          label="What you make"
          name="craft"
          options={categories.map((c) => c.name)}
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="story"
          className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-ink-faint"
        >
          Tell us one true thing about your craft
        </label>
        <textarea
          id="story"
          name="story"
          rows={5}
          required
          placeholder="Who taught you? What is the oldest tool you still use? Why does it take as long as it takes?"
          className="w-full rounded-2xl border-2 border-ink bg-cream px-5 py-4 text-sm leading-relaxed outline-none transition-colors placeholder:text-ink-faint focus:border-clay"
        />
        <p className="mt-2 text-xs text-ink-faint">
          This becomes your shop story. It does not need to be polished — we help
          with that.
        </p>
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm text-ink-soft">
        <input
          type="checkbox"
          name="handmade"
          required
          className="mt-1 h-4 w-4 shrink-0 accent-[#c4562c]"
        />
        I confirm everything I list is made, grown or blended by my family or
        workshop.
      </label>

      <Button type="submit" size="lg" className="mt-8 w-full">
        Send application
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-ink-faint"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-full border-2 border-ink bg-cream px-5 py-3 text-sm outline-none transition-colors focus:border-clay"
      />
    </div>
  );
}

function Select({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-ink-faint"
      >
        {label}
      </label>
      <select
        id={name}
        name={name}
        className="w-full rounded-full border-2 border-ink bg-cream px-5 py-3 text-sm outline-none transition-colors focus:border-clay"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}
