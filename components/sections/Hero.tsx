'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { gsap, DURATION, EASE, prefersReducedMotion } from '@/lib/gsap';
import { buttonClassName } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { TrustBar } from './TrustBar';

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const eyebrow = root.querySelector("[data-hero='eyebrow']");
      const chars = root.querySelectorAll("[data-hero='char']");
      const tagline = root.querySelector("[data-hero='tagline']");
      const cta = root.querySelector("[data-hero='cta']");
      const imageMain = root.querySelector("[data-hero='image-main']");
      const imageSecond = root.querySelector("[data-hero='image-second']");

      if (prefersReducedMotion()) {
        gsap.set([eyebrow, ...chars, tagline, cta, imageMain, imageSecond], {
          opacity: 1,
          y: 0,
          x: 0,
        });
        return;
      }

      gsap.set([eyebrow, ...chars, tagline, cta], { opacity: 0, y: 20 });
      gsap.set(imageMain, { opacity: 0, y: 30 });
      gsap.set(imageSecond, { opacity: 0, y: 40, x: 20 });

      // The page-load thesis moment: eyebrow → headline chars → tagline/CTA →
      // images settle in from the right, per CLAUDE.md §8.
      const tl = gsap.timeline({ delay: 0.15 });

      tl.to(eyebrow, {
        opacity: 1,
        y: 0,
        duration: DURATION.base,
        ease: EASE.soft,
      })
        .to(
          chars,
          {
            opacity: 1,
            y: 0,
            duration: DURATION.slow,
            ease: EASE.soft,
            stagger: 0.035,
          },
          '-=0.1',
        )
        .to(
          [tagline, cta],
          {
            opacity: 1,
            y: 0,
            duration: DURATION.reveal,
            ease: EASE.soft,
            stagger: 0.1,
          },
          '-=0.25',
        )
        .to(
          imageMain,
          { opacity: 1, y: 0, duration: DURATION.reveal, ease: EASE.soft },
          '<-0.2',
        )
        .to(
          imageSecond,
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: DURATION.reveal,
            ease: EASE.soft,
          },
          '-=0.3',
        );
    },
    { scope: rootRef },
  );

  return (
    <section
      id="inicio"
      ref={rootRef}
      className="relative overflow-hidden bg-surface-page"
    >
      <div
        className="container-page grid items-center gap-6 py-15 
     md:grid-cols-[3fr_2fr] 
     lg:grid-cols-[8fr_5fr]"
      >
        {/* ── Left column: eyebrow → headline → tagline → CTA ── */}
        <div>
          <span data-hero="eyebrow" className="eyebrow mb-6 block">
            Yoga · Meditación · Bienestar integral
          </span>

          <h1 className="mb-6 font-heading font-light leading-tight text-heading text-[clamp(2.25rem,5vw,5.5rem)]">
            {'Sâdhak.Holistic'.split('').map((char, i) => (
              <span
                key={i}
                data-hero="char"
                className={cn('inline-block', char === '.' && 'text-accent')}
              >
                {char === ' ' ? ' ' : char}
              </span>
            ))}
          </h1>

          <p
            data-hero="tagline"
            className="mb-8 max-w-lg text-md leading-relaxed text-muted"
          >
            Yoga real, para personas reales que buscan conocerse más y acercarse
            a Dios a través de esta práctica de autoconocimiento.
          </p>

          <a
            data-hero="cta"
            href="#clases"
            className={cn(buttonClassName('primary', 'lg'))}
          >
            Ver clases
          </a>
        </div>

        {/* ── Right column: two overlapping images ── */}
        <div className="relative h-[420px] md:h-[500px] lg:h-[580px]">
          {/* Main image — taller, anchored top-right */}
          <div
            data-hero="image-main"
            className="absolute right-0 top-0 h-[88%] w-[80%] overflow-hidden rounded-xl shadow-lg"
          >
            <Image
              src="/images/hero/hero.jpg"
              alt="Práctica de yoga"
              fill
              priority
              sizes="(max-width: 768px) 80vw, 35vw"
              className="object-cover object-[center_10%]"
            />
          </div>
          <div
            data-hero="image-second"
            className="absolute bottom-0 left-0 h-[52%] w-[60%] rounded-xl shadow-md"
          >
            <div className="relative h-full w-full overflow-hidden rounded-lg">
              <Image
                src="/images/hero/hero2.jpg"
                alt="Práctica de yoga"
                fill
                sizes="(max-width: 768px) 60vw, 25vw"
                className="object-cover object-[center_25%]"
              />
            </div>
          </div>
        </div>
      </div>
      {/*<TrustBar />*/}
    </section>
  );
}
