"use client";

import FAQSection from "@/components/home/faq";
import { FeaturesSection } from "@/components/home/features";
import { HeroSection1 } from "@/components/home/hero-1";
import { HowItWorksSection } from "@/components/home/how-it-works";
import { PageFooter } from "@/components/layout-public/footer";
import { AppHeader } from "@/components/layout-public/header";
import { PageWrapper } from "@/components/layout-public/page-layout";

export default function LandingPage() {
  return (
    <PageWrapper>
      <AppHeader />
      <HeroSection1 />
      ‚
      <FeaturesSection />
      <HowItWorksSection />
      <FAQSection />
      <PageFooter />
    </PageWrapper>
  );
}
