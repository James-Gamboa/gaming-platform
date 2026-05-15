"use client";

import { useRef, type ReactNode } from "react";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { useMotionSettings } from "@/components/motion/motion-context";
import { ensureGsapPlugins } from "@/lib/motion/register-gsap";

import { cn } from "@/lib/utils";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  /** Vertical offset preview (pixels) applied only when GSAP reveals. */
  y?: number;
  duration?: number;
  delay?: number;
};

/**
 * Lightweight viewport reveal — opacity + subtle translate via GPU transforms.
 */
export const ScrollReveal = ({
  children,
  className,
  y = 28,
  duration = 0.85,
  delay = 0,
}: ScrollRevealProps) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { motionEnabled } = useMotionSettings();

  useGSAP(
    () => {
      if (!motionEnabled || !wrapRef.current) {
        return;
      }
      ensureGsapPlugins();

      gsap.fromTo(
        wrapRef.current,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration,
          delay,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 90%",
            end: "top 40%",
            toggleActions: "play none none none",
          },
        },
      );
    },
    {
      dependencies: [motionEnabled, y, duration, delay],
      scope: wrapRef,
    },
  );

  return (
    <div ref={wrapRef} className={cn(className)}>
      {children}
    </div>
  );
};
