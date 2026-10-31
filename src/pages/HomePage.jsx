import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Proof } from "@/components/site/Proof";
import { Story } from "@/components/site/Story";
import { BeforeAfterComparison } from "@/components/site/BeforeAfterComparison";
import { VisualShowcase } from "@/components/site/VisualShowcase";
import { Reality } from "@/components/site/Reality";
import { IncomeCalculator } from "@/components/site/IncomeCalculator";
import { Modules } from "@/components/site/Modules";
import { Reviews } from "@/components/site/Reviews";
import { PricingPlans } from "@/components/site/PricingPlans";
import { Faq } from "@/components/site/Faq";
import { Closing } from "@/components/site/Closing";

export const HomePage = ({ onOpenCommunity }) => {
  return (
    <>
      <Hero />
      <Marquee />
      <Proof />
      <Story />
      <BeforeAfterComparison />
      <VisualShowcase onOpenCommunity={onOpenCommunity} />
      <Reality />
      <IncomeCalculator />
      <Modules />
      <Reviews />

      {/* 2-Tier Pricing Comparison: Inner Circle (Rp 50k) vs Full Workshop (Rp 189k) */}
      <PricingPlans />

      <Faq />
      <Closing />
    </>
  );
};

export default HomePage;
