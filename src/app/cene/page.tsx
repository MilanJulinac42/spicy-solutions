import type { Metadata } from "next";
import { PricingView } from "@/components/pricing/PricingView";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Cene — AI telefonski asistent, sajtovi i poslovni sistemi",
  description:
    "AI telefonski asistent od 490€ i od 119€ mesečno, sajt od 350€ za 7 dana, poslovni sistemi od 1.500€. Besplatna probna verzija pre plaćanja.",
  alternates: { canonical: "https://www.solveradev.rs/cene" },
  openGraph: {
    title: "Cene — Solvera",
    description: "AI telefonski asistent od 490€, sajt od 350€. Besplatna probna verzija pre plaćanja.",
    url: "https://www.solveradev.rs/cene",
    type: "website",
  },
};

export default function PricingPage() {
  return (
    <>
      <PricingView />
      <div className="pt-24 md:pt-32">
        <CTABanner />
      </div>
    </>
  );
}
