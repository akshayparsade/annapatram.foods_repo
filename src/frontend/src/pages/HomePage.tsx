import { EnquirySection } from "@/components/EnquirySection";
import { ExploreCards } from "@/components/ExploreCards";
import { FestivalSpecials } from "@/components/FestivalSpecials";
import { Hero } from "@/components/Hero";
import { KitchenSection } from "@/components/KitchenSection";
import { MascotBand } from "@/components/MascotBand";
import { MenuSection } from "@/components/MenuSection";
import { TrustSection } from "@/components/TrustSection";
import { WhatsAppSection } from "@/components/WhatsAppSection";

export function HomePage() {
  return (
    <div data-ocid="home.page">
      <Hero />
      <ExploreCards />
      <TrustSection />
      <MenuSection />
      <FestivalSpecials />
      <MascotBand />
      <WhatsAppSection />
      <KitchenSection />
      <EnquirySection />
    </div>
  );
}
