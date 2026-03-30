"use client";

import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { TrustBar } from "@/components/trust-bar";
import { DashboardPreview } from "@/components/dashboard-preview";
import { Features } from "@/components/features";
import { HowItWorks } from "@/components/how-it-works";
import { ModulesDetail } from "@/components/modules-detail";
import { Metrics } from "@/components/metrics";
import { Pricing } from "@/components/pricing";
import { Testimonials } from "@/components/testimonials";
import { FAQ } from "@/components/faq";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <DashboardPreview />
      <Features />
      <HowItWorks />
      <ModulesDetail />
      <Metrics />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTASection />
      <Footer />
    </>
  );
}
