"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

/**
 * Client-side basket.
 *
 * Multivendor carts split by seller, so lines carry their vendor and the
 * provider exposes a grouped view — every downstream surface (drawer, cart
 * page, checkout summary) reads the same grouping rather than regrouping.
 * Persisted to localStorage; swap for a server cart when checkout is real.
 */

export interface CartLine {
  slug: string;
  name: string;
  price: number;
  vendorSlug: string;
  vendorName: string;
  motif: string;
  palette: string;
  leadTimeDays: number;
  quantity: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  add: (line: Omit<CartLine, "quantity">, quantity?: number) => void;
  remove: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  byVendor: { vendorSlug: string; vendorName: string; lines: CartLine[] }[];
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "freejstore.cart.v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      // A corrupt or unavailable store just means starting with an empty cart.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Private browsing modes can refuse writes; the cart still works in memory.
    }
  }, [lines, hydrated]);

  // The drawer traps focus visually, so stop the page behind it from scrolling.
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const add = useCallback<CartContextValue["add"]>((line, quantity = 1) => {
    setLines((current) => {
      const existing = current.find((l) => l.slug === line.slug);
      if (existing) {
        return current.map((l) =>
          l.slug === line.slug ? { ...l, quantity: l.quantity + quantity } : l,
        );
      }
      return [...current, { ...line, quantity }];
    });
    setIsOpen(true);
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((current) => current.filter((l) => l.slug !== slug));
  }, []);

  const setQuantity = useCallback((slug: string, quantity: number) => {
    setLines((current) =>
      quantity <= 0
        ? current.filter((l) => l.slug !== slug)
        : current.map((l) => (l.slug === slug ? { ...l, quantity } : l)),
    );
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const groups = new Map<
      string,
      { vendorSlug: string; vendorName: string; lines: CartLine[] }
    >();
    for (const line of lines) {
      const group = groups.get(line.vendorSlug) ?? {
        vendorSlug: line.vendorSlug,
        vendorName: line.vendorName,
        lines: [],
      };
      group.lines.push(line);
      groups.set(line.vendorSlug, group);
    }

    return {
      lines,
      count: lines.reduce((sum, l) => sum + l.quantity, 0),
      subtotal: lines.reduce((sum, l) => sum + l.price * l.quantity, 0),
      isOpen,
      add,
      remove,
      setQuantity,
      clear: () => setLines([]),
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      byVendor: [...groups.values()],
    };
  }, [lines, isOpen, add, remove, setQuantity]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside a CartProvider");
  return context;
}
