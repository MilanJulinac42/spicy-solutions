"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { START_EVENT } from "@/components/voice/FornoDemo";
import { VoiceDemos } from "@/components/voice/VoiceDemos";
import { trackEvent } from "@/lib/analytics";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="relative overflow-hidden">
      {/* Soft metallic light from the top-right — the only atmosphere. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(900px 520px at 78% 18%, rgba(214,186,140,0.10), transparent 60%), radial-gradient(700px 420px at 10% 90%, rgba(255,255,255,0.03), transparent 60%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="grid lg:grid-cols-[1fr_1.05fr] gap-14 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="inline-flex items-center gap-2 rounded-full border border-border-default bg-surface-secondary/80 px-3.5 py-1.5 text-xs font-medium text-foreground-secondary"
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--metal-champagne)" }} />
              {t("eyebrow")}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.05 }}
              className="mt-7 text-[2.6rem] leading-[1.05] sm:text-5xl xl:text-6xl font-semibold text-foreground text-balance"
            >
              {t("title")}{" "}
              <em className="accent-serif text-metal-sheen block mt-1 text-[1.08em]">
                {t("titleHighlight")}
              </em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.15 }}
              className="mt-7 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-foreground-muted leading-relaxed text-pretty"
            >
              {t("subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.25 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
            >
              {/* Starts the call within the click, so the browser allows mic and sound. */}
              <button
                onClick={() => {
                  trackEvent("cta_click", { cta_location: "hero", cta_label: "voice_demo", destination: "#demo" });
                  document.getElementById("demo")?.scrollIntoView({ behavior: "smooth", block: "center" });
                  window.dispatchEvent(new Event(START_EVENT));
                }}
                className="btn-metal w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-[15px] font-semibold"
              >
                <Phone className="w-4 h-4" />
                {t("cta")}
              </button>
              <Link
                href="/probni-sajt?usluga=asistent"
                onClick={() =>
                  trackEvent("cta_click", {
                    cta_location: "hero",
                    cta_label: "trial_voice",
                    destination: "/probni-sajt?usluga=asistent",
                  })
                }
                className="btn-matte group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-[15px] font-semibold"
              >
                {t("ctaTrial")}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3"
            >
              {(["price", "trial", "direct"] as const).map((k) => (
                <li key={k} className="inline-flex items-center gap-2 text-sm text-foreground-secondary">
                  <Check className="w-4 h-4 text-spicy-300" />
                  {t(`facts.${k}`)}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            id="demo"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
            className="scroll-mt-28 min-w-0"
          >
            <VoiceDemos />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
