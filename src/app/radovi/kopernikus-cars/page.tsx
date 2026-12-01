import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CTABanner } from "@/components/sections/CTABanner";
import { siteConfig } from "@/lib/constants";

/**
 * The WhatsApp Business account "Kopernikus Cars" sits in Solvera's Meta business
 * portfolio, and Meta only approves a client's name as the display name when the
 * provider's own website says it works for that client. This page is that proof:
 * it names the client, its website and WhatsApp number, and Solvera's company
 * details, with an English part for reviewers. Only facts that are already true
 * go here; no numbers until Kopernikus Cars agrees to publish them.
 */

export const metadata: Metadata = {
  title: "Kopernikus Cars — Ordella odgovara kupcima na WhatsApp-u",
  description:
    "Kopernikus Cars, uvoz automobila iz Švajcarske i EU, je klijent Solvere. Solvera u ime Kopernikus Cars vodi njihov WhatsApp Business nalog, a kupcima odgovara Ordella.",
  alternates: { canonical: "https://www.solveradev.rs/radovi/kopernikus-cars" },
};

const WHATSAPP = "+381 60 325 90 55";

const FACTS = [
  { value: "WhatsApp", label: `kupci pišu na broj Kopernikus Cars, ${WHATSAPP}` },
  { value: "24/7", label: "odgovor stiže i noću i vikendom" },
  { value: "Novembar 2026.", label: "Ordella radi za Kopernikus Cars od 26. novembra" },
];

const WORK = [
  "Odgovara kupcima na WhatsApp broju Kopernikus Cars, u ime Kopernikus Cars",
  "Pretražuje ponudu automobila preko sistema Kopernikus Cars",
  "Odgovara na pitanja o automobilima iz ponude, ceni i uvozu",
  "Kad kupac želi ponudu ili razgovor sa čovekom, prosleđuje upit timu Kopernikus Cars",
  "Tim vidi sve razgovore i u svakom trenutku može da preuzme razgovor",
];

export default function KopernikusCarsPage() {
  const { legal } = siteConfig;

  return (
    <>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(900px 480px at 75% 5%, rgba(214,186,140,0.09), transparent 62%)" }}
        />
        <Container className="relative">
          <Link href="/radovi" className="inline-flex items-center gap-2 text-sm text-foreground-muted hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4 text-spicy-300" />
            Radovi
          </Link>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-spicy-300">
            Klijent · Uvoz automobila · Ordella na WhatsApp-u
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] text-foreground text-balance">
            Kopernikus Cars: kupci dobiju odgovor{" "}
            <em className="accent-serif text-metal-sheen">odmah.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-foreground-muted">
            Kopernikus Cars uvozi automobile iz Švajcarske i EU. Solvera u ime Kopernikus Cars vodi njihov WhatsApp
            Business nalog, a kupcima na WhatsApp-u odgovara{" "}
            <Link href="/ordella" className="underline underline-offset-4 hover:text-foreground">
              Ordella
            </Link>
            , Solverin AI prodavac u porukama.
          </p>

          <dl className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {FACTS.map((f) => (
              <div key={f.value} className="card-matte rounded-3xl p-6">
                <dt className="text-4xl font-semibold text-metal leading-none">{f.value}</dt>
                <dd className="mt-3 text-sm text-foreground-muted">{f.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-16 md:py-24 border-t border-border-default">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground-muted">Šta Ordella radi</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-semibold text-foreground">Prvi odgovor bez čekanja</h2>
            <p className="mt-4 text-[15px] md:text-base leading-relaxed text-foreground-muted">
              Ko piše Kopernikus Cars na WhatsApp-u, dobije odgovor za nekoliko sekundi, a tim se uključuje kad kupac želi
              ponudu.
            </p>
            <ul className="mt-6 space-y-3">
              {WORK.map((s) => (
                <li key={s} className="flex items-start gap-3 text-[15px] text-foreground-secondary">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-spicy-300" />
                  {s}
                </li>
              ))}
            </ul>
            <a
              href="https://www.autokopernikus.ch"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-matte mt-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              autokopernikus.ch
              <ArrowUpRight className="h-4 w-4 text-spicy-300" />
            </a>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24 border-t border-border-default bg-surface-secondary" lang="en">
        <Container>
          <div className="card-matte rounded-3xl p-8 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-spicy-300">In English</p>
            <h2 className="mt-3 text-2xl md:text-3xl font-semibold text-foreground">Kopernikus Cars is a client of Solvera</h2>
            <div className="mt-5 max-w-3xl space-y-4 text-[15px] leading-relaxed text-foreground-secondary">
              <p>
                Kopernikus Cars (
                <a href="https://www.autokopernikus.ch" className="underline underline-offset-4 hover:text-foreground">
                  autokopernikus.ch
                </a>
                ) imports cars from Switzerland and the EU. Kopernikus Cars is a client of Solvera. Solvera manages the
                WhatsApp Business account &ldquo;Kopernikus Cars&rdquo; ({WHATSAPP}) on behalf of Kopernikus Cars.
              </p>
              <p>
                Customers write to the Kopernikus Cars WhatsApp number, and{" "}
                <a href="https://ordella.rs" className="underline underline-offset-4 hover:text-foreground">Ordella</a>,
                Solvera&apos;s AI sales assistant, answers them on behalf of Kopernikus Cars. It replies only to messages
                customers send first, and it forwards inquiries to the Kopernikus Cars team, who can take over any
                conversation.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-t border-border-subtle pt-6 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">Client</dt>
                <dd className="mt-1 text-foreground-secondary">
                  Kopernikus Cars ·{" "}
                  <a href="https://www.autokopernikus.ch" className="underline underline-offset-4 hover:text-foreground">
                    https://www.autokopernikus.ch
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">WhatsApp</dt>
                <dd className="mt-1 text-foreground-secondary">{WHATSAPP} · display name &ldquo;Kopernikus Cars&rdquo;</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">Managed by</dt>
                <dd className="mt-1 text-foreground-secondary">
                  Solvera ({legal.name}) · Reg. no. {legal.registrationNumber} · Tax ID (PIB) {legal.taxNumber} ·{" "}
                  {legal.address}, Serbia
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">Product</dt>
                <dd className="mt-1 text-foreground-secondary">
                  Ordella ·{" "}
                  <a href="https://ordella.rs" className="underline underline-offset-4 hover:text-foreground">https://ordella.rs</a>
                </dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <CTABanner />
    </>
  );
}
