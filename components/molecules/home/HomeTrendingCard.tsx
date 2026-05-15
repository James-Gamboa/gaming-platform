import Image from "next/image";
import Link from "next/link";
import { Flame } from "lucide-react";

import { cn } from "@/lib/utils";

export type HomeTrendingCardProps = {
  href: string;
  imageSrc: string;
  title: string;
  metricLabel: string;
  imageAlt: string;
  metricAriaLabel: string;
  className?: string;
};

export const HomeTrendingCard = ({
  href,
  imageSrc,
  title,
  metricLabel,
  imageAlt,
  metricAriaLabel,
  className,
}: HomeTrendingCardProps) => {
  return (
    <Link
      href={href}
      aria-label={title}
      className={cn(
        "group flex w-full flex-col gap-3 transition-transform duration-300 will-change-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]",
        className,
      )}
    >
      <div className="relative aspect-[251/277] w-full overflow-hidden rounded-[20px] shadow-[var(--shadow-card)]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 280px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="space-y-1 px-0.5">
        <h3 className="line-clamp-2 font-[family-name:var(--font-family-alt)] text-lg font-semibold leading-snug text-[var(--color-text-primary)]">
          {title}
        </h3>
        <div
          className="flex items-center gap-2 text-[var(--color-text-primary)]"
          aria-label={metricAriaLabel}
        >
          <Flame
            className="size-6 shrink-0 text-[var(--color-brand-primary)]"
            aria-hidden
          />
          <span className="font-[family-name:var(--font-family-alt)] text-[18px] font-medium leading-[187.5%] sm:text-[22px]">
            {metricLabel}
          </span>
        </div>
      </div>
    </Link>
  );
};
