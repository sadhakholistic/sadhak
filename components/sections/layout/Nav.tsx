'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { buttonClassName } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { IconClose, IconMenu } from '@/components/ui/icons';
import { cn } from '@/lib/cn';

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre', label: 'Sobre mí' },
  { href: '#clases', label: 'Clases' },
  { href: '#contacto', label: 'Contacto' },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  // The section anchors only exist on the homepage — from any other route
  // (e.g. /privacy) prefix them with "/" so the browser navigates home
  // first, then jumps to the section, instead of rewriting the current URL's hash.
  const pathname = usePathname();
  const toHref = (hash: string) => (pathname === '/' ? hash : `/${hash}`);

  // Lock background scroll while the mobile drawer is open, and let Escape close it.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border-soft bg-surface-page/90 backdrop-blur-sm">
        <nav className="container-page flex h-20 items-center justify-between">
          <a
            href={toHref('#inicio')}
            className="flex items-center gap-2.5"
            onClick={() => setOpen(false)}
          >
            {/* unoptimized: Next's optimizer re-encodes this thin-line/anti-aliased mark as a
                palette PNG, which Chromium then renders as a solid block instead of honoring
                the partial alpha. Serving the original bytes avoids that re-encode entirely.
                logo-mark.png is a 180px export of new-logo-transparent.png, pre-sized
                because unoptimized images are served at full size. */}
            <Image
              src="/images/logo-mark.png"
              alt="Sâdhak.Holistic"
              width={32}
              height={32}
              loading="eager"
              unoptimized
              className="h-12 w-12"
            />
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={toHref(link.href)}
                className="rounded-pill px-4 py-2 text-sm text-muted transition-all duration-base ease-soft hover:bg-terracota-08 hover:text-heading"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a
              href={toHref('#contacto')}
              className={buttonClassName('primary', 'sm')}
            >
              Escribime
            </a>
          </div>

          {/* Mobile trigger */}
          <IconButton
            aria-label={open ? 'Close' : 'Open'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="md:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="block size-7 md:size-5">
              {open ? <IconClose /> : <IconMenu />}
            </span>
          </IconButton>
        </nav>
      </header>

      {/*
        Backdrop + drawer are siblings of <header>, not children of it — if they were
        nested inside header, their z-40 would beat the plain <nav> element's implicit
        stacking level and cover the close button, even though header itself is z-50.
      */}
      <div
        className={cn(
          'fixed inset-0 z-40 bg-tinta/40 transition-opacity duration-base ease-soft md:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        id="mobile-nav"
        className={cn(
          'fixed inset-y-0 right-0 z-40 flex w-[min(20rem,85vw)] flex-col gap-2 bg-surface-page p-8 pt-24 shadow-lg transition-transform duration-base ease-soft md:hidden',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={toHref(link.href)}
            onClick={() => setOpen(false)}
            className="rounded-md px-4 py-3 text-md text-muted transition-all duration-base ease-soft hover:bg-terracota-08 hover:text-heading"
          >
            {link.label}
          </a>
        ))}
        <a
          href={toHref('#contacto')}
          onClick={() => setOpen(false)}
          className={cn(buttonClassName('primary', 'md'), 'mt-4')}
        >
          Escribime
        </a>
      </div>
    </>
  );
}
