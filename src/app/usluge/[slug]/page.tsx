"use client";

import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Globe,
  Building2,
  Phone,
  ArrowRight,
  Monitor,
  ShoppingCart,
  LayoutDashboard,
  FileText,
  Smartphone,
  Search,
  Zap,
  PenTool,
  Code2,
  Shield,
  BarChart3,
  Users,
  GitBranch,
  BookOpen,
  MessageSquare,
  Database,
  Bot,
  Cpu,
  Link2,
  RefreshCw,
  Clock,
  Bell,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FaqItem } from "@/components/ui/FaqItem";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/sections/CTABanner";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { niches } from "@/data/niches";
import { services } from "@/data/services";
import { ServiceIllustration } from "@/components/features/ServiceIllustration";
import { ChatDemoCTA } from "@/components/sections/ChatDemoCTA";
import { ChatbotPricing } from "@/components/sections/ChatbotPricing";
import { VoiceDemoBooking } from "@/components/sections/VoiceDemoBooking";
import { VoiceDemos } from "@/components/voice/VoiceDemos";
import { START_EVENT } from "@/components/voice/FornoDemo";
import { PriceReceipt } from "@/components/pricing/PriceReceipt";
import { Work } from "@/components/sections/Work";
import Link from "next/link";
import { notFound } from "next/navigation";

const serviceIcons: Record<string, React.ElementType> = {
  websites: Globe,
  enterprise: Building2,
  chatbot: MessageSquare,
  voice: Phone,
  aiIntegrations: Sparkles,
};

const featureIconsMap: Record<string, React.ElementType[]> = {
  chatbot: [Database, Users, Globe, Zap, BarChart3],
  voice: [Bot, Phone, MessageSquare, Link2, FileText],
  aiIntegrations: [FileText, GitBranch, Clock, Cpu, Link2],
  websites: [Smartphone, Search, Zap, PenTool, Code2],
  enterprise: [GitBranch, BarChart3, Shield, RefreshCw, BookOpen],
};

const exampleIconsMap: Record<string, React.ElementType[]> = {
  chatbot: [MessageSquare, Bot, ShoppingCart, BookOpen],
  voice: [Phone, Clock, Bell, Users],
  aiIntegrations: [FileText, MessageSquare, Clock, Cpu],
  websites: [Monitor, ShoppingCart, LayoutDashboard, FileText],
  enterprise: [Building2, LayoutDashboard, BarChart3, Globe],
};

const ease = [0.22, 1, 0.36, 1] as const;

const trialFor: Record<string, string> = {
  websites: "sajt",
  enterprise: "sistem",
  chatbot: "asistent",
  voice: "asistent",
  aiIntegrations: "asistent",
};

const VOICE_READING = [
  { href: "/blog/ai-recepcioner-pretplata-ili-po-meri", label: "Gotova pretplata ili asistent po meri?" },
  { href: "/blog/koliko-kosta-ai-telefonski-asistent", label: "Koliko košta AI telefonski asistent" },
  { href: "/blog/sta-ai-moze-a-sta-ne-na-telefonu", label: "Šta može, a šta ne može da preuzme" },
  { href: "/blog/propusteni-pozivi-kostaju", label: "Koliko vas koštaju propušteni pozivi" },
];

