import { HomeDecorDots } from "@/components/atoms/home/HomeDecorDots";
import { HomeStage } from "@/components/atoms/home/HomeStage";
import { HOME_STORY_TEXT_MAX_REM } from "@/constants/home-layout";
import { cn } from "@/lib/utils";

export type HomeStorySectionProps = {
  title: string;
  body: string;
  decorAriaLabel: string;
  className?: string;
};

export const HomeStorySection = ({
  title,
  body,
  decorAriaLabel,
  className,
}: HomeStorySectionProps) => {
  return (
    <section
      id="editorial"
      className={cn("w-full pb-12 sm:pb-16 lg:pb-20", className)}
    >
      <HomeStage>
        <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <div
            className="w-full space-y-6"
            style={{ maxWidth: HOME_STORY_TEXT_MAX_REM }}
          >
            <h2 className="font-[family-name:var(--font-family-sans)] text-[1.875rem] font-semibold leading-[187.5%] text-[var(--color-text-primary)]">
              {title}
            </h2>
            <p className="text-base leading-[187.5%] text-[var(--color-text-primary)]">
              {body}
            </p>
          </div>
          <div className="flex w-full justify-start lg:max-w-none lg:flex-1 lg:justify-end">
            <HomeDecorDots aria-label={decorAriaLabel} />
          </div>
        </div>
      </HomeStage>
    </section>
  );
};
