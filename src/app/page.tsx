"use client";

import { useRef } from "react";
import Navbar from "@/components/Navbar";
import ScrollCanvas from "@/components/ScrollCanvas";
import OverlayText from "@/components/OverlayText";
import SpecsSection from "@/components/SpecsSection";
import Footer from "@/components/Footer";

export default function Home() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  return (
    <main className="bg-[#050505]">
      <Navbar />

      {/* Scroll-driven image sequence section */}
      <div ref={scrollContainerRef} style={{ height: "500vh" }} id="overview">
        <ScrollCanvas scrollContainerRef={scrollContainerRef} />
        <OverlayText scrollContainerRef={scrollContainerRef} />
      </div>

      {/* Specs Section */}
      <SpecsSection />

      {/* Footer & CTA */}
      <Footer />
    </main>
  );
}
