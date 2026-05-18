"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMotionSettings } from "@/components/motion/motion-context";
import { ensureGsapPlugins } from "@/lib/motion/register-gsap";
import { cn } from "@/lib/utils";

export type HomeNewReleasesHeroCopy = {
  title: string;
  subtitle: string;
  badgeLive: string;
  badgeWeekly: string;
};

export type HomeNewReleasesHeroProps = {
  copy: HomeNewReleasesHeroCopy;
  sectionRef: React.RefObject<HTMLElement | null>;
  className?: string;
};

export const HomeNewReleasesHero = ({
  copy,
  sectionRef,
  className,
}: HomeNewReleasesHeroProps) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const { motionEnabled } = useMotionSettings();

  useGSAP(
    () => {
      if (!motionEnabled || !heroRef.current) {
        return;
      }
      ensureGsapPlugins();

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = [
          badgeRef.current,
          titleRef.current,
          subtitleRef.current,
        ].filter(Boolean);

        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: 32, filter: "blur(10px)" },
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          },
        );

        if (sectionRef.current) {
          gsap.fromTo(
            heroRef.current,
            { yPercent: 4 },
            {
              yPercent: -4,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        }
      });

      return () => mm.revert();
    },
    { dependencies: [motionEnabled, sectionRef], scope: heroRef },
  );

  return (
    <div
      ref={heroRef}
      className={cn("relative z-[2] max-w-[54rem] space-y-5", className)}
    >
      <div
        ref={badgeRef}
        className="flex flex-wrap items-center gap-3"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[var(--color-surface-glass)]/70 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-text-primary)] backdrop-blur-md">
          <span className="relative flex size-2" aria-hidden>
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-[var(--color-brand-primary)] opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-[var(--color-brand-primary)] shadow-[0_0_12px_var(--color-brand-primary)]" />
          </span>
          {copy.badgeLive}
        </span>
        <span className="rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-xs font-medium text-[var(--color-text-primary)]/90 backdrop-blur-sm">
          {copy.badgeWeekly}
        </span>
      </div>

      <h2
        ref={titleRef}
        className="font-[family-name:var(--font-family-alt)] text-[clamp(2rem,5vw,3.35rem)] font-extrabold leading-[0.98] tracking-[-0.03em]"
      >
        <span
          className="bg-gradient-to-br from-[var(--color-text-primary)] via-[var(--color-text-primary)] to-[var(--color-brand-highlight-end)] bg-clip-text text-transparent"
        >
          {copy.title}
        </span>
      </h2>

      <p
        ref={subtitleRef}
        className="max-w-[38rem] text-base leading-relaxed text-[var(--color-text-primary)]/85 sm:text-lg"
      >
        {copy.subtitle}
      </p>
    </div>
  );
};
