import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  helperText?: string;
}

export function Textarea({
  label,
  helperText,
  id,
  required,
  rows = 5,
  className,
  ...props
}: TextareaProps) {
  const textareaId = id ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={textareaId} className="text-sm font-heading font-medium text-body">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <textarea
        id={textareaId}
        required={required}
        rows={rows}
        className={cn(
          "resize-none rounded-md border border-border bg-surface-card px-4 py-3 text-base text-body placeholder:text-faint transition-all duration-base ease-soft",
          className
        )}
        {...props}
      />
      {helperText && <p className="text-xs text-faint">{helperText}</p>}
    </div>
  );
}
