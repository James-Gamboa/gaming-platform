"use client";

import type { ReactNode } from "react";

import { MotionProvider } from "@/components/motion/motion-context";
import { SmoothScrollProvider } from "@/components/motion/smooth-scroll-provider";
import { TooltipProvider } from "@/components/ui/tooltip";

type ProvidersProps = {
  children: ReactNode;
};

export const Providers = ({ children }: ProvidersProps) => {
  return (
    <MotionProvider>
      <SmoothScrollProvider>
        <TooltipProvider>{children}</TooltipProvider>
      </SmoothScrollProvider>
    </MotionProvider>
  );
};
