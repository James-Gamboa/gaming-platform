"use client";

import { useMotionSettings } from "@/components/motion/motion-context";

import { cn } from "@/lib/utils";

export type FooterMotionPreferenceLabels = {
  enableCinematicMotion: string;
  disableCinematicMotion: string;
  blockedByOs: string;
};

type FooterMotionPreferenceProps = {
  labels: FooterMotionPreferenceLabels;
};

export const FooterMotionPreference = ({
  labels,
}: FooterMotionPreferenceProps) => {
  const {
    preferenceHydrated,
    motionEnabled,
    reducedMotion,
    userWantsMotion,
    setUserWantsMotion,
  } = useMotionSettings();

  if (!preferenceHydrated) {
    return (
      <div aria-hidden className="mx-auto min-h-[3rem] w-full max-w-xl" />
    );
  }

  const handleClick = (): void => {
    if (reducedMotion) {
      return;
    }
    setUserWantsMotion(!userWantsMotion);
  };

  const pressedLabel = motionEnabled
    ? labels.disableCinematicMotion
    : labels.enableCinematicMotion;

  return (
    <div className="space-y-2 text-left sm:text-center">
      <button
        type="button"
        className={cn(
          "text-xs font-semibold uppercase tracking-[0.16em] underline-offset-4 transition-colors hover:text-[var(--color-text-accent)] focus-visible:underline sm:text-sm sm:tracking-[0.22em]",
          reducedMotion
            ? "cursor-not-allowed opacity-65"
            : "text-[var(--color-text-muted)] hover:cursor-pointer",
        )}
        aria-pressed={motionEnabled ? "true" : "false"}
        disabled={reducedMotion}
        aria-describedby={reducedMotion ? "footer-motion-lock" : undefined}
        onClick={handleClick}
      >
        {pressedLabel}
      </button>
      {reducedMotion ? (
        <p
          id="footer-motion-lock"
          className="text-xs leading-relaxed text-[var(--color-text-muted)]"
        >
          {labels.blockedByOs}
        </p>
      ) : null}
    </div>
  );
};
