'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { useScrollReveal } from '@/components/animations/useScrollReveal';
import { buttonClassName } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const ringRef = useRef<SVGGElement>(null);
  useScrollReveal(sectionRef, { stagger: 0.15 });

  // The one acceptable ambient/infinite animation in the brief — a very slow,
  // continuous rotation of the stamp's circular text. Linear, no easing.
  useGSAP(
    () => {
      if (!ringRef.current || prefersReducedMotion()) return;
      gsap.to(ringRef.current, {
        rotation: 360,
        duration: 50,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });
    },
    { scope: sectionRef },
  );

  return (
    <section id="sobre" ref={sectionRef} className="bg-surface-page">
      <div className="container-page py-15 grid items-center gap-14 md:grid-cols-2">
        <div className="relative" data-reveal>
          <div className="relative aspect-4/5 overflow-hidden rounded-xl shadow-md">
            {/* TODO: swap for Stefi's real photo */}
            <Image
              src="/images/about/1.jpg"
              alt="Stefi practicando yoga al aire libre, en un momento de quietud"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Signature decorative detail: rotating circular text, purely ambient — skip it for screen readers. */}
        </div>

        <div data-reveal>
          <h2 className="text-2xl leading-tight font-heading text-heading md:text-3xl">
            Yoga es volver a casa, a tu cuerpo, a tu respiración, a Dios.
          </h2>
          <p className="mt-5 text-md leading-relaxed text-body">
            En 2016 empecé a practicar Yoga casi sin saber de qué se trataba,
            sin imaginar cuánto transformaría mi vida. A medida que mi cuerpo se
            volvía más flexible, también lo hacía mi mente. El estrés se
            reducía, mi alma se expandía, y algo en mí empezó a animarse a
            soltar el control y vivir sus propios sueños. Con miedo, con
            incertidumbre, pero impulsada por algo más grande.
          </p>
          <p className="mt-4 text-md leading-relaxed text-body">
            Emigré, viajé, me perdí muchas veces y siempre me volví a encontrar
            más fortalecida.
          </p>
          <p className="mt-4 text-md leading-relaxed text-heading italic">
            Me formé en Yoga para seguir conociéndome a mí misma. En el camino,
            aparecieron personas que confiaron en mí y me animaron a compartir
            esta práctica.
          </p>

          <a
            href="#clases"
            className={cn(buttonClassName('primary', 'md'), 'mt-7')}
          >
            Ver clases
          </a>
        </div>
      </div>
    </section>
  );
}
