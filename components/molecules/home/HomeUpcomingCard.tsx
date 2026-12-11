import Link from "next/link";

import { GameCoverImage } from "@/components/atoms/game/GameCoverImage";
import { interactiveCardLinkClassName } from "@/lib/styles/interactive";
import { cn } from "@/lib/utils";

export type HomeUpcomingCardProps = {
  href: string;
  imageSrc: string;
  title: string;
  imageAlt: string;
  releaseLabel: string;
  className?: string;
};

export const HomeUpcomingCard = ({
  href,
  imageSrc,
  title,
  imageAlt,
  releaseLabel,
  className,
}: HomeUpcomingCardProps) => {
  return (
    <Link
      href={href}
      aria-label={`${title} — ${releaseLabel}`}
      className={cn(
        "group flex w-full flex-col gap-3",
        interactiveCardLinkClassName,
        className,
      )}
    >
      <div className="relative aspect-[251/277] w-full overflow-hidden rounded-[20px] shadow-[var(--shadow-card)]">
        <GameCoverImage
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, (max-width: 1536px) 28vw, 420px"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3 pb-3 pt-10"
          aria-hidden
        >
          <p className="text-xs font-medium uppercase tracking-wide text-white/90">
            {releaseLabel}
          </p>
        </div>
      </div>
      <h3 className="line-clamp-2 px-0.5 font-[family-name:var(--font-family-display)] text-lg font-semibold leading-snug text-[var(--color-text-primary)]">
        {title}
      </h3>
    </Link>
  );
};
