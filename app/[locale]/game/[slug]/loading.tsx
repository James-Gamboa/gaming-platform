import { HomeStage } from "@/components/atoms/home/HomeStage";
import { Skeleton } from "@/components/ui/skeleton";

const GameDetailLoading = () => {
  return (
    <section className="min-h-screen bg-[var(--color-background-surface)]">
      <Skeleton className="h-[min(72vh,52rem)] w-full rounded-none" />
      <HomeStage className="space-y-6 py-12">
        <section className="grid gap-8 lg:grid-cols-[minmax(16rem,22rem)_1fr]">
          <Skeleton className="h-96 w-full rounded-2xl" />
          <section className="space-y-4">
            <Skeleton className="h-40 w-full rounded-2xl" />
            <Skeleton className="h-10 w-full max-w-xl rounded-lg" />
            <section className="grid grid-cols-2 gap-3 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="aspect-video w-full rounded-xl" />
              ))}
            </section>
          </section>
        </section>
      </HomeStage>
    </section>
  );
};

export default GameDetailLoading;
