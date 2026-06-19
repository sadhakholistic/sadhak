"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  DURATION,
  EASE,
  REVEAL_DISTANCE,
  prefersReducedMotion,
} from "@/lib/gsap";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  y?: number;
  start?: string;
  /** Optional delay in seconds, for hand-staggering a couple of standalone blocks. */
  delay?: number;
}

/**
 * Self-contained fade + translateY reveal for a single block, for the cases
 * where wiring up `data-reveal` + useScrollReveal in the parent section is
 * overkill (e.g. one standalone image or callout). For multiple sibling
 * elements that should reveal together with a stagger, prefer
 * `useScrollReveal` scoped to the section instead.
 */
export function Reveal({ children, className, y = REVEAL_DISTANCE, start = "top 85%", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;

      if (prefersReducedMotion()) {
        gsap.set(ref.current, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(ref.current, { opacity: 0, y });
      gsap.to(ref.current, {
        opacity: 1,
        y: 0,
        delay,
        duration: DURATION.reveal,
        ease: EASE.soft,
        scrollTrigger: {
          trigger: ref.current,
          start,
          once: true,
        },
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
