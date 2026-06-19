import { cn } from '@/lib/cn';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  intro?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn('prose-narrow mx-auto text-center', className)}
      data-reveal
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-2xl leading-tight font-heading text-heading md:text-3xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-md leading-normal text-muted">{intro}</p>
      )}
    </div>
  );
}
