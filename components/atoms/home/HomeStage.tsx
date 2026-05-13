import type { ReactNode } from "react";

import { homeStageClassName } from "@/constants/home-layout";
import { cn } from "@/lib/utils";

export type HomeStageProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Horizontal page gutter matching Figma insets (~147px at 1440). Does not constrain max width.
 */
export const HomeStage = ({ children, className }: HomeStageProps) => {
  return <div className={cn(homeStageClassName, className)}>{children}</div>;
};
