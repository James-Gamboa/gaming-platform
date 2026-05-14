import { HomeStage } from "@/components/atoms/home/HomeStage";
import { Skeleton } from "@/components/ui/skeleton";

export const HubGamesFeedSkeleton = () => {
  return (
    <HomeStage>
      <div className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-2/3 max-w-md rounded-lg" />
          <Skeleton className="h-4 w-full max-w-xl rounded-lg" />
        </div>
        <ul
          aria-hidden
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <li
              key={i}
              className="overflow-hidden rounded-2xl border border-[var(--color-border)]/30 bg-[var(--color-surface-elevated)]/40"
            >
              <Skeleton className="aspect-[16/10] w-full rounded-none" />
              <div className="space-y-2 p-4">
                <Skeleton className="h-5 w-4/5" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </HomeStage>
  );
};
