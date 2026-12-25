"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Phone, Play } from "lucide-react";
import { EXAMPLE_EVENT, START_EVENT } from "@/components/voice/FornoDemo";
import { VoiceDemos } from "@/components/voice/VoiceDemos";
import { trackEvent } from "@/lib/analytics";

const ease = [0.22, 1, 0.36, 1] as const;

/** Both start inside the click itself, so the browser allows the mic and the sound. */
function openDemo(event: string, label: string) {
  trackEvent("cta_click", { cta_location: "hero", cta_label: label, destination: "#demo" });
  document.getElementById("demo")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  window.dispatchEvent(new Event(event));
}

/** A Friday evening in a pizzeria: the phone rings, hands are in the dough, the receipt prints anyway. */
export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="relative overflow-hidden">
      {/* Warm light from the oven side of the room. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(760px 560px at 82% 62%, rgba(198,58,33,0.17), transparent 65%), radial-gradient(620px 420px at 64% 20%, rgba(232,164,88,0.09), transparent 62%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="grid lg:grid-cols-[1fr_1.15fr] gap-14 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="inline-flex items-center gap-3 font-mono text-sm text-foreground-secondary"
            >
              <Phone aria-hidden="true" className="phone-ring h-5 w-5 text-[#F0785C]" />
              {t("eyebrow")}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.05 }}
              className="mt-7 text-[2.6rem] leading-[1.05] sm:text-5xl xl:text-[3.4rem] font-semibold text-foreground text-balance"
            >
              {t("title")}{" "}
              <em className="accent-serif block mt-1 text-[1.08em] text-[#F0785C]">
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
              <button
                onClick={() => openDemo(START_EVENT, "voice_demo")}
                className="btn-tomato w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-[15px] font-semibold"
              >
                <Phone className="w-4 h-4" />
                {t("cta")}
              </button>
              <button
                onClick={() => openDemo(EXAMPLE_EVENT, "voice_example")}
                className="btn-matte w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-[15px] font-semibold"
              >
                <Play className="w-4 h-4" />
                {t("ctaExample")}
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 text-sm text-foreground-muted"
            >
              {t("note")}{" "}
              <Link
                href="/probni-sajt?usluga=asistent"
                onClick={() => trackEvent("cta_click", { cta_location: "hero", cta_label: "trial_voice", destination: "/probni-sajt?usluga=asistent" })}
                className="group inline-flex items-center gap-1.5 font-semibold text-foreground underline decoration-[#F0785C]/60 underline-offset-4 hover:decoration-[#F0785C]"
              >
                {t("ctaTrial")}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.p>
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
