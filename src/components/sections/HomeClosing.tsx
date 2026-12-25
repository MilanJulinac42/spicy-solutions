"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight, Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { siteConfig } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";

const WHATSAPP_URL = `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}?text=${encodeURIComponent("Zdravo! Zanima me telefonski asistent.")}`;
const TRIAL = "/probni-sajt?usluga=asistent";

/** The Friday from the hero comes round again. */
export function HomeClosing() {
  const t = useTranslations("Home.closing");

  return (
    <section className="bg-[#B5311C] pb-24 pt-20 text-[#FFF6EC] md:pb-32 md:pt-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="inline-flex items-center gap-3 font-mono text-sm">
          <Phone aria-hidden="true" className="phone-ring h-5 w-5" />
          {t("eyebrow")}
        </p>
        <h2 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] md:text-6xl">
          {t("title")} <em className="accent-serif block">{t("accent")}</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-[17px] leading-relaxed md:text-lg">{t("subtitle")}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={TRIAL}
            onClick={() => trackEvent("cta_click", { cta_location: "home_closing", cta_label: "trial_voice", destination: TRIAL })}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFF6EC] px-7 py-4 text-[15px] font-semibold text-[#2B221C] transition-colors hover:bg-white sm:w-auto"
          >
            {t("primary")}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("contact_click", { channel: "whatsapp", cta_location: "home_closing" })}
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
