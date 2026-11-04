'use client';

import { useRef } from 'react';
import { useScrollReveal } from '@/components/animations/useScrollReveal';
import { IconInstagram, IconMail, IconWhatsApp } from '@/components/ui/icons';

const CONTACT_ITEMS = [
  {
    icon: IconInstagram,
    label: 'Instagram',
    value: '@sadhak.holistic',
    href: 'https://instagram.com/sadhak.holistic',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
  {
    icon: IconWhatsApp,
    label: 'WhatsApp',
    value: 'Mensaje directo',
    href: 'https://wa.me/34613907907',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
  {
    icon: IconMail,
    label: 'Email',
    value: 'sadhak.holistic@gmail.com',
    href: 'mailto:sadhak.holistic@gmail.com',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollReveal(sectionRef, { stagger: 0.15 });

  return (
    <section id="contacto" ref={sectionRef} className="bg-surface-card">
      <div className="container-page py-15 grid gap-14 md:grid-cols-2">
        <div data-reveal>
          <h2 className="text-2xl leading-tight font-heading text-heading md:text-3xl">
            ¿Querés practicar?
          </h2>
          <p className="mt-4 max-w-md text-md leading-relaxed text-body">
            Escribime por WhatsApp o mail, con amor te acompaño. Contame qué
            buscás y armamos juntos el camino.
          </p>
        </div>
        <div data-reveal>
          <ul className="mt-8 flex flex-col gap-5">
            {CONTACT_ITEMS.map(
              ({ icon: Icon, label, value, href, target, rel }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={target}
                    rel={rel}
                    className="group flex items-center gap-4"
                  >
                    <span className="flex size-11 items-center justify-center rounded-round bg-surface-card text-heading transition-colors duration-base ease-soft group-hover:bg-terracota-15">
                      <span className="size-5">
                        <Icon />
                      </span>
                    </span>
                    <span>
                      <span className="block text-xs tracking-wide text-faint uppercase">
                        {label}
                      </span>
                      <span className="block text-body">{value}</span>
                    </span>
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
