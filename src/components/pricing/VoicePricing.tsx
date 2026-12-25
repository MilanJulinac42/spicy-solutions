import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { voicePlans, voiceSetup } from "@/data/pricing";

/** Setup split in two and the two ways to pay monthly. Used on the voice and restaurant pages and on /cene. */
export function VoicePricing({ bare = false }: { bare?: boolean }) {
  const body = (
    <>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="card-matte rounded-3xl p-7">
          <h3 className="text-lg font-semibold text-foreground">Izrada, jednokratno</h3>
          <p className="mt-5 text-4xl font-semibold leading-none text-metal">{voiceSetup.total}</p>
          <p className="mt-3 text-sm text-foreground-muted">Cena je ista za jedan lokal i za više njih.</p>
          <div className="hairline-metal my-6" />
          <ul className="space-y-4">
            {voiceSetup.parts.map((p) => (
              <li key={p.when} className="text-sm leading-relaxed text-foreground-secondary">
                <span className="font-semibold text-foreground">{p.price} {p.when}.</span> {p.what}
              </li>
            ))}
          </ul>
        </div>
        {voicePlans.map((p) => (
          <div key={p.id} className="card-matte rounded-3xl p-7">
            <h3 className="text-lg font-semibold text-foreground">{p.name}</h3>
            <p className="mt-5">
              <span className="text-4xl font-semibold leading-none text-metal">{p.price}</span>
              <span className="ml-2 text-sm text-foreground-muted">mesečno</span>
            </p>
            <p className="mt-3 text-sm text-foreground-muted">{p.summary}</p>
            <div className="hairline-metal my-6" />
            <ul className="space-y-3">
              {p.includes.map((x) => (
                <li key={x} className="flex items-start gap-2.5 text-sm text-foreground-secondary">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-spicy-300" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-foreground-muted">
        Obe mesečne opcije pokrivaju nadzor, ispravke, mesečni izveštaj i do 2 sata izmena mesečno. Povezivanje sa kasom ili drugim programom ima posebnu cenu, koju dobijate pre početka. Cene su bez PDV-a.
      </p>
    </>
  );
  if (bare) return body;
  return (
    <section id="cene" className="scroll-mt-20 border-t border-border-default py-20 md:py-24">
      <Container>
        <h2 className="mb-10 max-w-2xl text-3xl font-semibold leading-[1.1] text-foreground md:text-4xl">
          Koliko košta <em className="accent-serif text-metal">AI telefonski asistent.</em>
        </h2>
        {body}
      </Container>
    </section>
  );
}
