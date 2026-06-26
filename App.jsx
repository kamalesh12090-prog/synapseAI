import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureSection from "./components/FeatureSection";
import PricingSection from "./components/PricingSection";
import SocialProof from "./components/SocialProof";
import Footer from "./components/Footer";
import "./App.css";

// Page loader — must complete within 500ms per brief
function PageLoader({ done }) {
  return (
    <div className={`page-loader${done ? " page-loader--done" : ""}`} role="status" aria-label="Loading">
      <div className="loader-ring" aria-hidden="true" />
    </div>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);

  // Start entry orchestration within 500ms
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 420);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {!loaded && <PageLoader done={false} />}

      <div className={`app${loaded ? " app--visible" : ""}`}>
        {/* Semantic HTML structure */}
        <Navbar />

        <main id="main-content" tabIndex={-1}>
          <Hero />
          <FeatureSection />
          <SocialProof />
          <PricingSection />
        </main>

        <Footer />
      </div>
    </>
  );
}
