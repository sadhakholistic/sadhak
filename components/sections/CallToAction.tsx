'use client';
import { useRef } from 'react';
import { buttonClassName } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { useScrollReveal } from '@/components/animations/useScrollReveal';

export function CallToAction() {
  const sectionRef = useRef<HTMLDivElement>(null);
  useScrollReveal(sectionRef, { stagger: 0.12 });

  return (
    <div ref={sectionRef} className="bg-surface-inverse">
      <div className="container-page">
        <div className="flex flex-col items-center px-6 py-15 text-center md:px-20">
          <p className="eyebrow" data-reveal>
            {' '}
            ¿Te identificás?{' '}
          </p>
          <h2
            className="mt-3 text-2xl leading-tight font-heading text-on-accent md:text-3xl"
            data-reveal
          >
            Sâdhak nació desde la vida real, no desde la perfección
          </h2>
          <p className="mt-4 text-md leading-normal text-on-dark" data-reveal>
            ¿Buscás practicar Yoga desde donde estás? <br /> ¿Sin perfección,
            solo conexión? <br /> ¿Buscás una comunidad unida por el Yoga, la
            Meditación y el Bienestar Integral?
          </p>
          <a
            href="#clases"
            className={cn(buttonClassName('soft', 'md'), 'mt-7')}
            data-reveal
          >
            Descubrí cómo empezar
          </a>
        </div>
      </div>
    </div>
  );
}
