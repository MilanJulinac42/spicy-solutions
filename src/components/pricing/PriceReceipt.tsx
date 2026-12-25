"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { voicePlans, voiceSetup } from "@/data/pricing";

const eur = (price: string) => price.replace("€", " €");

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <p className={`flex items-baseline justify-between gap-3 ${strong ? "font-bold" : ""}`}>
      <span>{label}</span>
      <span aria-hidden="true" className="mb-1 min-w-4 flex-1 self-end border-b border-dotted border-[#2B221C]/40" />
      <span className="shrink-0 tabular-nums">{value}</span>
    </p>
  );
}

/** What the phone assistant costs: one bill, the way an owner would get it, with the first month added up. */
export function PriceReceipt({ id = "cene", demoHref, initialPlan = "mali" }: { id?: string; demoHref?: string; initialPlan?: string }) {
  const [plan, setPlan] = useState(voicePlans.find((p) => p.id === initialPlan) ?? voicePlans[0]);
  const ours = plan.allIn;
  const first = ours ? `${parseInt(voiceSetup.total) + parseInt(plan.price)} €` : `${eur(voiceSetup.total)} + potrošnja`;

  return (
    <section id={id} className="scroll-mt-20 border-t border-border-default py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_minmax(0,27rem)] lg:gap-20">
          <div>
            <h2 className="max-w-xl text-3xl font-semibold leading-[1.1] text-foreground md:text-5xl">
              Koliko košta? <em className="accent-serif block text-spicy-300">Evo celog računa.</em>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-foreground-muted md:text-lg">
              Izradu platite jednom. Mesečni paket birate prema tome koliko vam telefon zvoni, a možete i da potrošnju plaćate direktno, preko naloga svoje firme.
            </p>

            <fieldset className="mt-8">
              <legend className="mb-3 text-sm font-semibold text-foreground">Koji paket?</legend>
              <div className="flex max-w-lg flex-col gap-2">
                {voicePlans.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={p.id === plan.id}
                    onClick={() => setPlan(p)}
                    className={`flex items-center justify-between gap-4 rounded-2xl border px-5 py-3.5 text-left transition-colors ${p.id === plan.id ? "border-spicy-300 bg-[#C63A21]/10" : "border-border-default hover:border-[#4A4A52]"}`}
                  >
                    <span>
                      <span className="block text-[15px] font-semibold text-foreground">{p.name}</span>
                      <span className="mt-0.5 block text-sm text-foreground-muted">{p.pitch}</span>
                    </span>
                    <span className="shrink-0 text-[15px] font-semibold tabular-nums text-foreground">{eur(p.price)}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <Link
              href={demoHref ?? "/probni-sajt?usluga=asistent"}
              className="group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-foreground underline decoration-spicy-300/60 underline-offset-4 hover:decoration-spicy-300"
            >
              {demoHref ? "Prvo ga pozovite i čujte" : "Prvo čujte probnog asistenta, besplatno"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mx-auto w-full max-w-[27rem] lg:rotate-[1.2deg]">
            <div className="printer-slot" aria-hidden="true" />
            <div aria-live="polite" className="paper mx-3 -mt-1.5 px-5 pb-10 pt-8 text-[13px] leading-relaxed sm:px-7">
              <p className="text-center text-[17px] font-bold tracking-[0.18em]">SOLVERA</p>
              <p className="mt-1 text-center text-[11.5px] opacity-70">AI telefonski asistent, jedan lokal</p>

              <div className="paper-rule my-5" />
              <Row strong label="Izrada" value={eur(voiceSetup.total)} />
              <ul className="mt-1.5 space-y-0.5 opacity-80">
                <li>- podešavanje po vašem cenovniku</li>
                <li>- povezivanje telefona</li>
                <li>- proba sa vašim ljudima</li>
                <li>- dorade tokom probnog meseca</li>
              </ul>

              <div className="paper-rule my-5" />
              <div key={plan.id} className="print-line">
                <Row strong label="Mesečno" value={eur(plan.price)} />
                <ul className="mt-1.5 space-y-0.5 opacity-80">
                  <li>- {ours ? "plaća se od prvog meseca, unapred" : "plaća se od drugog meseca"}</li>
                  {(ours ? plan.includes.slice(0, 3) : plan.includes.slice(0, 2)).map((x) => <li key={x}>- {x[0].toLowerCase() + x.slice(1)}</li>)}
                  <li>- nadzor, ispravke i {plan.changes}</li>
                </ul>

                <div className="paper-rule my-5" />
                <p className="flex items-baseline justify-between gap-3 font-bold">
                  <span>PRVI MESEC</span>
                  <span className={`tabular-nums ${ours ? "text-[26px]" : "text-[17px]"}`}>{first}</span>
                </p>
                <Row label="Svaki sledeći" value={ours ? eur(plan.price) : `${eur(plan.price)} + potrošnja`} />
              </div>

              <div className="paper-rule my-5" />
              <p className="text-[11.5px] opacity-80">
                Više lokala: još 500 € posle probnog meseca, samo ako nastavljate. Povezivanje sa kasom ima posebnu cenu, koju znate pre početka. Cene su bez PDV-a.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
