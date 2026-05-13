import { HomeNewsletterForm } from "@/components/molecules/home/HomeNewsletterForm";
import { HomeStage } from "@/components/atoms/home/HomeStage";
import { HOME_NEWSLETTER_CARD_MAX_REM } from "@/constants/home-layout";
import { cn } from "@/lib/utils";

export type HomeNewsletterSectionProps = {
  copy: {
    title: string;
    description: string;
    emailPlaceholder: string;
    submit: string;
    a11y: {
      section: string;
      form: string;
      email: string;
      submit: string;
    };
  };
  className?: string;
};

export const HomeNewsletterSection = ({
  copy,
  className,
}: HomeNewsletterSectionProps) => {
  return (
    <section
      id="newsletter"
      aria-label={copy.a11y.section}
      className={cn("w-full pb-20 pt-4 sm:pb-24 lg:pb-28", className)}
    >
      <HomeStage>
        <div
          className="mx-auto w-full rounded-[15px] bg-[var(--color-surface-elevated)] px-6 py-10 shadow-[var(--shadow-card)] sm:px-10 sm:py-12 lg:px-14 lg:py-14"
          style={{ maxWidth: HOME_NEWSLETTER_CARD_MAX_REM }}
        >
          <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
            <div className="w-full min-w-0 max-w-[40rem] space-y-4">
              <h2 className="font-[family-name:var(--font-family-sans)] text-[1.75rem] font-medium leading-tight text-[var(--color-text-primary)] sm:text-[1.875rem]">
                {copy.title}
              </h2>
              <p className="text-[1.0625rem] leading-relaxed text-[var(--color-text-primary)]">
                {copy.description}
              </p>
            </div>
            <HomeNewsletterForm
              copy={{
                emailPlaceholder: copy.emailPlaceholder,
                submit: copy.submit,
                a11yForm: copy.a11y.form,
                a11yEmail: copy.a11y.email,
                a11ySubmit: copy.a11y.submit,
              }}
              className="w-full lg:ml-auto lg:max-w-none"
            />
          </div>
        </div>
      </HomeStage>
    </section>
  );
};
