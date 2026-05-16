"use client";

import {
  cloneElement,
  isValidElement,
  useRef,
  type PointerEventHandler,
  type ReactElement,
  type ReactNode,
} from "react";

import { useMotionSettings } from "@/components/motion/motion-context";

type MagneticNudgeChild = ReactElement<{
  className?: string;
  style?: React.CSSProperties;
}>;

type MagneticNudgeProps = {
  children: ReactNode;
  /** Max displacement in px — keep tiny for understated polish. */
  strength?: number;
};

const prefersFinePointer = (): boolean =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(pointer: fine)").matches &&
  window.matchMedia("(hover: hover)").matches;

/**
 * Soft magnetic chase for primary CTAs — CPU-light transform only.
 */
export const MagneticNudge = ({
  children,
  strength = 10,
}: MagneticNudgeProps) => {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const { motionEnabled } = useMotionSettings();

  const handleMove: PointerEventHandler<HTMLSpanElement> = (event) => {
    if (
      !motionEnabled ||
      !prefersFinePointer() ||
      !wrapRef.current ||
      !wrapRef.current.firstElementChild
    ) {
      return;
    }
    const child = wrapRef.current.firstElementChild as HTMLElement;
    const rect = child.getBoundingClientRect();
    const dx =
      ((event.clientX - rect.left - rect.width / 2) / rect.width) *
      strength *
      2;
    const dy =
      ((event.clientY - rect.top - rect.height / 2) / rect.height) *
      strength *
      2;
    child.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
  };

  const handleLeave: PointerEventHandler<HTMLSpanElement> = () => {
    const child = wrapRef.current?.firstElementChild as HTMLElement | undefined;
    if (!child) {
      return;
    }
    child.style.transition = "transform 0.35s ease";
    child.style.transform = "";
    window.requestAnimationFrame(() => {
      child.style.transition = "";
    });
  };

  if (!isValidElement(children) || !(children as MagneticNudgeChild).props) {
    return <>{children}</>;
  }

  if (!motionEnabled || !prefersFinePointer()) {
    return children;
  }

  const child = cloneElement(children as MagneticNudgeChild, {
    className: `${
      (children as MagneticNudgeChild).props.className ?? ""
    } motion-magnetic-target`.trim(),
    style: {
      ...(children as MagneticNudgeChild).props.style,
      transition: "transform 0.2s cubic-bezier(.16, 1, .3, 1)",
    },
  });

  return (
    <span
      ref={wrapRef}
      className="inline-flex motion-magnetic-shell"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
      style={{ contain: "layout" }}
    >
      {child}
    </span>
  );
};
