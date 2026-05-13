import { HomeStage } from "@/components/atoms/home/HomeStage";
import { cn } from "@/lib/utils";

export type HomeIntroStatementProps = {
  statement: string;
  className?: string;
};

export const HomeIntroStatement = ({
  statement,
  className,
}: HomeIntroStatementProps) => {
  return (
    <section className={cn("w-full py-12 sm:py-16 lg:py-20", className)}>
      <HomeStage>
        <p className="mx-auto w-full max-w-none text-center font-[family-name:var(--font-family-sans)] text-[1.75rem] font-semibold leading-[187.5%] text-[var(--color-text-primary)] sm:text-[35px] sm:leading-[187.5%]">
          {statement}
        </p>
      </HomeStage>
    </section>
  );
};
