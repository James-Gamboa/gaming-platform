/**
 * Shared Tailwind classes for clickable surfaces (pointer + subtle motion).
 */
export const interactivePointerClassName =
  "cursor-pointer transition-[color,background-color,border-color,transform,opacity,box-shadow] duration-200";

export const interactiveChipClassName =
  "cursor-pointer transition-[color,background-color,border-color,transform,opacity] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]";

export const interactiveCardLinkClassName =
  "cursor-pointer transition-transform duration-300 will-change-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-primary)]";
