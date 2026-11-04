import Image from 'next/image';
import { IconInstagram, IconMail, IconWhatsApp } from '@/components/ui/icons';

const SOCIAL_LINKS = [
  {
    icon: IconInstagram,
    label: 'Instagram',
    href: 'https://instagram.com/sadhak.holistic',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
  {
    icon: IconWhatsApp,
    label: 'WhatsApp',
    href: 'https://wa.me/61466065218',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
  {
    icon: IconMail,
    label: 'Email',
    href: 'mailto:sadhak.holistic@gmail.com',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
];

export function Footer() {
  return (
    <footer className="bg-surface-inverse text-on-dark">
      <div className="container-page flex flex-col items-center gap-6 py-10 text-center">
        {/* unoptimized: see the comment on the nav logo in Nav.tsx — Next's re-encode of
            this thin-line mark renders as a solid block in Chromium otherwise. */}
        {/* eager: same file as the nav logo, so it's already downloaded — and Next's
            LCP check looks images up by src, so a lazy copy here re-triggers the warning. */}
        <Image
          src="/images/logo-mark.png"
          alt="Sâdhak.Holistic"
          width={48}
          height={48}
          loading="eager"
          unoptimized
          className="size-15"
        />
        <p className="lema lema--inverse text-lg">Al servicio del Bien Mayor</p>
        <p className="text-sm text-on-dark/80">
          Yoga · Meditación · Bienestar integral · En vivo & Online
        </p>

        <div className="mt-2 flex items-center gap-3">
          {SOCIAL_LINKS.map(({ icon: Icon, label, href, target, rel }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={target}
              rel={rel}
              className="flex size-11 items-center justify-center rounded-round bg-blanco-calido/15 text-on-dark transition-colors duration-base ease-soft hover:bg-blanco-calido/25"
            >
              <span className="size-5">
                <Icon />
              </span>
            </a>
          ))}
        </div>

        <p className="mt-6 w-full border-t border-on-dark/15 pt-6 text-xs text-on-dark/70">
          © 2026 Sâdhak.Holistic ·{' '}
          <a
            href="/privacy"
            className="hover:text-on-dark transition-colors duration-base"
          >
            Política de Privacidad
          </a>{' '}
          · Hecho con amor desde la vida real · Diseño y desarrollo por{' '}
          <a
            href="https://www.andreamg.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-on-dark transition-colors duration-base"
          >
            Andrea
          </a>
        </p>
      </div>
    </footer>
  );
}
