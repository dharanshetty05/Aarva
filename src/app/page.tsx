"use client";

import AboutAarva from "@/components/About";
import OurApproach from "@/components/Approach";
import FinalCTA from "@/components/FinalCTA";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";
import { Footer } from "@/components/Footer";
import SelectedWork from "@/components/SelectedWork";
import AreasWeServe from "@/components/ServiceAreas";
import TrustStrip from "@/components/TrustStrip";
import WhatWeDo from "@/components/WhatWeDo";
import { useCallback, useState } from "react";
import { Navbar } from "@/components/Navbar";
import Hero from "@/components/Hero";
import { IntroOverlay } from "@/components/IntroOverlay";

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  return (
    <>
    <main>
      <Navbar />
      <Hero />
      <IntroOverlay onComplete={handleIntroComplete} />
        <TrustStrip />
        <SelectedWork />
        <WhatWeDo />
        <OurApproach />
        <AboutAarva />
        <AreasWeServe />
        <FinalCTA />
        <Footer />
        <FloatingWhatsapp />
      </main>
    </>
  );
}
