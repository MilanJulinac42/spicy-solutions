"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { siteConfig } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";

const WHATSAPP_URL = `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
  "Zdravo! Interesuje me besplatna konsultacija."
)}`;

/** Closing call to action: the page's one full-colour band, right before the paper footer. */
export function CTABanner({
  variant,
  copy,
  location = "cta_banner",
}: {
  variant?: "voice";
  copy?: { title: string; subtitle: string; button: string };
  location?: string;
}) {
  const t = useTranslations(variant === "voice" ? "Home.ctaVoice" : "Home.cta");
  const href = variant === "voice" ? "/probni-sajt?usluga=asistent" : "/probni-sajt";

  return (
    <section className="bg-[#B5311C] pb-24 pt-20 text-[#FFF6EC] md:pb-32 md:pt-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="text-balance text-4xl font-semibold leading-[1.05] md:text-6xl">
          {copy ? copy.title : <>{t("title")} <em className="accent-serif block">{t("accent")}</em></>}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-[17px] leading-relaxed md:text-lg">{copy?.subtitle ?? t("subtitle")}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={href}
            onClick={() =>
              trackEvent("cta_click", { cta_location: location, cta_label: variant === "voice" ? "trial_voice" : "trial", destination: href })
            }
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFF6EC] px-7 py-4 text-[15px] font-semibold text-[#2B221C] transition-colors hover:bg-white sm:w-auto"
          >
            {copy?.button ?? t("primary")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("contact_click", { channel: "whatsapp", cta_location: location })}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#FFF6EC]/60 px-7 py-4 text-[15px] font-semibold transition-colors hover:bg-[#FFF6EC]/10 sm:w-auto"
          >
            <SiWhatsapp className="h-4 w-4" />
            {t("whatsapp")}
          </a>
        </div>
      </div>
    </section>
  );
}
