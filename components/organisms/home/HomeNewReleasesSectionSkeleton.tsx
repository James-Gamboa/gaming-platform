import { HomeStage } from "@/components/atoms/home/HomeStage";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export type HomeNewReleasesSectionSkeletonProps = {
  ariaLabel: string;
  className?: string;
};

export const HomeNewReleasesSectionSkeleton = ({
  ariaLabel,
  className,
}: HomeNewReleasesSectionSkeletonProps) => {
  return (
    <section
      aria-busy
      aria-label={ariaLabel}
      className={cn("w-full py-16 sm:py-20 lg:py-24", className)}
    >
      <HomeStage className="space-y-10">
        <div className="max-w-[51.625rem] space-y-3">
          <Skeleton className="h-9 w-2/3 max-w-md rounded-md bg-[var(--color-surface-glass)]" />
          <Skeleton className="h-4 w-full max-w-2xl rounded-md bg-[var(--color-surface-glass)]" />
        </div>
        <Skeleton className="h-24 w-full max-w-3xl rounded-[20px] bg-[var(--color-surface-glass)]" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="flex min-h-[260px] flex-col overflow-hidden rounded-[20px] border border-[var(--color-border)]/30 bg-[var(--color-surface-elevated)]/60"
            >
              <Skeleton className="aspect-[16/10] w-full rounded-none bg-[var(--color-surface-glass)]" />
              <div className="flex flex-1 flex-col gap-2 p-5">
                <Skeleton className="h-5 w-4/5 rounded-md bg-[var(--color-surface-glass)]" />
                <Skeleton className="h-4 w-full rounded-md bg-[var(--color-surface-glass)]" />
                <Skeleton className="mt-auto h-4 w-32 rounded-md bg-[var(--color-surface-glass)]" />
              </div>
            </div>
          ))}
        </div>
      </HomeStage>
    </section>
  );
};
