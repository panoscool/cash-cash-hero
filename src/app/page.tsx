"use client";

import FAQSection from "@/components/home/faq";
import { FeaturesSection } from "@/components/home/features";
import { HeroSection1 } from "@/components/home/hero-1";
import { HowItWorksSection } from "@/components/home/how-it-works";
import { AppHeader } from "@/components/layout-public/header";
import { PageFooter } from "@/components/layout-public/footer";
import { PageWrapper } from "@/components/layout-public/page-layout";
import { Typography } from "@mui/material";

export default function LandingPage() {
  return (
    <PageWrapper>
      <AppHeader />

      <Typography
        sx={{
          textAlign: "center",
          backgroundColor: "black",
          color: "white",
          padding: 1,
        }}
      >
        Coming soon! Cash Cash Hero is currently in development. Stay tuned for updates!
      </Typography>

      <HeroSection1 />

      <FeaturesSection />

      <HowItWorksSection />

      <FAQSection />

      <PageFooter />
    </PageWrapper>
  );
}
