"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { categories } from "@/data/categories";
import { cx } from "@/lib/format";

const sorts = [
  { value: "featured", label: "Featured" },
  { value: "new", label: "Just arrived" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Best rated" },
];

export function ShopFilters({
  emirates,
  resultCount,
}: {
  emirates: string[];
  resultCount: number;
}) {
  const router = useRouter();
  const params = useSearchParams();

  /** Writes one key to the query string, resetting it when set to null. */
  const setParam = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(params.toString());
      if (value === null || value === "") next.delete(key);
      else next.set(key, value);
      const query = next.toString();
      router.push(query ? `/shop?${query}` : "/shop", { scroll: false });
    },
    [params, router],
  );

  const category = params.get("category");
  const emirate = params.get("emirate");
  const sort = params.get("sort") ?? "featured";
  const madeToOrder = params.get("madeToOrder") === "1";
  const query = params.get("q");
  const hasFilters = Boolean(category || emirate || madeToOrder || query);

  return (
    <div className="space-y-8">
      <Group label="Category">
        <div className="flex flex-wrap gap-2">
          <Chip
            active={!category}
            onClick={() => setParam("category", null)}
            label="Everything"
          />
          {categories.map((item) => (
            <Chip
              key={item.slug}
              active={category === item.slug}
              onClick={() =>
                setParam("category", category === item.slug ? null : item.slug)
              }
              label={item.name}
            />
          ))}
        </div>
      </Group>

      <Group label="Where it's made">
        <div className="flex flex-wrap gap-2">
          <Chip
            active={!emirate}
            onClick={() => setParam("emirate", null)}
            label="Anywhere"
          />
          {emirates.map((item) => (
            <Chip
              key={item}
              active={emirate === item}
              onClick={() => setParam("emirate", emirate === item ? null : item)}
              label={item}
            />
          ))}
        </div>
      </Group>

      <Group label="How it's made">
        <Chip
          active={madeToOrder}
          onClick={() => setParam("madeToOrder", madeToOrder ? null : "1")}
          label="Made to order"
        />
      </Group>

      <div className="flex flex-col gap-4 border-t-2 border-dashed border-sand-deep pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-soft">
          <span className="font-bold text-ink">{resultCount}</span>{" "}
          {resultCount === 1 ? "piece" : "pieces"}
          {query && (
            <>
              {" "}
              for <span className="font-semibold text-ink">“{query}”</span>
            </>
          )}
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {hasFilters && (
            <button
              type="button"
              onClick={() => router.push("/shop", { scroll: false })}
              className="text-xs font-bold uppercase tracking-[0.14em] text-clay underline decoration-2 underline-offset-4"
            >
              Clear all
            </button>
          )}
          <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">
            Sort
            <select
              value={sort}
              onChange={(event) => setParam("sort", event.target.value)}
              className="rounded-full border-2 border-ink bg-cream px-4 py-2 text-xs font-semibold normal-case tracking-normal outline-none"
            >
              {sorts.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </div>
  );
}

function Group({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-ink-faint">
        {label}
      </legend>
      {children}
    </fieldset>
  );
}

function Chip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        "rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors",
        active
          ? "border-ink bg-ink text-cream"
          : "border-sand-deep bg-cream text-ink hover:border-ink",
      )}
    >
      {label}
    </button>
  );
}
