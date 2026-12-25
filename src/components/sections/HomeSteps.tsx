import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

const STEPS = ["s1", "s2", "s3"] as const;

/** From first message to a working assistant, laid out like a schedule: when, then what. */
export function HomeSteps() {
  const t = useTranslations("Home.steps");

  return (
    <section className="border-t border-border-default py-20 md:py-28">
      <Container>
        <h2 className="max-w-3xl text-3xl font-semibold leading-[1.1] text-foreground md:text-5xl">
          {t("title")} <em className="accent-serif block text-[#F0785C]">{t("accent")}</em>
        </h2>

        <ol className="mt-12 md:mt-16">
          {STEPS.map((k) => (
            <li key={k} className="grid gap-x-10 gap-y-3 border-t border-dashed border-[#4A443E] py-8 md:grid-cols-[13rem_minmax(0,18rem)_1fr] md:py-10">
              <p className="font-mono text-[15px] text-[#F0785C]">{t(`items.${k}.when`)}</p>
              <h3 className="text-xl font-semibold leading-snug text-foreground md:text-2xl">{t(`items.${k}.title`)}</h3>
              <p className="max-w-xl text-base leading-relaxed text-foreground-muted md:text-[17px]">{t(`items.${k}.body`)}</p>
            </li>
          ))}
        </ol>

        <Link href="/proces" className="group inline-flex items-center gap-2 text-[15px] font-semibold text-foreground underline decoration-[#F0785C]/60 underline-offset-4 hover:decoration-[#F0785C]">
          {t("more")}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </Container>
    </section>
  );
}
