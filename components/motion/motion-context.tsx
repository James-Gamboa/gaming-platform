"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { MOTION_STORAGE_KEY } from "@/lib/motion/constants";

type MotionContextValue = {
  preferenceHydrated: boolean;
  /** True when the OS requests reduced motion. */
  reducedMotion: boolean;
  /** Effective flag: user allows motion and OS does not request reduced motion. */
  motionEnabled: boolean;
  /** Stored user preference only (ignores OS PRM). */
  userWantsMotion: boolean;
  setUserWantsMotion: (next: boolean) => void;
};

const MotionContext = createContext<MotionContextValue | null>(null);

type MotionProviderProps = {
  children: ReactNode;
};

export const MotionProvider = ({ children }: MotionProviderProps) => {
  const [preferenceHydrated, setPreferenceHydrated] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [userWantsMotion, setUserWantsMotionState] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPref = () => {
      setReducedMotion(mq.matches);
    };
    syncPref();

    mq.addEventListener("change", syncPref);

    try {
      const stored = window.localStorage.getItem(MOTION_STORAGE_KEY);
      if (stored === "0") {
        setUserWantsMotionState(false);
      }
      if (stored === "1") {
        setUserWantsMotionState(true);
      }
    } catch {
      // ignore storage denial
    }

    setPreferenceHydrated(true);

    return () => {
      mq.removeEventListener("change", syncPref);
    };
  }, []);

  const setUserWantsMotion = useCallback((next: boolean) => {
    setUserWantsMotionState(next);
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, next ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, []);

  const motionEnabled =
    preferenceHydrated && !reducedMotion && userWantsMotion;

  const value = useMemo(
    () => ({
      preferenceHydrated,
      reducedMotion,
      motionEnabled,
      userWantsMotion,
      setUserWantsMotion,
    }),
    [
      motionEnabled,
      preferenceHydrated,
      reducedMotion,
      userWantsMotion,
      setUserWantsMotion,
    ],
  );

  return (
    <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
  );
};

export const useMotionSettings = (): MotionContextValue => {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error("useMotionSettings must be used within MotionProvider");
  }
  return ctx;
};

export const useMotionSettingsOptional =
  (): MotionContextValue | null => {
    return useContext(MotionContext);
  };
