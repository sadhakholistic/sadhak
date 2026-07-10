'use client';

import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { gsap, DURATION, EASE, prefersReducedMotion } from '@/lib/gsap';
import { useScrollReveal } from '@/components/animations/useScrollReveal';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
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
    href: 'https://wa.me/61466065218',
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
  const contentRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');

  useScrollReveal(sectionRef, { stagger: 0.15 });

  /** Cross-fades the form/confirmation wrapper out, swaps its content, then fades it back in. */
  function crossfade(after: () => void) {
    const el = contentRef.current;
    if (!el || prefersReducedMotion()) {
      after();
      return;
    }
    gsap.to(el, {
      opacity: 0,
      y: -10,
      duration: DURATION.base,
      ease: EASE.soft,
      onComplete: () => {
        after();
        gsap.fromTo(
          el,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: DURATION.reveal, ease: EASE.soft },
        );
      },
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nombre = (data.get('nombre') as string) || '';
    crossfade(() => {
      setName(nombre);
      setSubmitted(true);
    });
  }

  function handleReset() {
    crossfade(() => setSubmitted(false));
  }

  return (
    <section id="contacto" ref={sectionRef} className="bg-surface-page">
      <div className="container-page py-15 grid gap-14 md:grid-cols-2">
        <div data-reveal>
          <h2 className="text-2xl leading-tight font-heading text-heading md:text-3xl">
            ¿Quieres practicar?
          </h2>
          <p className="mt-4 max-w-md text-md leading-relaxed text-body">
            Puedes llenar el formulario o escribirme por mensaje directo, con
            amor te acompaño. Cuentame qué buscás y armamos juntas/juntos el
            camino que mejor te haga sentir.
          </p>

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

        <Card data-reveal className="flex min-h-[28rem] flex-col p-8">
          <div ref={contentRef} className="flex flex-1 flex-col">
            {submitted ? (
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <h3 className="text-xl font-heading text-heading">
                  Gracias, {name || 'amiga'}
                </h3>
                <p className="mt-3 text-md leading-relaxed text-muted">
                  Recibo tu mensaje con mucho cariño. Te respondo pronto!
                </p>
                <Button
                  type="button"
                  variant="secondary"
                  className="mt-6"
                  onClick={handleReset}
                >
                  Enviar otro mensaje
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <Input
                  label="Tu nombre"
                  name="nombre"
                  placeholder="¿Cómo te llamás?"
                  required
                />
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="tu@email.com"
                  required
                />
                <Textarea
                  label="Tu mensaje"
                  name="mensaje"
                  placeholder="Contame qué buscás..."
                  maxLength={250}
                />
                <Button type="submit" className="w-full">
                  Enviar mensaje
                </Button>
                <p className="text-xs text-faint">
                  Al enviar este formulario aceptas nuestra{' '}
                  <a
                    href="/privacy"
                    className="hover:text-heading transition-colors duration-base"
                  >
                    Política de Privacidad
                  </a>
                </p>
              </form>
            )}
          </div>
        </Card>
      </div>
    </section>
  );
}
