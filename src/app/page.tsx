import { HeroSection } from "@/components/HeroSection";
import { ProductCatalog } from "@/components/ProductCatalog";
import { AdvantagesSection } from "@/components/AdvantagesSection";
import { GallerySection } from "@/components/GallerySection";
import { WhatsAppOrderConfigurator } from "@/components/WhatsAppOrderConfigurator";
import { WorkflowSection } from "@/components/WorkflowSection";
import { KalimantanCoverageSection } from "@/components/KalimantanCoverageSection";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";

export default function HomePage() {
  return (
    <>
      <JsonLd includeFaq />
      <HeroSection />
      <ProductCatalog />
      <AdvantagesSection />
      <GallerySection />
      <WhatsAppOrderConfigurator />
      <WorkflowSection />
      <KalimantanCoverageSection />
      <FaqSection />
    </>
  );
}
