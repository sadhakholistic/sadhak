'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { useScrollReveal } from '@/components/animations/useScrollReveal';
import { Card } from '../ui/Card';
import { cn } from '@/lib/cn';

interface Review {
  quote: string;
  author: string;
}

const REVIEWS: Review[] = [
  {
    quote:
      'Nos enseñaste algo mucho más bonito y profundo que la práctica de asanas: creaste una comunidad, creaste sentido de pertenencia. Fuiste capaz de mostrarnos como el amor, la bondad, y la práctica del yoga van de la mano. Cada clase, cada encuentro fue mucho más que movimiento. Fue un espacio cálido, sencillo y amoroso donde conectar con nosotros mismos.',
    author: 'Familia yogui de Melbourne',
  },
  {
    quote:
      'Quería tomarme el tiempo para agradecerte por traer a mi vida nuevamente el Yoga y la conexión conmigo misma. Hacía años que no me sentía tan bien después de una actividad, pero entendí que no es solo una actividad: es una conexión con el alma y con otras almas.',
    author: 'Mar (Argentina)',
  },
  {
    quote:
      'Gracias Stefi por compartir tus conocimientos. Ayudas a otros a despertar su conciencia y a buscar su mejor versión. Eres una inspiración para mí.',
    author: 'Gadea (España)',
  },
  {
    quote:
      'El sábado di mi primera clase de yoga. Tuve un solo alumno, y fue más que suficiente. Quería compartirlo porque esta curiosidad nació con vos, regalándonos tu tiempo y sabiduría. Gracias por inspirarme y acompañarme en este camino.',
    author: 'Martin (Argentina)',
  },
  {
    quote:
      'Stefita del amor! Gracias por aparecer en el momento indicado con yoga para el corazón.',
    author: 'Cami (Chile)',
  },
  {
    quote:
      'Me sentí mejor y hoy siento la espalda menos tensa, lo cual me parece increíble porque solo estuve ese rato. Y algo genial es que me super relajó. Para el bocho también sirve, parece jajaja.',
    author: 'Diego (Argentina)',
  },
  {
    quote:
      'Quería agradecerte porque fuiste una gran inspiración para mí durante mi profesorado de yoga. El otro día, dando mi primera clase a personas que nunca habían hecho yoga, sentí una alegría enorme y me dieron ganas de seguir profundizando y compartiendo esta práctica. Siempre me acuerdo de tus clases en Sydney. Me emociona ver cómo seguís creciendo con tus clases y talleres. De verdad, gracias por tu generosidad y por haber sido una inspiración tan importante en este camino.',
    author: 'Mili (Argentina)',
  },
  {
    quote:
      'Querida Stefi!! Que lujo fue conocerte. Llegaste a mi vida en un momento donde estaba muy dark y gracias a ti y al yoga pude lidiar con ello mejor. Gracias, gracias, gracias, por todo lo que entregas',
    author: 'Yessi (Chile)',
  },
  {
    quote:
      'Cuando llegué a la salita, no sabía lo que significaba el yoga, pensaba que consistía en estirar y esas cosas… Ahora entendí que el yoga es mucho más… es amor, amistad, calor, hogar, risas y momentos en los que una se para a respirar. Gracias por ser esa calma que tanto necesitaba y por ayudarme a encontrarme a mí misma.',
    author: 'Lau (España)',
  },
  {
    quote:
      'Gracias por regalarme tantos momentos lindos, por sacar tantas emociones, por crear esa conexión y entrar en mi casa en cada encuentro.',
    author: 'Carla (Argentina)',
  },
  {
    quote:
      'Che! Querida, compartir este tiempo contigo ha sido una bendición y aprendizaje constante. Gracias por crear comunidad y unidad.',
    author: 'Betts (Chile)',
  },
  {
    quote:
      'Gracias por abrirme las puertas de tu casa y de la querida salita, me sentí super cómoda desde el primer momento en el que entré. Gracias por ayudarme a descubrir este mundo del yoga, que dudo, que vaya a irse de mi vida.',
    author: 'Laia (España)',
  },
  {
    quote:
      'Mi Stefi. Gracias por mostrarme el camino del yoga y siempre ayudarme a sacar lo mejor para encontrar mi mejor versión',
    author: 'Marian (Argentina)',
  },
  {
    quote:
      'Aprendí que el yoga es mucho más que asanas, que escuchar y respetar nuestro cuerpo es esencial para conocernos y para conectar con nosotras mismas, con los otros y el universo.',
    author: 'Anna (España)',
  },
  {
    quote:
      'Gracias por tus clases de yoga, realmente me han significado mucho, la forma en que las compartes me parece muy bonito y ha creado un impacto en mi para ir conociéndome un poquito mejor, muchísimas gracias!.',
    author: 'Marta (España)',
  },
  {
    quote:
      'Gracias por todo el cariño y amor que entregas en cada clase, por las charlas, las reflexiones, la inspiración y motivación.',
    author: 'Nia (Chile)',
  },
  {
    quote:
      'Stefi is a fantastic yoga teacher. She has very good knowledge about yoga and has developed her own style of practice. Her focus is on helping people relax. Her explanation of the yoga philosophy before the session is enriching and overall I find my time with her in the class worthwhile. I wish her all the very best.',
    author: 'Gokula (Melbourne)',
  },
];

