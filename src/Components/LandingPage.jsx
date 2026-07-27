import React, { useState, useEffect } from "react";
import AboutSection from "./AboutSection";
import AviationHubPage from "./AviationHubPage";
import Hero from "./Herosection";
import PlacementGridSection from "./placementCards";
import PremiumFooterSection from "./PremiumFooterSection";
import TrustAndPillars from "./TrustBanner";
import LeadPopupModal from "./LeadPopupModal";
import StudentMarqueeSection from "./StudentMarqueeSection";
import InfiniteTestimonialMarquee from "./testimonials";

const LandingPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Automatically open the popup modal after 3 seconds
    const timer = setTimeout(() => {
      setIsModalOpen(true);
    }, 3000);

    // Clean up timer if user navigates away before 3 seconds
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <Hero />
      <AboutSection />
      <AviationHubPage />
      <StudentMarqueeSection />
      <PlacementGridSection />
      <TrustAndPillars />
      <InfiniteTestimonialMarquee />
      <PremiumFooterSection />

      {/* Auto Pop-up Lead Form */}
      <LeadPopupModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default LandingPage;
