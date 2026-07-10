import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  children: ReactNode;
}

export function Card({ hoverable, className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-border-soft bg-surface-card shadow-sm transition-all duration-base ease-soft',
        hoverable && 'hover:-translate-y-1 hover:shadow-md',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
