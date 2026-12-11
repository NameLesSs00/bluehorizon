import MetaPixelProvider from "@/shared/providers/MetaPixelProvider";
import { PaginatedHeroesData } from "@/models/hero";
import CatalogueConversionSection from "./CatalogueConversionSection";
import ClientReviewsSection from "./ClientReviewsSection";
import LandingAboutSection from "./LandingAboutSection";
import LandingBottomCtaSection from "./LandingBottomCtaSection";
import LandingFeaturedSection from "./LandingFeaturedSection";
import LandingHeroSection from "./LandingHeroSection";
import LandingNavbar from "./LandingNavbar";
import LeadQualificationSection from "./LeadQualificationSection";

interface LandingPageProps {
  initialHeroes?: PaginatedHeroesData;
}

export default function LandingPage({ initialHeroes }: LandingPageProps) {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-white">
      <MetaPixelProvider />
      <LandingNavbar />

      <main className="w-full flex-1 overflow-x-clip">
        <LandingHeroSection initialHeroes={initialHeroes} />
        <LandingFeaturedSection />
        <CatalogueConversionSection />
        <LeadQualificationSection />
        <LandingAboutSection />
        <ClientReviewsSection />
        <LandingBottomCtaSection />
      </main>
    </div>
  );
}