/** Track travel, in px/second — slow and continuous, per the brand's "gentle light" motion brief. */
const MARQUEE_SPEED = 34;

/** Reviews longer than this get collapsed behind a "Leer más" toggle. */
const WORD_LIMIT = 30;

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function truncateWords(text: string, limit: number) {
  const words = text.trim().split(/\s+/);
  if (words.length <= limit) return { preview: text, truncated: false };
  return { preview: words.slice(0, limit).join(' ') + '…', truncated: true };
}

function ReviewCard({ quote, author }: Review) {
  const [expanded, setExpanded] = useState(false);
  const { preview, truncated } = truncateWords(quote, WORD_LIMIT);

  return (
    <Card className="flex h-full flex-col gap-4 p-8">
      <p className="flex-1 text-base leading-relaxed text-body italic">
        {expanded || !truncated ? quote : preview}
        {truncated && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="ml-1.5 cursor-pointer font-heading text-sm not-italic text-link underline underline-offset-2 transition-colors duration-base ease-soft hover:text-link-hover"
          >
            {expanded ? 'Leer menos' : 'Leer más'}
          </button>
        )}
      </p>
      <p className="text-sm font-heading tracking-wide text-heading">
        — {author}
      </p>
    </Card>
  );
}

export function Reviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // Server renders the animated version (false); the client swaps in the
  // real preference after hydration and tracks it if the OS setting changes.
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    prefersReducedMotion,
    () => false,
  );

  useScrollReveal(sectionRef, { selector: '[data-reveal-text]' });

  // Endless marquee: the card list is duplicated (see `cards` below), and the
  // track travels exactly one set's width before looping — seamless, since
  // the second set is visually identical to the first. Pauses on hover/touch/
  // focus so a reader isn't fighting the motion. Reduced-motion users get a
  // manually swipeable row instead (see the container className below).
  useGSAP(
    () => {
      if (reducedMotion || !trackRef.current || !containerRef.current) return;

      const distance = trackRef.current.scrollWidth / 2;
      const tween = gsap.to(trackRef.current, {
        x: -distance,
        duration: distance / MARQUEE_SPEED,
        ease: 'none',
        repeat: -1,
      });

      const container = containerRef.current;
      const pause = () => tween.pause();
      const resume = () => tween.play();

      container.addEventListener('mouseenter', pause);
      container.addEventListener('mouseleave', resume);
      container.addEventListener('touchstart', pause, { passive: true });
      container.addEventListener('touchend', resume);
      container.addEventListener('focusin', pause);
      container.addEventListener('focusout', resume);

      return () => {
        container.removeEventListener('mouseenter', pause);
        container.removeEventListener('mouseleave', resume);
        container.removeEventListener('touchstart', pause);
        container.removeEventListener('touchend', resume);
        container.removeEventListener('focusin', pause);
        container.removeEventListener('focusout', resume);
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  const cards = reducedMotion ? REVIEWS : [...REVIEWS, ...REVIEWS];

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="bg-surface-page overflow-hidden py-15"
    >
      <div
        ref={containerRef}
        role="region"
        aria-label="Testimonios de la comunidad"
        className={cn(
          'w-full',
          reducedMotion
            ? 'snap-x snap-mandatory overflow-x-auto scroll-smooth'
            : 'overflow-hidden',
        )}
      >
        <div
          ref={trackRef}
          className={cn(
            'flex w-full gap-6 px-(--gutter)',
            !reducedMotion && 'will-change-transform',
          )}
        >
          {cards.map((review, i) => (
            <div
              key={i}
              className={cn(
                'shrink-0 basis-[85%] sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-4.5rem)/4)]',
                reducedMotion && 'snap-start',
              )}
              aria-hidden={i >= REVIEWS.length || undefined}
            >
              <ReviewCard {...review} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
