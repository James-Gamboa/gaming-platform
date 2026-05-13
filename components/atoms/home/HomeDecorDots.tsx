import { cn } from "@/lib/utils";

export type HomeDecorDotsProps = {
  className?: string;
  "aria-label"?: string;
};

export const HomeDecorDots = ({
  className,
  "aria-label": ariaLabel,
}: HomeDecorDotsProps) => {
  return (
    <div
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      className={cn(
        "grid w-[196px] max-w-full grid-cols-7 gap-x-3 gap-y-3",
        className,
      )}
    >
      {Array.from({ length: 28 }).map((_, index) => (
        <span
          key={index}
          className="size-[7px] rounded-full bg-[var(--color-brand-soft)]"
        />
      ))}
    </div>
  );
};
