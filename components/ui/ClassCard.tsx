import type { ReactNode } from 'react';
import { Card } from './Card';
import { buttonClassName } from './Button';
import { cn } from '@/lib/cn';

type BadgeVariant = 'neutral' | 'live' | 'terracota' | 'accent';

const badgeVariants: Record<BadgeVariant, string> = {
  neutral: 'bg-surface-alt text-muted',
  live: 'bg-terracota-08 text-naranja-hover',
  terracota: 'bg-terracota text-on-accent',
  accent: 'bg-accent text-on-accent',
};

function Badge({ variant = 'neutral', children }: { variant?: BadgeVariant; children: ReactNode }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-xs font-heading font-medium uppercase tracking-wide',
        badgeVariants[variant],
      )}
    >
      {variant === 'live' && (
        <span className="size-1.5 rounded-round bg-naranja" aria-hidden="true" />
      )}
      {children}
    </span>
  );
}

export interface ClassCardDetail {
  label: string;
  value: string;
}

export interface PriceOption {
  label: string;
  price: string;
  secondaryPrice: string;
}

export interface ClassCardProps {
  icon: ReactNode;
  title: string;
  badgeLabel: string;
  badgeVariant: BadgeVariant;
  details: ClassCardDetail[];
  price: string;
  secondaryPrice: string;
  /** Optional pack pricing shown below the single-class price. */
  pricePack?: PriceOption;
  /** Small print shown beneath the pack price. */
  pricePackNote?: string;
  ctaLabel: string;
  ctaHref?: string;
  /** The featured offering — gets a deeper border/shadow and a filled CTA. */
  highlight?: boolean;
}

export function ClassCard({
  icon,
  title,
  badgeLabel,
  badgeVariant,
  details,
  price,
  secondaryPrice,
  pricePack,
  pricePackNote,
  ctaLabel,
  ctaHref = '#contacto',
  highlight,
}: ClassCardProps) {
  return (
    <Card
      hoverable
      data-reveal
      className={cn(
        // Marker class so the section's stagger reveal can target cards specifically.
        'class-card flex flex-col gap-6 p-8',
        highlight && 'border-border-strong shadow-md',
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            'flex size-12 items-center justify-center rounded-round',
            highlight
              ? 'bg-accent text-on-accent'
              : 'bg-surface-sunken text-heading',
          )}
        >
          <span className="size-6">{icon}</span>
        </span>
        <Badge variant={badgeVariant}>{badgeLabel}</Badge>
      </div>

      <h3 className="text-lg font-heading text-heading">{title}</h3>

      <dl className="flex flex-col gap-2 border-y border-border-soft py-4">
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

      <div>
        {pricePack ? (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="mb-0.5 text-xs uppercase tracking-wide text-faint">
                  {pricePack.label}
                </p>
                <p className="text-xl font-heading text-heading">
                  {pricePack.price}
                </p>
                <p className="text-sm text-faint">{pricePack.secondaryPrice}</p>
              </div>
              <div>
                <p className="mb-0.5 text-xs uppercase tracking-wide text-faint">
                  Clase individual
                </p>
                <p className="text-xl font-heading text-heading">{price}</p>
                <p className="text-sm text-faint">{secondaryPrice}</p>
              </div>
            </div>
            {pricePackNote && (
              <p className="mt-2 text-xs italic text-faint">{pricePackNote}</p>
            )}
          </>
        ) : (
          <>
            <p className="mb-0.5 text-xs uppercase tracking-wide text-faint">
              Clase individual
            </p>
            <p className="text-xl font-heading text-heading">{price}</p>
            <p className="text-sm text-faint">{secondaryPrice}</p>
          </>
        )}
      </div>

      <a
        href={ctaHref}
        className={cn(
          buttonClassName(highlight ? 'primary' : 'secondary', 'md'),
          'mt-auto w-full',
        )}
      >
        {ctaLabel}
      </a>
    </Card>
  );
}
