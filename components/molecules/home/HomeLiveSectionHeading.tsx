import { cn } from "@/lib/utils";

export type HomeLiveSectionHeadingProps = {
  title: string;
  /** Small source credit, e.g. "Data: Twitch". */
  attribution: string;
  className?: string;
};

export const HomeLiveSectionHeading = ({
  title,
  attribution,
  className,
}: HomeLiveSectionHeadingProps) => (
  <div
    className={cn(
      "flex w-full flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6",
      className,
    )}
  >
    <h2 className="font-[family-name:var(--font-family-display)] text-[1.75rem] font-bold leading-tight text-[var(--color-text-primary)] sm:text-[31px]">
      {title}
    </h2>
    <p className="font-[family-name:var(--font-family-mono)] text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
      {attribution}
    </p>
  </div>
);
