import Hero from "@/src/components/Hero";
import Marquee from "@/src/components/Marquee";
import FeaturedCollections from "@/src/components/FeaturedCollections";
import VisualTextSection from "@/src/components/VisualTextSection";
import ProductGrid from "@/src/components/ProductGrid";
import CommunitySection from "@/src/components/CommunitySection";
import DigitalTreasure from "@/src/components/DigitalTreasure";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Marquee />
      <FeaturedCollections />
      <VisualTextSection />
      <ProductGrid />
      <DigitalTreasure />
      <CommunitySection />
    </main>
  );
}
