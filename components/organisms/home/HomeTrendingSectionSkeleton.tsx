import { HomeStage } from "@/components/atoms/home/HomeStage";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export type HomeTrendingSectionSkeletonProps = {
  ariaLabel: string;
  className?: string;
};

export const HomeTrendingSectionSkeleton = ({
  ariaLabel,
  className,
}: HomeTrendingSectionSkeletonProps) => {
  return (
    <section
      aria-busy
      aria-label={ariaLabel}
      className={cn("w-full py-16 sm:py-20 lg:py-24", className)}
    >
      <HomeStage>
        <div className="flex w-full flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <Skeleton className="h-10 w-full max-w-md rounded-md bg-[var(--color-surface-glass)]" />
          <Skeleton className="h-9 w-28 shrink-0 rounded-md bg-[var(--color-surface-glass)]" />
        </div>
        <div className="mt-8 grid w-full grid-cols-1 gap-x-[47px] gap-y-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex flex-col gap-3">
              <Skeleton className="aspect-[251/277] w-full rounded-[20px] bg-[var(--color-surface-glass)]" />
              <Skeleton className="h-7 w-3/4 rounded-md bg-[var(--color-surface-glass)]" />
              <Skeleton className="h-6 w-1/2 rounded-md bg-[var(--color-surface-glass)]" />
            </div>
          ))}
        </div>
      </HomeStage>
    </section>
  );
};
