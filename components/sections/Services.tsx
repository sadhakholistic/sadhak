'use client';

import { useRef } from 'react';
import { useScrollReveal } from '@/components/animations/useScrollReveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ClassCard } from '@/components/ui/ClassCard';
import { IconLive, IconPersonal, IconRecorded } from '@/components/ui/icons';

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
        <SectionHeading
          title="Practicá conmigo, desde donde te encuentres"
          intro="Este es un espacio holístico creado con mucho amor para que puedas
explorar y profundizar en las prácticas de Yoga, Meditación y Bienestar
Integral."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <ClassCard
            icon={<IconLive />}
            title="Clase en vivo - grupales"
            badgeLabel="En vivo"
            badgeVariant="live"
            details={[
              { label: 'Días', value: 'Miércoles' },
              { label: 'Horario', value: '6:00 - 7:00pm' },
              {
                label: 'Plataforma',
                value: 'Google Meet',
              },
            ]}
            price="$15 AUD"
            secondaryPrice="≈ $10 USD"
            pricePack={{
              label: 'Pack x 4 clases',
              price: '$48 AUD',
              secondaryPrice: '≈ $34 USD',
            }}
            pricePackNote="El pack x 4 clases tiene vigencia de 2 meses."
            ctaLabel="Quiero esta clase"
          />
          <ClassCard
            icon={<IconRecorded />}
            title="Clase grabada"
            badgeLabel="Grabada"
            badgeVariant="terracota"
            details={[
              { label: 'Validez', value: '30 días' },
              { label: 'Nivel', value: 'Todos los niveles' },
              { label: 'Formato', value: 'Google Drive' },
            ]}
            price="$10 AUD"
            secondaryPrice="≈ $7 USD"
            pricePack={{
              label: 'Pack x 4 clases',
              price: '$48 AUD',
              secondaryPrice: '≈ $34 USD',
            }}
            pricePackNote="El pack x 4 clases tiene vigencia de 2 meses."
            ctaLabel="Quiero esta clase"
          />
          <ClassCard
            icon={<IconPersonal />}
            title="Clase 1 a 1"
            badgeLabel="Personalizada"
            badgeVariant="accent"
            details={[
              { label: 'Modalidad', value: '1 a 1, personalizada' },
              { label: 'Horario', value: 'A coordinar' },
              {
                label: 'Plataforma',
                value: 'Online o en vivo',
              },
            ]}
            price="$40 AUD"
            secondaryPrice="≈ $26 USD"
            ctaLabel="Reservar mi espacio"
            highlight
          />
        </div>

        <p className="mt-10 text-center text-sm italic text-faint">
          Los horarios corren en hora de Melbourne. Si ninguno te queda cómodo,
          escribime y nos coordinamos.
        </p>
      </div>
    </section>
  );
}
