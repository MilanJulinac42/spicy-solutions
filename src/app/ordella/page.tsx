import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CTABanner } from "@/components/sections/CTABanner";
import { siteConfig } from "@/lib/constants";

/**
 * Solvera's own product, not client work. Platform reviews (Meta, TikTok) look
 * for the product they are granting access to on the developer's own domain,
 * so this page says plainly who makes Ordella and carries an English summary
 * for reviewers who don't read Serbian. Every claim here is something Ordella
 * already does, or is marked as in preparation; the data section repeats
 * ordella.rs/privatnost and must change when that policy does.
 */

export const metadata: Metadata = {
  title: "Ordella — AI prodavac u porukama, proizvod Solvere",
  description:
    "Ordella je Solverin SaaS proizvod: AI prodavac koji prodavnicama odgovara na poruke na Instagramu, Messengeru i WhatsApp-u, šalje slike iz kataloga i uzima porudžbine.",
  alternates: { canonical: "https://www.solveradev.rs/ordella" },
};

const FACTS = [
  { value: "3 mreže", label: "Instagram, Messenger i WhatsApp, a TikTok je u pripremi" },
  { value: "24/7", label: "odgovara za par sekundi, i u 23h" },
  { value: "14 dana", label: "besplatna proba za svaku prodavnicu" },
];

const FEATURES = [
  "Odgovara samo iz kataloga i pravila prodavnice: cena, veličine, boje, stanje, dostava",
  "Pošalje pravu sliku proizvoda u traženoj boji",
  "Razume sliku koju kupac pošalje i glasovnu poruku",
  "Uzme porudžbinu kroz razgovor: ime, adresu i telefon",
  "Porudžbine stižu u panel i Google tabelu, a prodavcu obaveštenje na Telegram ili email",
  "Pošiljke za kurira izvezu se jednim klikom",
  "Kad ne zna ili kupac traži čoveka, preda razgovor prodavcu",
];

const CHANNELS = [
  { name: "Instagram", status: "radi" },
  { name: "Facebook Messenger", status: "radi" },
  { name: "WhatsApp", status: "radi" },
  { name: "TikTok", status: "u pripremi" },
];

