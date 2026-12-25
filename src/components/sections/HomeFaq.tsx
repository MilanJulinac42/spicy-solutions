"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const items = ["robot", "mistake", "number", "timeline", "contract"];

export function HomeFaq() {
  const t = useTranslations("HomeFaq");
  const [open, setOpen] = useState<string | null>("robot");

  return (
    <section className="py-24 md:py-32 border-t border-border-default">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-3xl font-semibold leading-[1.1] text-foreground md:text-5xl">
            {t("title")} <em className="accent-serif block text-spicy-300">{t("accent")}</em>
          </h2>
          <Link
            href="/kontakt"
            className="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold text-foreground underline decoration-spicy-300/60 underline-offset-4 hover:decoration-spicy-300"
          >
            {t("cta")}
          </Link>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="divide-y divide-border-default border-y border-border-default"
        >
          {items.map((key) => {
            const isOpen = open === key;
            return (
              <motion.div
                key={key}
                variants={fadeInUp}
                className="overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : key)}
                  aria-expanded={isOpen}
                  className="group w-full flex items-center gap-6 text-left py-6 cursor-pointer"
                >
                  <span className="text-base md:text-lg font-medium text-foreground flex-1 group-hover:text-spicy-100 transition-colors">
                    {t(`items.${key}.question`)}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-spicy-300 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pr-10 text-[15px] md:text-base text-foreground-muted leading-relaxed">
                        {t(`items.${key}.answer`)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
        </div>
      </Container>
    </section>
  );
}
