import Navbar from "@/components/UserComp/Common/Navbar";
import { PaginatedHeroesData } from "@/models/hero";
import HomeHeroSection from "./Hero/HomeHeroSection";
import FeaturedProjectsSection from "./FeaturedProjectsSection";
import PopularAreasSection from "./PopularAreasSection";
import WhyBlueHorizonSection from "./WhyBlueHorizonSection";
import HotOffersSection from "./HotOffersSection";
import FeaturedStandaloneSection from "./FeaturedStandaloneSection";
import FeaturedResalesSection from "./FeaturedResalesSection";
import PopularRentalLocationsSection from "./PopularRentalLocationsSection";
import UnitsForRentSection from "./UnitsForRentSection";
import HomeBlogsSection from "./HomeBlogsSection";
import FaqsSection from "./FaqsSection";
import DreamHomeSection from "./DreamHomeSection";
import Footer from "@/components/UserComp/Common/Footer";

interface HomePageProps {
  initialHeroes?: PaginatedHeroesData;
}

export default function HomePage({ initialHeroes }: HomePageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white overflow-x-clip w-full">
      {/* Header Navigation */}
      <Navbar />

      {/* Main Page Content */}
      <main className="flex-1 w-full overflow-x-clip">
        <HomeHeroSection initialHeroes={initialHeroes} />
        <PopularAreasSection />
        <FeaturedProjectsSection />
        <WhyBlueHorizonSection />
        <HotOffersSection />
        <FeaturedStandaloneSection />
        <FeaturedResalesSection />
        <PopularRentalLocationsSection />
        <UnitsForRentSection />
        <HomeBlogsSection />
        <FaqsSection />
        <DreamHomeSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
