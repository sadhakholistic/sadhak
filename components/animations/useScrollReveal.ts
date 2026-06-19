"use client";

import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  DURATION,
  EASE,
  REVEAL_DISTANCE,
  prefersReducedMotion,
} from "@/lib/gsap";

export interface ScrollRevealOptions {
  /** CSS selector (scoped to the container) for the elements to reveal. Defaults to [data-reveal]. */
  selector?: string;
  /** Stagger between each matched element, in seconds. */
  stagger?: number;
  /** Upward travel distance in px. */
  y?: number;
  /** ScrollTrigger start position, relative to the container. */
  start?: string;
}

/**
 * Fade + small translateY reveal for a section's content blocks as it enters
 * the viewport, staggered slightly between elements — see CLAUDE.md §8
 * "Scroll reveals". Mark the elements to animate with `data-reveal` (or pass
 * a custom selector), and call this once per section, scoped to the
 * section's own ref.
 */
export function useScrollReveal(
  scopeRef: RefObject<HTMLElement | null>,
  options: ScrollRevealOptions = {}
) {
  const {
    selector = "[data-reveal]",
    stagger = 0.12,
    y = REVEAL_DISTANCE,
    start = "top 80%",
  } = options;

  useGSAP(
    () => {
      if (!scopeRef.current) return;
      const targets = gsap.utils.toArray<HTMLElement>(selector, scopeRef.current);
      if (targets.length === 0) return;

      if (prefersReducedMotion()) {
        gsap.set(targets, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(targets, { opacity: 0, y });
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: DURATION.reveal,
        ease: EASE.soft,
        stagger,
        scrollTrigger: {
          trigger: scopeRef.current,
          start,
          once: true,
        },
      });
    },
    { scope: scopeRef }
  );
}
