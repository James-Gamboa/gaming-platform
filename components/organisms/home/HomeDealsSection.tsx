import { HomeStage } from "@/components/atoms/home/HomeStage";
import { HomeDealCard } from "@/components/molecules/home/HomeDealCard";
import { HomeLiveSectionHeading } from "@/components/molecules/home/HomeLiveSectionHeading";
import type { CheapSharkDeal } from "@/lib/live-sources/cheapshark-deals";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lang/locales";

export type HomeDealsSectionProps = {
  locale: Locale;
  deals: CheapSharkDeal[];
  copy: {
    title: string;
    attribution: string;
    a11y: { section: string; opensInNewTab: string };
  };
  className?: string;
};

export const HomeDealsSection = ({
  locale,
  deals,
  copy,
  className,
}: HomeDealsSectionProps) => {
  if (deals.length === 0) {
    return null;
  }

  // CheapShark prices are always USD.
  const money = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
  });

  return (
    <section
      id="deals"
      aria-label={copy.a11y.section}
      className={cn("w-full py-12 sm:py-16", className)}
    >
      <HomeStage>
        <HomeLiveSectionHeading
          title={copy.title}
          attribution={copy.attribution}
        />
        <div className="mt-8 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 xl:grid-cols-4">
          {deals.map((deal) => (
            <HomeDealCard
              key={deal.id}
              href={deal.href}
              thumbSrc={deal.thumb}
              title={deal.title}
              salePrice={money.format(deal.salePrice)}
              normalPrice={money.format(deal.normalPrice)}
              savingsLabel={`-${deal.savingsPercent}%`}
              storeName={deal.storeName}
              newTabHint={copy.a11y.opensInNewTab}
            />
          ))}
        </div>
      </HomeStage>
    </section>
  );
};
