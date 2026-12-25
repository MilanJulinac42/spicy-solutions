import Link from "next/link";
import { useTranslations } from "next-intl";
import { priceFrom } from "@/data/pricing";

const ITEMS = [
  { key: "websites", href: "/usluge/websites" },
  { key: "enterprise", href: "/usluge/enterprise" },
  { key: "chatbot", href: "/usluge/chatbot" },
  { key: "aiIntegrations", href: "/usluge/aiIntegrations" },
] as const;

/**
 * The rest of the offer, set like a restaurant menu on paper. The phone
 * assistant has its own sections above and is not repeated here. This is also
 * the page's one light band, so the dark doesn't run from top to bottom.
 */
export function HomeServices() {
  const t = useTranslations("Home.services");

  return (
    <section id="usluge" className="scroll-mt-20 bg-[#F3E8D5] py-20 text-[#2B221C] md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-semibold leading-[1.1] md:text-5xl">
          {t("title")} <em className="accent-serif block text-[#B5311C]">{t("accent")}</em>
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-center text-[17px] leading-relaxed text-[#5E5047]">{t("subtitle")}</p>

        <ul className="mt-12 md:mt-16">
          {ITEMS.map(({ key, href }) => (
            <li key={key}>
              <Link href={href} className="group block rounded-xl py-5 md:px-5 md:hover:bg-[#EADBC2]">
                <span className="flex items-baseline gap-3">
                  <span className="text-xl font-semibold group-hover:text-[#B5311C] md:text-2xl">{t(`items.${key}.title`)}</span>
                  <span aria-hidden="true" className="min-w-4 flex-1 border-b-2 border-dotted border-[#2B221C]/35" />
                  <span className="shrink-0 text-lg font-semibold tabular-nums md:text-2xl">
                    <span className="text-sm font-normal text-[#5E5047]">{t("from")} </span>
                    {priceFrom[key].replace("€", " €")}
                  </span>
                </span>
                <span className="accent-serif mt-1 block max-w-xl text-xl leading-snug text-[#5E5047]">{t(`items.${key}.lead`)}</span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center">
          <Link href="/cene" className="text-[15px] font-semibold underline decoration-[#B5311C] decoration-2 underline-offset-4 hover:text-[#B5311C]">
            {t("pricesLink")}
          </Link>
        </p>
      </div>
    </section>
  );
}
