import React from "react";

import { cn } from "@/lib/cn";

export type TextVariant = "sm" | "base" | "lg";

export type TextProps = {
  as?: keyof JSX.IntrinsicElements;
  variant?: TextVariant;
  className?: string;
  children: React.ReactNode;
};

const variantClassName: Record<TextVariant, string> = {
  sm: "text-sm leading-5",
  base: "text-base leading-6",
  lg: "text-lg leading-7",
};

export const Text = ({
  as: Component = "p",
  variant = "base",
  className,
  children,
}: TextProps) => {
  return (
    <Component className={cn(variantClassName[variant], className)}>
      {children}
    </Component>
  );
};
