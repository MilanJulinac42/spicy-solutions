import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

/** A letter, not a feature grid: the site sells "you work directly with me", so it should sound like me. */
export function HomeAbout() {
  const t = useTranslations("Home.about");

  return (
    <section className="border-t border-border-default py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,25rem)_1fr] lg:gap-24">
          <figure className="mx-auto w-full max-w-[21rem] -rotate-2 rounded-[3px] bg-[#F3E8D5] p-3 pb-0 shadow-2xl shadow-black/50 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/team/milan.jpg"
                alt={t("photoAlt")}
                fill
                sizes="(max-width: 1024px) 80vw, 400px"
                className="object-cover object-top"
                style={{ filter: "sepia(0.28) contrast(1.04)" }}
              />
            </div>
            <figcaption className="py-4 text-center font-mono text-[13px] text-[#2B221C]">{t("caption")}</figcaption>
          </figure>

          <div>
            <h2 className="text-3xl font-semibold leading-[1.1] text-foreground md:text-5xl">
              {t("title")} <em className="accent-serif block text-[#F0785C]">{t("accent")}</em>
            </h2>
            <div className="mt-7 max-w-xl space-y-5 text-[17px] leading-relaxed text-foreground-secondary md:text-lg">
              {(["p1", "p2", "p3"] as const).map((k) => <p key={k}>{t(k)}</p>)}
            </div>
            <p className="accent-serif mt-8 text-4xl text-foreground">{t("sign")}</p>
            <Link href="/o-solveri" className="group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold text-foreground underline decoration-[#F0785C]/60 underline-offset-4 hover:decoration-[#F0785C]">
              {t("more")}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
