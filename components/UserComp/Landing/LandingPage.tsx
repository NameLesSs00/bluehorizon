import MetaPixelProvider from "@/shared/providers/MetaPixelProvider";
import CatalogueConversionSection from "./CatalogueConversionSection";
import ClientReviewsSection from "./ClientReviewsSection";
import LandingAboutSection from "./LandingAboutSection";
import LandingBottomCtaSection from "./LandingBottomCtaSection";
import LandingFeaturedSection from "./LandingFeaturedSection";
import LandingNavbar from "./LandingNavbar";
import LeadQualificationSection from "./LeadQualificationSection";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-white">
      <MetaPixelProvider />
      <LandingNavbar />

      <main className="w-full flex-1 overflow-x-clip">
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
