import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import DevelopmentPillars from "./components/DevelopmentPillars";
import ImpactMetrics from "./components/ImpactMetrics";
import SuccessStories from "./components/SuccessStories";
import Gallery from "./components/Gallery";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import VillageDashboard from "./components/VillageDashboard";
import CitizenServices from "./components/CitizenServices";

function App() {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("language") || "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  return (
    <>
      <Navbar
        language={language}
        setLanguage={setLanguage}
      />

      <Hero language={language} />

      <DevelopmentPillars language={language} />

      <VillageDashboard language={language} />

      <CitizenServices language={language} />

      <ImpactMetrics language={language} />

      <SuccessStories language={language} />

      <Gallery language={language} />

      <CTA language={language} />

      <Footer language={language} />
    </>
  );
}

export default App;