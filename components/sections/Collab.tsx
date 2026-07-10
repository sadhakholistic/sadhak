'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { gsap, DURATION, EASE, prefersReducedMotion } from '@/lib/gsap';
import { useScrollReveal } from '@/components/animations/useScrollReveal';
import { SectionHeading } from '../ui/SectionHeading';

export function Collab() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  useScrollReveal(sectionRef, {
    stagger: 0.12,
    selector: '[data-reveal-text]',
  });

  useGSAP(
    () => {
      if (!gridRef.current) return;
      const cards = gsap.utils.toArray<HTMLElement>(
        '[data-reveal-card]',
        gridRef.current,
      );
      if (cards.length === 0) return;

      if (prefersReducedMotion()) {
        gsap.set(cards, { opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap.set(cards, { opacity: 0, y: 28, scale: 0.97 });
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: DURATION.reveal,
        ease: EASE.soft,
        stagger: 0.14,
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="collab"
      ref={sectionRef}
      className="bg-surface-card overflow-hidden"
    >
      <div className="container-page py-15">
        {/* Centered title */}
        <div className="mb-10 text-center md:mb-14" data-reveal-text>
          <SectionHeading
            eyebrow="Compromiso"
            title="Somos una comunidad que trasciende"
          />
        </div>

        {/*
          Desktop layout (md+):
            [LEFT: 2fr — tall portrait] │ [RIGHT: 3fr — top image full-width    ]
                                        │ [             bottom: image │ text     ]
          Mobile: single column, all items stacked with natural aspect ratios.
        */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-3 md:h-175 md:grid-cols-[2fr_3fr] md:gap-4"
        >
          {/* ── Left column: single tall image spanning the full height ── */}
          <div
            data-reveal-card
            className="relative aspect-4/3 overflow-hidden rounded-xl md:aspect-auto md:h-full"
          >
            <Image
              src="/images/colab/1.jpg"
              alt="Espacio de práctica de yoga en calma, luz cálida de tarde"
              fill
              sizes="(max-width: 768px) 100vw, 37vw"
              className="object-cover object-[center_30%] transition-transform duration-slow ease-gentle hover:scale-[1.03]"
            />
          </div>

          {/* ── Right column: two rows via inner grid ── */}
          <div className="grid grid-cols-1 gap-3 md:h-full md:grid-rows-[3fr_2fr] md:gap-4">
            {/* Right-top: wide image spanning the full right column width */}
            <div
              data-reveal-card
              className="relative aspect-4/3 overflow-hidden rounded-xl md:aspect-auto"
            >
              <Image
                src="/images/colab/21.jpg"
                alt="Mano en mudra, gesto de conexión y presencia"
                fill
                sizes="(max-width: 768px) 100vw, 63vw"
                className="object-cover transition-transform duration-slow ease-gentle hover:scale-[1.03]"
              />
            </div>

            {/* Right-bottom: two sub-columns — image on left, text on right */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
              {/* Bottom-left: image */}
              <div
                data-reveal-card
                className="relative aspect-4/3 overflow-hidden rounded-xl md:aspect-auto md:h-full"
              >
                {/* TODO: swap for Stefi's real photo */}
                <Image
                  src="/images/colab/3.jpg"
                  alt="Esterilla de yoga frente a un paisaje natural al amanecer"
                  fill
                  sizes="(max-width: 768px) 100vw, 32vw"
                  className="object-cover object-[center_60%] transition-transform duration-slow ease-gentle hover:scale-[1.03]"
                />
              </div>

              {/* Bottom-right: text block */}
              <div
                data-reveal-card
                className="flex flex-col justify-center rounded-xl bg-surface-page px-8 py-10 md:px-7 md:py-6"
              >
                <p className="eyebrow mb-3">Colaboración solidaria</p>
                <h3 className="text-lg leading-snug font-heading text-heading md:text-xl">
                  Colaboramos con una{' '}
                  <a
                    href="https://www.instagram.com/children_of_kenya?igsh=MXhlNmdqM2F4MmIyYw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-border-strong underline-offset-4 transition-colors duration-base ease-soft hover:text-accent"
                  >
                    ONG en Kenya
                  </a>
                  .
                </h3>
                <p className="mt-3 text-base leading-relaxed text-body">
                  El yoga como práctica que trasciende fronteras.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
