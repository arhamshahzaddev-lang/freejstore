import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Your basket",
  description: "Review your Freejstore basket, grouped by the family who made each piece.",
};

export default function CartPage() {
  return (
    <>
      <PageHeader
        eyebrow="nearly there"
        title="Your basket"
        intro="Grouped by family, because that is how it ships. Each shop sends their own work directly to you."
        crumbs={[{ href: "/cart", label: "Basket" }]}
      />
      <CartView />
    </>
  );
}
