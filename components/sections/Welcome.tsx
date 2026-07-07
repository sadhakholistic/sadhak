'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { useScrollReveal } from '@/components/animations/useScrollReveal';
import { buttonClassName } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

export function Welcome() {
  const sectionRef = useRef<HTMLElement>(null);
  const stampRef = useRef<SVGGElement>(null);
  useScrollReveal(sectionRef, { stagger: 0.15 });

  useGSAP(
    () => {
      if (!stampRef.current || prefersReducedMotion()) return;
      gsap.matchMedia().add('(min-width: 768px)', () => {
        gsap.to(stampRef.current, {
          rotation: 360,
          duration: 40,
          repeat: -1,
          ease: 'none',
          svgOrigin: '65 65',
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="hola"
      ref={sectionRef}
      className="bg-surface-card relative overflow-hidden"
    >
      <div className="container-page">
        {/* Mobile: both portraits side by side above text */}
        <div className="mb-8 flex gap-3 md:hidden" data-reveal>
          <div className="relative aspect-3/4 flex-1 overflow-hidden rounded-lg">
            {/* TODO: swap for Stefi's real photo */}
            <Image
              src="/images/welcome/1.jpg"
              alt="Retrato cálido de Stefi en su práctica de yoga"
              fill
              sizes="50vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-3/4 flex-1 overflow-hidden rounded-lg">
            {/* TODO: swap for Stefi's real photo */}
            <Image
              src="/images/welcome/6.jpg"
              alt="Stefi en un momento de calma durante su práctica"
              fill
              sizes="50vw"
              className="object-cover object-[center_20%]"
            />
          </div>
        </div>

        {/* Desktop: staggered 3-column — left image high, right image low */}
        <div className="grid gap-10 md:grid-cols-[1fr_2fr_1fr] md:items-start md:pb-12 md:pt-10">
          {/* Left image — anchored to grid top (visually highest) */}
          <div
            className="relative hidden aspect-3/4 overflow-hidden rounded-lg md:block"
            data-reveal
          >
            {/* TODO: swap for Stefi's real photo */}
            <Image
              src="/images/welcome/1.jpg"
              alt="Retrato cálido de Stefi en su práctica de yoga"
              fill
              sizes="20vw"
              className="object-cover"
            />
          </div>

          {/* Center text — offset down a bit to sit between the two image heights */}
          <div
            className="prose-narrow mx-auto text-center md:mt-20"
            data-reveal
          >
            <p className="font-body text-md italic text-heading">
              ¡Bienvenida/o!
            </p>
            <h2 className="mt-4 text-xl leading-tight font-heading text-heading md:text-3xl">
              Hola, soy Stefania
            </h2>
            <p className="mt-4 text-md leading-relaxed text-body">
              Nací en un pequeño pueblo de Argentina donde viajar parecía
              imposible. El Yoga cambió eso... y cambió todo. Hoy comparto desde
              donde Dios quiera que esté, para que vos puedas practicar desde
              donde te encuentres.
            </p>
            <a
              href="#sobre"
              className={cn(buttonClassName('secondary', 'md'), 'mt-6')}
            >
              Ver más información
            </a>
          </div>

          {/* Right image — shifted DOWN so it ends lower than the left */}
          {/* outer div: relative for stamp positioning, no overflow-hidden so stamp can bleed out */}
          <div
            className="relative hidden aspect-3/4 md:mt-28 md:block"
            data-reveal
          >
            {/* inner div: clips the photo to rounded corners */}
            <div className="absolute inset-0 overflow-hidden rounded-lg">
              {/* TODO: swap for Stefi's real photo */}
              <Image
                src="/images/welcome/6.jpg"
                alt="Stefi en un momento de calma durante su práctica"
                fill
                sizes="20vw"
                className="object-cover object-[center_20%]"
              />
            </div>
            {/* Stamp: centered on the top-left corner of the image */}
            <div
              className="absolute top-0 left-0 z-10 translate-y-[-30%] translate-x-[-30%]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 130 130" width="130" height="130">
                <defs>
                  <path
                    id="welcomeArc"
                    d="M 65,65 m -50,0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                  />
                </defs>
                <g ref={stampRef}>
                  <text
                    style={{
                      fill: 'var(--terracota)',
                      fontSize: '9.5px',
                      fontFamily: 'var(--font-poppins), sans-serif',
                      fontWeight: 500,
                      letterSpacing: '0.12em',
                      opacity: 0.75,
                    }}
                  >
                    <textPath href="#welcomeArc" startOffset="0%">
                      SÂDHAK · HOLISTIC · YOGA · MEDITACIÓN · BIENESTAR
                    </textPath>
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
