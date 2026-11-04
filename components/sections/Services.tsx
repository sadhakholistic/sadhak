'use client';

import { useRef } from 'react';
import { useScrollReveal } from '@/components/animations/useScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ClassCard } from '@/components/ui/ClassCard';

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  // Heading block fades in on its own; the three cards reveal with their own
  // left-to-right/top-to-bottom stagger, per CLAUDE.md §8.
  useScrollReveal(sectionRef);
  useScrollReveal(sectionRef, {
    selector: '.class-card',
    stagger: 0.12,
    start: 'top 85%',
  });

  return (
    <section id="clases" ref={sectionRef} className="bg-surface-page">
      <div className="container-page py-15">
        <div className="lg:flex lg:items-start lg:gap-6 xl:gap-8">
          {/* Heading column — flush left, stays put as a sidebar once the cards move into a row. */}
          <div className="lg:w-74 lg:shrink-0 xl:w-82">
            <SectionHeading align="left" title="Practicá desde donde estés" />
            <p className="mt-4 max-w-md text-md leading-relaxed text-body">
              Clases en vivo, grabadas o individuales, cada paquete está pensado
              para acompañarte con voluntad y amor en tu práctica de Yoga,
              Meditación y Bienestar Integral.
            </p>
          </div>

          {/* Cards column — stacked on mobile, a row of three once there's room beside the heading. */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-0 lg:min-w-0 lg:flex-1 lg:grid-cols-3 lg:gap-5">
            <ClassCard
              image={{
                src: '/images/services/vivo.jpg',
                alt: 'Foto clases en vivo',
              }}
              title="Clases"
              category="En vivo"
              description="Practicá en grupo, en tiempo real, por Google Meet."
              details={[
                { label: 'Días', value: 'Miércoles' },
                {
                  label: 'Horario',
                  value: '8am España & 6pm Melbourne',
                },
                {
                  label: 'Plataforma',
                  value: 'Google Meet',
                },
              ]}
              ctaLabel="Reservar"
            />
            <ClassCard
              image={{
                src: '/images/services/grabadas.jpg',
                alt: 'Foto clases grabadas',
              }}
              title="Clases"
              category="Grabadas"
              description="Practicá cuando quieras, a tu propio ritmo."
              details={[
                { label: 'Validez', value: '30 días' },
                { label: 'Nivel', value: 'Todos los niveles' },
                { label: 'Formato', value: 'Google Drive' },
              ]}
              ctaLabel="Reservar"
            />
            <ClassCard
              image={{
                src: '/images/services/personal.jpg',
                alt: 'Foto clases personalizadas',
              }}
              title="Clase 1 a 1"
              category="Personalizada"
              description="Una práctica personalizada, solo para vos."
              details={[
                { label: 'Modalidad', value: 'Personalizada' },
                { label: 'Horario', value: 'A coordinar' },
                {
                  label: 'Plataforma',
                  value: 'Online o en vivo',
                },
              ]}
              ctaLabel="Agendar mi clase"
              highlight
            />
          </div>
        </div>
      </div>
    </section>
  );
}