export default function ServicePage() {
  const params = useParams();
  const slug = params.slug as string;
  const t = useTranslations();

  const service = services.find((s) => s.id === slug);
  if (!service) notFound();

  const Icon = serviceIcons[slug] || Globe;
  const others = services.filter((s) => s.id !== slug);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(900px 480px at 80% 10%, rgba(240,120,92,0.09), transparent 62%)" }}
        />
        <Container className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease }}
            >
              <Link
                href="/usluge"
                className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-foreground transition-colors"
              >
                <ArrowRight className="h-4 w-4 rotate-180 text-spicy-300" />
                {t("Services.title")}
              </Link>
              <div className="mt-8 flex items-center gap-4">
                <span className="medallion h-12 w-12 rounded-2xl flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <h1 className="mt-6 text-4xl md:text-5xl lg:text-[3.4rem] font-semibold leading-[1.05] text-foreground text-balance">
                {t(`Services.${slug}.title`)}
              </h1>
              <p className="mt-6 text-base md:text-lg leading-relaxed text-foreground-muted text-pretty max-w-xl">
                {t(`Services.${slug}.detail.extendedDescription`)}
              </p>
              <p className="mt-6 inline-flex rounded-full border border-border-default px-4 py-2 text-sm font-semibold text-spicy-200">
                {t(`ServicesOverview.${slug}.price`)}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                {slug === "voice" && (
                  <button
                    onClick={() => {
                      document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
                      window.dispatchEvent(new Event(START_EVENT));
                    }}
                    className="btn-metal inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-[15px] font-semibold"
                  >
                    <Phone className="h-4 w-4" />
                    Razgovarajte sa asistentom
                  </button>
                )}
                <Link
                  href={`/probni-sajt?usluga=${trialFor[slug] ?? "sajt"}`}
                  className={`${slug === "voice" ? "btn-matte" : "btn-metal"} group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-[15px] font-semibold`}
                >
                  {t(`Services.${slug}.detail.ctaText`)}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                {slug !== "voice" && (
                  <Link
                    href="/cene"
                    className="btn-matte inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-[15px] font-semibold"
                  >
                    {t("Home.services.pricesLink")}
                  </Link>
                )}
              </div>
            </motion.div>

            <motion.div
              id={slug === "voice" ? "demo" : undefined}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.15 }}
              className={slug === "voice" ? "scroll-mt-28" : undefined}
            >
              {/* The voice page shows the real agent here rather than a mocked
                  call: it's the same space, but proof instead of illustration. */}
              {slug === "voice" ? <VoiceDemos /> : <ServiceIllustration serviceId={slug} />}
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Live chatbot demo — only on the chatbot service page */}
      {slug === "chatbot" && (
        <section className="pb-8">
          <Container>
            <ChatDemoCTA />
          </Container>
        </section>
      )}

      {/* What you get */}
      <section className="py-24 md:py-28 border-t border-border-default">
        <Container>
          <SectionHeading
            eyebrow={t("Services.featuresHeading")}
            title={t(`Services.${slug}.description`)}
            centered={false}
            className="[&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:lg:text-[2.1rem] [&_h2]:leading-snug max-w-4xl"
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-x-14 md:grid-cols-2"
          >
            {service.features.map((featureKey, index) => {
              const featureIcons = featureIconsMap[slug] || featureIconsMap.websites;
              const FeatureIcon = featureIcons[index] || Globe;
              return (
                <motion.div key={featureKey} variants={fadeInUp} className="flex items-start gap-4 border-t border-dashed border-[#4A443E] py-5">
                  <FeatureIcon className="mt-1 h-[18px] w-[18px] shrink-0 text-spicy-300" />
                  <p className="text-[17px] leading-relaxed text-foreground">{t(featureKey)}</p>
                </motion.div>
              );
            })}
          </motion.div>
          <p className="accent-serif mt-12 max-w-3xl text-2xl leading-snug text-spicy-300 md:text-3xl">
            {t(`Services.${slug}.comparison`)}
          </p>
        </Container>
      </section>

      {/* Examples */}
      <section className="py-24 md:py-28 border-t border-border-default bg-surface-secondary">
        <Container>
          <SectionHeading title={t(`Services.${slug}.detail.examplesTitle`)} centered={false} />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-x-14 md:grid-cols-2"
          >
            {["e1", "e2", "e3", "e4"].map((key, index) => {
              const icons = exampleIconsMap[slug] || exampleIconsMap.websites;
              const ExIcon = icons[index];
              return (
                <motion.div key={key} variants={fadeInUp} className="flex items-start gap-5 border-t border-dashed border-[#4A443E] py-7">
                  <ExIcon className="mt-1 h-5 w-5 shrink-0 text-spicy-300" />
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {t(`Services.${slug}.detail.examples.${key}.title`)}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-foreground-muted">
                      {t(`Services.${slug}.detail.examples.${key}.description`)}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </Container>
      </section>

      {/* Pricing — only on the chatbot service page */}
      {slug === "chatbot" && <ChatbotPricing />}

      {slug === "voice" && <PriceReceipt />}

      {/* Gated demo booking — only on the voice service page */}
      {slug === "voice" && <VoiceDemoBooking />}

      {/* Real work of this kind beats any description of it */}
      {slug === "websites" && (
        <Work
          service="websites"
          title={t("Services.exampleLabel")}
          subtitle="Sajtovi koje sam napravio — otvorite ih i pogledajte, ne morate mi verovati na reč."
        />
      )}
      {slug === "enterprise" && (
        <Work
          service="enterprise"
          title={t("Services.exampleLabel")}
          subtitle="Sistem koji sam napravio i koji radi — otvorite ga i pogledajte."
        />
      )}

      {/* FAQ */}
      <section className="py-24 md:py-28 border-t border-border-default">
        <Container>
          <SectionHeading title={t(`Services.${slug}.detail.faqTitle`)} />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="max-w-3xl mx-auto divide-y divide-border-default border-y border-border-default"
          >
            {Object.keys(t.raw(`Services.${slug}.detail.faq`)).map((key) => (
              <FaqItem
                key={key}
                question={t(`Services.${slug}.detail.faq.${key}.question`)}
                answer={t(`Services.${slug}.detail.faq.${key}.answer`)}
              />
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Where the phone assistant is explained for one kind of business */}
      {slug === "voice" && (
        <section className="pb-16">
          <Container>
            <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
              <nav aria-label="Po delatnostima">
                <h2 className="text-2xl font-semibold text-foreground">Kako radi u vašem poslu</h2>
                <ul className="mt-5">
                  {niches.filter((n) => n.trialService === "asistent").map((n) => (
                    <li key={n.slug} className="border-t border-dashed border-[#4A443E]">
                      <Link href={`/za/${n.slug}`} className="group flex items-center justify-between gap-4 py-4 text-[17px] text-foreground transition-colors hover:text-spicy-300">
                        {n.name}
                        <ArrowRight className="h-4 w-4 shrink-0 text-spicy-300 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav aria-label="Tekstovi o telefonskom asistentu">
                <h2 className="text-2xl font-semibold text-foreground">Pre nego što odlučite</h2>
                <ul className="mt-5">
                  {VOICE_READING.map((r) => (
                    <li key={r.href} className="border-t border-dashed border-[#4A443E]">
                      <Link href={r.href} className="group flex items-center justify-between gap-4 py-4 text-[17px] text-foreground transition-colors hover:text-spicy-300">
                        {r.label}
                        <ArrowRight className="h-4 w-4 shrink-0 text-spicy-300 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </Container>
        </section>
      )}

      {/* Other services */}
      <section className="pb-8">
        <Container>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-sm text-foreground-muted">Ostale usluge:</span>
            {others.map((s) => {
              const OIcon = serviceIcons[s.id];
              return (
                <Link
                  key={s.id}
                  href={`/usluge/${s.id}`}
                  className="btn-matte inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
                >
                  <OIcon className="h-4 w-4 text-spicy-300" />
                  {t(`ServicesOverview.${s.id}.title`)}
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <div className="pt-16">
        <CTABanner variant={slug === "voice" ? "voice" : undefined} />
      </div>
    </>
  );
}
