import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Shared animation timing, mirrored from the design tokens in app/globals.css
 * (--ease-soft, --ease-gentle, --duration-*) so JS-driven GSAP animations stay
 * in lockstep with the CSS-driven ones instead of re-inventing timing per
 * component. Keep these in sync if the tokens in globals.css ever change.
 */
export const EASE = {
  soft: "cubic-bezier(0.33, 0, 0.2, 1)",
  gentle: "cubic-bezier(0.4, 0, 0.2, 1)",
} as const;

/** Durations in seconds (GSAP's native unit) — token values are in ms. */
export const DURATION = {
  fast: 0.14,
  base: 0.24,
  slow: 0.42,
  /** Slightly slower than the micro-interaction scale — for bigger, scroll-triggered reveals. */
  reveal: 0.5,
} as const;

/** Small upward travel used by fade + translateY reveals (12–24px range per the animation brief). */
export const REVEAL_DISTANCE = 18;

/** True if the user has asked the OS for reduced motion. Safe to call on the client only. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger };
