'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { useScrollReveal } from '@/components/animations/useScrollReveal';
import { buttonClassName } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const STAMP_TEXT =
  'SOBRE MÍ · AL SERVICIO DEL BIEN MAYOR · SOBRE MÍ · AL SERVICIO DEL BIEN MAYOR · ';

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
    <section id="sobre" ref={sectionRef} className="bg-surface-card">
      <div className="container-page py-15 grid items-center gap-14 md:grid-cols-2">
        <div className="relative" data-reveal>
          <div className="relative aspect-4/5 overflow-hidden rounded-xl shadow-md">
            {/* TODO: swap for Stefi's real photo */}
            <Image
              src="https://images.unsplash.com/photo-1554244933-d876deb6b2ff"
              alt="Stefi practicando yoga al aire libre, en un momento de quietud"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Signature decorative detail: rotating circular text, purely ambient — skip it for screen readers. */}
          <div
            aria-hidden="true"
            className="absolute -top-6 -right-6 size-28 select-none md:size-32"
          >
            <svg viewBox="0 0 160 160" className="h-full w-full">
              <g ref={ringRef}>
                <circle cx="80" cy="80" r="78" fill="var(--surface-card)" />
                <defs>
                  <path
                    id="stamp-circle"
                    fill="none"
                    d="M80,16 A64,64 0 0 1 80,144 A64,64 0 0 1 80,16"
                  />
                </defs>
                <text
                  fontSize="8.5"
                  letterSpacing="1.5"
                  fill="var(--terracota)"
                  className="font-heading uppercase"
                >
                  <textPath href="#stamp-circle">{STAMP_TEXT}</textPath>
                </text>
              </g>
              <circle cx="80" cy="80" r="26" fill="var(--surface-card)" />
            </svg>
            {/* unoptimized: see the comment on the matching nav logo — Next's re-encode of
                this thin-line mark renders as a solid block in Chromium otherwise. */}
            <Image
              src="/images/logo-terracota.png"
              alt=""
              width={32}
              height={32}
              unoptimized
              className="absolute top-1/2 left-1/2 size-9 -translate-x-1/2 -translate-y-1/2"
            />
          </div>
        </div>

        <div data-reveal>
          <h2 className="text-2xl leading-tight font-heading text-heading md:text-3xl">
            Yoga es volver a casa, a tu cuerpo, a tu respiración, a Dios.
          </h2>
          <p className="mt-5 text-md leading-relaxed text-body">
            En 2016 comencé a practicar Yoga casi sin saber de qué se trataba y
            sin imaginar cuánto transformaría mi vida. A medida que mi cuerpo se
            volvía más flexible, también lo hacía mi mente.
          </p>
          <p className="mt-4 text-md leading-relaxed text-body">
            El estrés se reducía, mi alma se expandía, y algo en mí empezó a
            animarse a soltar el control y vivir sus propios sueños. Con miedo,
            con incertidumbre, pero impulsada por algo más grande.
          </p>
          <p className="mt-4 text-md leading-relaxed text-body">
            Emigré, viajé, me perdí muchas veces y siempre me volví a encontrar
            más fortalecida. Me formé en Yoga para seguir conociéndome a mí
            misma, y en el camino aparecieron personas que confiaron en mí y me
            animaron a compartir esta práctica.
          </p>
          <p className="mt-4 text-md leading-relaxed text-heading italic">
            Sâdhak nació así: desde la vida real, no desde la perfección.
          </p>
          <p className="mt-4 text-md leading-relaxed text-body">
            Es una comunidad de personas con voluntad y amor que se regalan
            momentos de conexión y autoconocimiento a través del Yoga, la
            Meditación y el Bienestar Integral. Hoy sigo viajando, sigo
            aprendiendo, y comparto desde donde Dios quiera que esté para que
            vos puedas practicar desde donde te encuentres. Si yo pude, vos
            también podés.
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
