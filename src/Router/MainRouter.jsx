import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import AviationLoader from "../Components/Loader";
import CabinCrewPage from "../Components/CabinCrewPage";
import GroundHandlingPage from "../Components/GroundHandlingPage";
import AirportOperationsPage from "../Components/AirportOperationsPage";
import CommercialPilotPage from "../Components/CommercialPilotPage";
import AviationServicePage from "../Components/AviationServicePage";
import CorporateTrainingServicePage from "../Components/CorporateTrainingServicePage";
import ContactUsPage from "../Components/ContactUsPage";
import RefinedAboutSection from "../Components/Aboutskillbrink";

// Lazy-load the landing page so its bundle (and everything it pulls in)
// only downloads once we actually need it — not blocking first paint.
const LandingPage = lazy(() => import("../Components/LandingPage"));

const MainRouter = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Kick off the LandingPage chunk download as soon as the loader mounts,
  // so by the time the progress bar finishes the component is already
  // cached and there's no second "blank" flash while Suspense resolves.
  useEffect(() => {
    import("../Components/LandingPage");
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <div className="relative min-h-screen bg-white">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loader"
            exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
          >
            <AviationLoader onComplete={handleLoaderComplete} />
          </motion.div>
        ) : (
          // LandingPage only mounts here, after the loader has finished —
          // so any entrance animations inside it (initial -> animate) fire
          // for the first time right now, not hidden behind the loader.
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <Suspense fallback={null}>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/aboutus" element={<RefinedAboutSection/>}/>
                <Route path="/courses/cabin-crew" element={<CabinCrewPage/>}/>
                <Route path="/courses/ground-handling" element={<GroundHandlingPage/>}/>
                <Route path="/courses/airport-operations" element={<AirportOperationsPage/>}/>
                <Route path="/courses/commercial-pilot" element={<CommercialPilotPage/>}/>
                <Route path="/services/aviation" element={<AviationServicePage/>}/>
                <Route path="/services/corporate-training" element={<CorporateTrainingServicePage/>}/>
                <Route path="/contact" element={<ContactUsPage/>}/>
              </Routes>
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MainRouter;