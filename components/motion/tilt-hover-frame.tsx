"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEventHandler,
  type ReactNode,
} from "react";

import { useMotionSettings } from "@/components/motion/motion-context";

import { cn } from "@/lib/utils";

type TiltHoverFrameProps = {
  children: ReactNode;
  className?: string;
  /** Tilt intensity in degrees — keep low for ergonomics & performance. */
  maxTilt?: number;
};

const readFineHover = (): boolean =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(pointer: fine)").matches &&
  window.matchMedia("(hover: hover)").matches;

/**
 * Subtle 3D tilt for cards — pointer-fine desktops only, stable SSR shell.
 */
export const TiltHoverFrame = ({
  children,
  className,
  maxTilt = 6,
}: TiltHoverFrameProps) => {
  const shellRef = useRef<HTMLDivElement>(null);
  const [tiltEligible, setTiltEligible] = useState(false);
  const { motionEnabled } = useMotionSettings();

  useEffect(() => {
    setTiltEligible(readFineHover());
  }, []);

  const tiltActive = motionEnabled && tiltEligible;

  const handlePointerMove: PointerEventHandler<HTMLDivElement> = (event) => {
    if (!tiltActive || !shellRef.current) {
      return;
    }

    const node = shellRef.current;
    const rect = node.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;

    node.style.transform = [
      `perspective(1100px)`,
      `rotateX(${(-ny * maxTilt).toFixed(3)}deg)`,
      `rotateY(${(nx * maxTilt).toFixed(3)}deg)`,
      `translateZ(0)`,
    ].join(" ");
  };

  const handlePointerLeave: PointerEventHandler<HTMLDivElement> = (): void => {
    if (!shellRef.current) {
      return;
    }
    shellRef.current.style.transform = "";
  };

  return (
    <div
      ref={shellRef}
      data-motion-tilt-shell={tiltActive ? "on" : "off"}
      className={cn(
        tiltActive
          ? "motion-tilt-on relative h-full w-full rounded-[inherit]"
          : "contents motion-tilt-off",
        tiltActive &&
          "[transform-style:preserve-3d] will-change-transform [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] [transition-duration:180ms]",
        className,
      )}
      {...(tiltActive
        ? {
            onPointerMove: handlePointerMove,
            onPointerLeave: handlePointerLeave,
            onPointerCancel: handlePointerLeave,
          }
        : {})}
    >
      {children}
    </div>
  );
};
