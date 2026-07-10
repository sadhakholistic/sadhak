import type { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
}

export function Input({
  label,
  helperText,
  id,
  required,
  className,
  ...props
}: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={inputId}
        className="text-sm font-heading font-medium text-body"
      >
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        id={inputId}
        required={required}
        className={cn(
          'h-12 rounded-md border border-border bg-surface-card px-4 text-base text-body placeholder:text-faint transition-all duration-base ease-soft',
          className,
        )}
        {...props}
      />
      {helperText && <p className="text-xs text-faint">{helperText}</p>}
    </div>
  );
}
