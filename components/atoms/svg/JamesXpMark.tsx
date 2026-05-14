import Image from "next/image";

import {
  JAMES_XP_LOGO_HEIGHT,
  JAMES_XP_LOGO_PATH,
  JAMES_XP_LOGO_WIDTH,
} from "@/constants/brand-logo";
import { cn } from "@/lib/utils";

export type JamesXpMarkProps = {
  className?: string;
  "aria-hidden"?: boolean;
};

/**
 * JamesXP logo from exported brand PNG (`public/images/home/logo-james-xp.png`).
 * Height drives scale (`h-12` / `sm:h-16`); width follows intrinsic aspect ratio.
 */
export const JamesXpMark = ({
  className,
  "aria-hidden": ariaHidden = true,
}: JamesXpMarkProps) => {
  return (
    <Image
      src={JAMES_XP_LOGO_PATH}
      alt=""
      width={JAMES_XP_LOGO_WIDTH}
      height={JAMES_XP_LOGO_HEIGHT}
      className={cn("h-12 w-auto shrink-0 sm:h-16", className)}
      aria-hidden={ariaHidden}
      sizes="(max-width: 640px) 200px, 280px"
      priority={false}
    />
  );
};
