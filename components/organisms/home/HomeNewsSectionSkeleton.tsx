import { HomeStage } from "@/components/atoms/home/HomeStage";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export type HomeNewsSectionSkeletonProps = {
  ariaLabel: string;
  className?: string;
};

export const HomeNewsSectionSkeleton = ({
  ariaLabel,
  className,
}: HomeNewsSectionSkeletonProps) => {
  return (
    <section
      aria-busy
      aria-label={ariaLabel}
      className={cn("w-full py-16 sm:py-20 lg:py-24", className)}
    >
      <HomeStage className="space-y-8">
        <div className="max-w-[51.625rem] space-y-3">
          <Skeleton className="h-9 w-2/3 max-w-md rounded-md bg-[var(--color-surface-glass)]" />
          <Skeleton className="h-4 w-full max-w-2xl rounded-md bg-[var(--color-surface-glass)]" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton
              key={index}
              className="h-48 rounded-[20px] bg-[var(--color-surface-glass)]"
            />
          ))}
        </div>
      </HomeStage>
    </section>
  );
};
