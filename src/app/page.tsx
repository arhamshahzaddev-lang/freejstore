import { Hero } from "@/components/home/Hero";
import { MarqueeRibbon } from "@/components/MarqueeRibbon";
import {
  CategoryStrip,
  CommunityGallery,
  CommunityStrip,
  FamilyFeature,
  FeaturedProducts,
  MadeToOrderBand,
  PromiseBand,
  SellCta,
  StoriesPreview,
  Testimonials,
  VendorSpotlight,
  Workshops,
} from "@/components/home/Sections";
import { vendors } from "@/lib/catalog";

export default function HomePage() {
  const families = vendors.map((vendor) => vendor.name);
  const crafts = vendors.map((vendor) => vendor.craft);

  return (
    <>
      <Hero />
      <CategoryStrip />
      <PromiseBand />
      <FeaturedProducts />
      {/* The roster as a section break — the names are the decoration. */}
      <MarqueeRibbon top={families} bottom={crafts} className="bg-cream" />
      <VendorSpotlight />
      <FamilyFeature />
      <MadeToOrderBand />
      <Workshops />
      <Testimonials />
      <StoriesPreview />
      <SellCta />
      <CommunityGallery />
      <CommunityStrip />
    </>
  );
}
