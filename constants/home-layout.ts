/**
 * Layout tokens derived from the Figma home frame (1440px reference).
 * Horizontal inset ≈147px; hero column ratio 527:806; services content width 1045px.
 */
export const HOME_GUTTER_REM = "9.1875rem"; // 147px @ 16px root

/** Full-width stage with Figma-aligned horizontal padding (no max-width cap). */
export const homeStageClassName = `w-full max-w-none px-[clamp(1rem,10.25vw,${HOME_GUTTER_REM})]`;

/** Inner content widths from Figma (only where the design specifies a fixed measure). */
export const HOME_INTRO_MAX_REM = "51.625rem"; // 826px
export const HOME_STORY_TEXT_MAX_REM = "34.0625rem"; // 545px
export const HOME_SERVICES_PANEL_MAX_REM = "65.3125rem"; // 1045px
export const HOME_NEWSLETTER_CARD_MAX_REM = "73.125rem"; // 1170px
