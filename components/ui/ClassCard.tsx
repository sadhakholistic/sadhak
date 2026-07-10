'use client';

import { useState } from 'react';
import Image from 'next/image';
import { buttonClassName } from './Button';
import { IconPlus } from './icons';
import { cn } from '@/lib/cn';

export interface ClassCardDetail {
  label: string;
  value: string;
}

export interface ClassCardProps {
  image: { src: string; alt: string };
  title: string;
  /** Small eyebrow line under the title — the class category (e.g. "En vivo"). */
  category: string;
  /** Short one-line description shown under the category. */
  description: string;
  details: ClassCardDetail[];
  ctaLabel: string;
  ctaHref?: string;
  /** The featured offering — gets a deeper border/shadow and a filled CTA. */
  highlight?: boolean;
}

export function ClassCard({
  image,
  title,
  category,
  description,
  details,
  ctaLabel,
  ctaHref = '#contacto',
  highlight,
}: ClassCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      data-reveal
      className={cn(
        'class-card relative mx-auto h-96 w-full max-w-xs overflow-hidden rounded-xl bg-surface-card shadow-sm transition-shadow duration-base ease-soft hover:shadow-md',
        highlight && 'border-border-strong shadow-md',
      )}
    >
      {/* Row 1 — image, fills the whole card; the info panel below covers it as it grows. */}
      <div className="absolute inset-0">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>

      {/* Row 2 — collapsed: title/category + toggle. Expanded: grows to cover the image with class details. */}
      <div
        className={cn(
          'absolute inset-x-0 bottom-0 flex flex-col overflow-hidden bg-surface-card transition-[height] duration-slow ease-soft',
          open ? 'h-full' : 'h-24',
        )}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex shrink-0 cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left"
        >
          <span className="min-w-0">
            <span className="block truncate font-heading text-lg text-heading">
              {title}
            </span>
            <span className="eyebrow mt-1 block">{category}</span>
          </span>
          <span
            className={cn(
              'flex size-11 shrink-0 items-center justify-center rounded-round border border-border-strong text-heading transition-all duration-slow ease-soft',
              open && 'rotate-45 border-transparent bg-accent text-on-accent',
            )}
            aria-hidden="true"
          >
            <span className="size-4">
              <IconPlus />
            </span>
          </span>
        </button>

        <div
          className={cn(
            'flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-6 pb-4 transition-opacity ease-soft',
            open
              ? 'opacity-100 duration-slow delay-150'
              : 'pointer-events-none opacity-0 duration-fast',
          )}
        >
          <p className="text-sm leading-relaxed text-muted">{description}</p>

          <dl className="flex flex-col gap-1.5 border-y border-border-soft py-3">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="flex items-baseline justify-between gap-4 text-sm"
              >
                <dt className="text-faint">{detail.label}</dt>
                <dd className="text-right text-body">{detail.value}</dd>
              </div>
            ))}
          </dl>

          <a
            href={ctaHref}
            className={cn(
              buttonClassName(highlight ? 'primary' : 'secondary', 'md'),
              'mt-auto w-full',
            )}
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </div>
  );
}
