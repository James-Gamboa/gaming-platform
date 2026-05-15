"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

import { useMotionSettings } from "@/components/motion/motion-context";
import { useLenisOptional } from "@/components/motion/smooth-scroll-provider";

import { cn } from "@/lib/utils";

type MotionStickySiteHeaderProps = ComponentPropsWithoutRef<"header">;

export const MotionStickySiteHeader = ({
  className,
  children,
  ...rest
}: MotionStickySiteHeaderProps) => {
  const headerRef = useRef<HTMLElement | null>(null);
  const lenis = useLenisOptional();
  const { motionEnabled } = useMotionSettings();

  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) {
      return;
    }

    if (!motionEnabled) {
      headerEl.removeAttribute("data-motion-site-header-depth");
      return;
    }

    const compute = (): void => {
      const scrollY = lenis ? lenis.scroll : window.scrollY;
      const elevated = scrollY > 28;
      headerEl.dataset.motionSiteHeaderDepth = elevated ? "elevated" : "idle";
    };

    compute();
    const unsubscribeLenis = lenis?.on("scroll", compute);
    window.addEventListener("scroll", compute, { passive: true });

    return () => {
      unsubscribeLenis?.();
      window.removeEventListener("scroll", compute);
      headerEl.removeAttribute("data-motion-site-header-depth");
    };
  }, [lenis, motionEnabled]);

  return (
    <header
      {...rest}
      ref={headerRef}
      data-motion-site-header=""
      className={cn(className)}
    >
      {children}
    </header>
  );
};

MotionStickySiteHeader.displayName = "MotionStickySiteHeader";
