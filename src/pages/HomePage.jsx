import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesSection from "@/components/home/ServicesSection";
import NetworkSection from "@/components/home/NetworkSection";
import FleetSection from "@/components/home/FleetSection";
import ProcessSection from "@/components/home/ProcessSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import LocationsSection from "@/components/home/LocationsSection";
import CTASection from "@/components/home/CTASection";

import usePageTitle from "@/hooks/usePageTitle";

const HomePage = () => {
  usePageTitle(null);

  return (
    <main
      className="
        overflow-hidden
        bg-white
      "
    >
      <Hero />

      <TrustBar />

      <AboutPreview />

      <ServicesSection /> 

      <NetworkSection />

      <FleetSection />

      <ProcessSection />

      <WhyChooseUs />

      <LocationsSection />

      <CTASection />
    </main>
  );
};

export default HomePage;