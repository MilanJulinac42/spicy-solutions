import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { VoicePricing } from "@/components/pricing/VoicePricing";

const MissedCallsCalculator = dynamic(() => import("@/components/sections/MissedCallsCalculator").then(m => ({ default: m.MissedCallsCalculator })), { ssr: true });
const HomeSteps = dynamic(() => import("@/components/sections/HomeSteps").then(m => ({ default: m.HomeSteps })), { ssr: true });
const HomeAbout = dynamic(() => import("@/components/sections/HomeAbout").then(m => ({ default: m.HomeAbout })), { ssr: true });
const HomeServices = dynamic(() => import("@/components/sections/HomeServices").then(m => ({ default: m.HomeServices })), { ssr: true });
const WorkPreview = dynamic(() => import("@/components/sections/WorkPreview").then(m => ({ default: m.WorkPreview })), { ssr: true });
const HomeFaq = dynamic(() => import("@/components/sections/HomeFaq").then(m => ({ default: m.HomeFaq })), { ssr: true });
const CTABanner = dynamic(() => import("@/components/sections/CTABanner").then(m => ({ default: m.CTABanner })), { ssr: true });

// The home page sells one thing, the phone assistant: hear it, what it costs,
// does it pay off, how it goes, who is behind it. Everything else Solvera
// makes comes after that, next to the finished work that proves it.
export default function HomePage() {
  return (
    <>
      <Hero />
      <VoicePricing />
      <MissedCallsCalculator />
      <HomeSteps />
      <HomeAbout />
      <HomeServices />
      <WorkPreview />
      <HomeFaq />
      <CTABanner variant="voice" />
    </>
  );
}
