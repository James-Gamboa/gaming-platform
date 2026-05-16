"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

import { useMotionSettings } from "@/components/motion/motion-context";
import { ensureGsapPlugins } from "@/lib/motion/register-gsap";

const LenisReactContext = createContext<Lenis | null>(null);

export const useLenisOptional = (): Lenis | null =>
  useContext(LenisReactContext);

type SmoothScrollProviderProps = {
  children: ReactNode;
};

export const SmoothScrollProvider = ({
  children,
}: SmoothScrollProviderProps) => {
  const pathname = usePathname();
  const { motionEnabled } = useMotionSettings();
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    ensureGsapPlugins();

    if (!motionEnabled) {
      lenisRef.current = null;
      setLenisInstance(null);
      ScrollTrigger.refresh();
      return;
    }

    let cancelled = false;
    let tickerCb: ((time: number) => void) | null = null;
    let activeLenis: Lenis | null = null;

    void import("lenis").then(({ default: LenisCtor }) => {
      if (cancelled) {
        return;
      }

      const lenis = new LenisCtor({
        duration: 1.08,
        smoothWheel: true,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.35,
        autoRaf: false,
      });

      activeLenis = lenis;
      lenisRef.current = lenis;
      setLenisInstance(lenis);

      lenis.on("scroll", ScrollTrigger.update);

      tickerCb = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickerCb);
      gsap.ticker.lagSmoothing(0);

      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      activeLenis?.destroy();
      activeLenis = null;
      lenisRef.current = null;
      setLenisInstance(null);

      if (tickerCb) {
        gsap.ticker.remove(tickerCb);
        tickerCb = null;
      }

      ScrollTrigger.refresh();
    };
  }, [motionEnabled]);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(id);
    };
  }, [pathname, motionEnabled]);

  return (
    <LenisReactContext.Provider value={lenisInstance}>
      {children}
    </LenisReactContext.Provider>
  );
};
