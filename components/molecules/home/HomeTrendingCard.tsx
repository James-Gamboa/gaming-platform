import Link from "next/link";

import { GameCoverImage } from "@/components/atoms/game/GameCoverImage";
import { cn } from "@/lib/utils";

export type HomeTrendingCardProps = {
  href: string;
  imageSrc: string;
  title: string;
  imageAlt: string;
  className?: string;
};

export const HomeTrendingCard = ({
  href,
  imageSrc,
  title,
  imageAlt,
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
        <GameCoverImage
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, (max-width: 1536px) 28vw, 420px"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="line-clamp-2 px-0.5 font-[family-name:var(--font-family-alt)] text-lg font-semibold leading-snug text-[var(--color-text-primary)]">
        {title}
      </h3>
    </Link>
  );
};
