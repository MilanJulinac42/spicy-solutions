"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaqItem } from "@/components/ui/FaqItem";
import { Container } from "@/components/ui/Container";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const items = ["robot", "mistake", "number", "timeline", "contract"];

export function HomeFaq() {
  const t = useTranslations("HomeFaq");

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
          {items.map((key) => (
            <motion.div key={key} variants={fadeInUp}>
              <FaqItem question={t(`items.${key}.question`)} answer={t(`items.${key}.answer`)} defaultOpen={key === "robot"} />
            </motion.div>
          ))}
        </motion.div>
        </div>
      </Container>
    </section>
  );
}
