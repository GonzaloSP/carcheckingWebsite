'use client';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '../sections/Navigation';
import HeroSection from '../sections/HeroSection';
import WhyInspectSection from '../sections/WhyInspectSection';
import WhatWeCheckSection from '../sections/WhatWeCheckSection';
import HowItWorksSection from '../sections/HowItWorksSection';
import CoverageSection from '../sections/CoverageSection';
import ServicesSection from '../sections/ServicesSection';
import MultasToolsSection from '../sections/MultasToolsSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import RevisionFaqSection from '../sections/RevisionFaqSection';
import SampleReportSection from '../sections/SampleReportSection';
import BookingSection from '../sections/BookingSection';
import FooterSection from '../sections/FooterSection';

gsap.registerPlugin(ScrollTrigger);

function HomePage() {
  // Global scroll snap for pinned sections
  useEffect(() => {
    let snapTrigger: ScrollTrigger | null = null;

    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter((st) => st.vars.pin)
        .sort((a, b) => a.start - b.start);

      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map((st) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center:
          (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      // Important: only kill the snap trigger on unmount.
      // Killing *all* ScrollTriggers here breaks other routes (e.g. /solicitar-turno)
      // because those pages also use ScrollTrigger for fade-in.
      snapTrigger = ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(
              (r) => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;

            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      snapTrigger?.kill();
    };
  }, []);

  return (
      <div className="relative bg-[#0B0B0D] min-h-screen">
        <div className="grain-overlay" />
        <Navigation />
        <main className="relative">
          <HeroSection />
          <WhyInspectSection />
          <ServicesSection />
          <WhatWeCheckSection />
          <HowItWorksSection />
          <SampleReportSection />
          <CoverageSection />
          <RevisionFaqSection />
          <TestimonialsSection />
          <BookingSection />
          {/* Multas tools stay on the homepage (internal links to the jurisdiction pages) but sit
              below the inspection content: the homepage is the page for "revisión de autos usados". */}
          <MultasToolsSection />
          <FooterSection />
        </main>
      </div>
  );
}

export default HomePage;