export default function OrdellaPage() {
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
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-spicy-300">
            Proizvod Solvere · SaaS za prodavnice
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] text-foreground text-balance">
            Ordella: AI prodavac{" "}
            <em className="accent-serif text-metal-sheen">u porukama.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-foreground-muted">
            Ordella odgovara kupcima u porukama na Instagramu, Messengeru i WhatsApp-u, šalje slike iz kataloga i
            sama uzme porudžbinu sa adresom. Solvera je pravi, razvija i održava, a prodavnice je koriste kao uslugu
            na ordella.rs.
          </p>
          <a
            href="https://ordella.rs"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-metal mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
          >
            ordella.rs
            <ArrowUpRight className="h-4 w-4" />
          </a>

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
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground-muted">Šta radi</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-semibold text-foreground">Od „cena?“ do poslatog paketa</h2>
              <p className="mt-4 text-[15px] md:text-base leading-relaxed text-foreground-muted">
                Za prodavnice koje prodaju preko društvenih mreža: odeća, kozmetika, nakit, ručni rad, ali i firme sa
                ponudom koju kupci biraju u porukama, kao uvoz automobila.
              </p>
              <ul className="mt-6 space-y-3">
                {FEATURES.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-[15px] text-foreground-secondary">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-spicy-300" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-matte overflow-hidden rounded-3xl">
              <Image
                src="/radovi/ordella.jpg"
                alt="Naslovna strana ordella.rs: Ordella odgovara kupcu u porukama i šalje sliku proizvoda"
                width={1440}
                height={840}
                className="h-auto w-full"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24 border-t border-border-default bg-surface-secondary">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground-muted">Mreže</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-semibold text-foreground">Gde kupci već pišu</h2>
              <p className="mt-4 text-[15px] md:text-base leading-relaxed text-foreground-muted">
                Ordella se povezuje preko zvaničnih API-ja svake mreže. Prodavac vidi sve razgovore na jednom mestu i
                jednim klikom preuzme razgovor od Ordelle.
              </p>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CHANNELS.map((c) => (
                  <li key={c.name} className="card-matte rounded-2xl px-5 py-4 flex items-center justify-between gap-3">
                    <span className="text-[15px] font-medium text-foreground">{c.name}</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">{c.status}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground-muted">Podaci</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-semibold text-foreground">Podaci kupaca ostaju prodavnici</h2>
              <ul className="mt-6 space-y-3">
                {[
                  "Kupcu pišemo samo kao odgovor na njegovu poruku, bez reklama",
                  "Podatke ne prodajemo i ne koristimo za reklame ni profilisanje",
                  "Serveri i baza su u Nemačkoj (EU), tokeni se čuvaju šifrovani",
                  "Kad prodavnica zatvori nalog ili ukine pristup, podatke brišemo u roku od 30 dana",
                ].map((s) => (
                  <li key={s} className="flex items-start gap-3 text-[15px] text-foreground-secondary">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-spicy-300" />
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-foreground-muted">
                Ceo tekst:{" "}
                <a href="https://ordella.rs/privatnost" className="underline underline-offset-4 hover:text-foreground">
                  politika privatnosti
                </a>{" "}
                i{" "}
                <a href="https://ordella.rs/uslovi" className="underline underline-offset-4 hover:text-foreground">
                  uslovi korišćenja
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20 border-t border-border-default">
        <Container>
          <div className="card-matte rounded-3xl p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground-muted">Ko koristi Ordellu</p>
              <h2 className="mt-3 text-2xl font-semibold text-foreground">Kopernikus Cars</h2>
              <p className="mt-2 text-[15px] text-foreground-muted">
                Uvoz automobila iz Švajcarske i EU. Ordella odgovara njihovim kupcima na WhatsApp-u.
              </p>
            </div>
            <Link href="/radovi/kopernikus-cars" className="btn-matte inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold">
              Pogledajte
              <ArrowUpRight className="h-4 w-4 text-spicy-300" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24 border-t border-border-default" lang="en">
        <Container>
          <div className="card-matte rounded-3xl p-8 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-spicy-300">In English</p>
            <h2 className="mt-3 text-2xl md:text-3xl font-semibold text-foreground">Ordella by Solvera</h2>
            <div className="mt-5 max-w-3xl space-y-4 text-[15px] leading-relaxed text-foreground-secondary">
              <p>
                Ordella is a SaaS product developed and operated by Solvera, a software company from Serbia. It is an
                AI sales assistant for small businesses that sell through social media messaging. Ordella answers
                customer messages on Instagram, Facebook Messenger and WhatsApp using only the business&apos;s own
                catalog and rules, sends product photos, takes orders with delivery details, and hands the conversation
                over to the business&apos;s staff when needed. Businesses run everything from their Ordella panel at{" "}
                <a href="https://ordella.rs" className="underline underline-offset-4 hover:text-foreground">ordella.rs</a>.
                Support for TikTok direct messages is in preparation. Clients include{" "}
                <Link href="/radovi/kopernikus-cars" className="underline underline-offset-4 hover:text-foreground">
                  Kopernikus Cars
                </Link>
                , whose WhatsApp Business account Solvera manages on their behalf.
              </p>
              <p>
                Ordella connects to each platform through its official APIs and only replies to messages a customer
                sent first. Message data is used only to answer that business&apos;s customers and is visible only to
                that business. We do not sell it or use it for advertising or profiling. Servers and the database are
                in Germany (EU). When a business closes its account or revokes access, its data is deleted within 30
                days. Privacy policy:{" "}
                <a href="https://ordella.rs/privatnost" className="underline underline-offset-4 hover:text-foreground">ordella.rs/privatnost</a>
                , terms:{" "}
                <a href="https://ordella.rs/uslovi" className="underline underline-offset-4 hover:text-foreground">ordella.rs/uslovi</a>.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 border-t border-border-subtle pt-6 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">Company</dt>
                <dd className="mt-1 text-foreground-secondary">Solvera ({legal.name})</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">Registration</dt>
                <dd className="mt-1 text-foreground-secondary">
                  Reg. no. {legal.registrationNumber} · Tax ID (PIB) {legal.taxNumber} · {legal.address}, Serbia
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">Contact</dt>
                <dd className="mt-1 text-foreground-secondary">
                  <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-4 hover:text-foreground">
                    {siteConfig.email}
                  </a>{" "}
                  · {siteConfig.phone}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">Product</dt>
                <dd className="mt-1 text-foreground-secondary">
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
