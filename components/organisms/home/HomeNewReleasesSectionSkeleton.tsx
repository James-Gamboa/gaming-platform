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
      className={cn(
        "relative w-full overflow-hidden border-y border-[var(--color-border)]/15 py-16 sm:py-20 lg:py-24",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[var(--color-background-surface)]"
      />
      <HomeStage className="relative space-y-10">
        <div className="max-w-[54rem] space-y-4">
          <div className="flex flex-wrap gap-3">
            <Skeleton className="h-8 w-44 rounded-full bg-[var(--color-surface-glass)]" />
            <Skeleton className="h-8 w-52 rounded-full bg-[var(--color-surface-glass)]" />
          </div>
          <Skeleton className="h-12 w-full max-w-xl rounded-md bg-[var(--color-surface-glass)]" />
          <Skeleton className="h-5 w-full max-w-2xl rounded-md bg-[var(--color-surface-glass)]" />
        </div>
        <Skeleton className="h-[4.25rem] w-full max-w-4xl rounded-[1.25rem] bg-[var(--color-surface-glass)]" />
        <div className="flex gap-3 overflow-hidden sm:gap-4 lg:grid lg:grid-flow-dense lg:grid-cols-4 lg:gap-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className={cn(
                "flex min-h-[15rem] w-[min(82vw,18.5rem)] shrink-0 flex-col overflow-hidden rounded-[1.25rem] border border-[var(--color-border)]/30 bg-[var(--color-surface-elevated)]/60 lg:w-auto lg:rounded-[1.35rem]",
                index === 0 ? "lg:col-span-2 lg:row-span-2" : "lg:col-span-1",
              )}
            >
              <Skeleton className="h-full min-h-[inherit] w-full rounded-none bg-[var(--color-surface-glass)]" />
            </div>
          ))}
        </div>
      </HomeStage>
    </section>
  );
};
