import { Hero } from "@/components/home/Hero";
import {
  CategoryStrip,
  CommunityStrip,
  FamilyFeature,
  FeaturedProducts,
  MadeToOrderBand,
  PromiseBand,
  SellCta,
  StoriesPreview,
  Testimonials,
  VendorSpotlight,
} from "@/components/home/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryStrip />
      <PromiseBand />
      <FeaturedProducts />
      <VendorSpotlight />
      <FamilyFeature />
      <MadeToOrderBand />
      <Testimonials />
      <StoriesPreview />
      <SellCta />
      <CommunityStrip />
    </>
  );
}
