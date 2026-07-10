import { cn } from '@/lib/cn';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  /** `center` (default) mx-auto-centers the block; `left` keeps it flush left, e.g. beside a card grid. */
  align?: 'center' | 'left';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'prose-narrow',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className,
      )}
      data-reveal
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2
        className={cn(
          'text-2xl leading-tight font-heading text-heading md:text-3xl',
          eyebrow && 'mt-3',
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-md leading-normal text-muted">{intro}</p>
      )}
    </div>
  );
}
