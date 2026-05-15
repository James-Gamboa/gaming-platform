import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export const ensureGsapPlugins = (): void => {
  if (typeof window === "undefined" || registered) {
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
};
