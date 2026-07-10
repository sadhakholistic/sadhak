import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "soft" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-pill font-heading font-medium transition-all duration-base ease-soft cursor-pointer active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent shadow-accent hover:bg-accent-hover",
  secondary:
    "border border-border-strong text-heading bg-transparent hover:bg-terracota-08",
  soft: "bg-surface-sunken text-heading hover:bg-terracota-15",
  ghost: "bg-transparent text-heading hover:bg-terracota-08",
};

// Heights stay >= 44px (the touch-target floor from CLAUDE.md §11) even at
// "sm" — visual compactness comes from padding/type size, not a shorter box.
const sizes: Record<ButtonSize, string> = {
  sm: "h-11 px-5 text-sm",
  md: "h-12 px-6 text-base",
  lg: "h-14 px-8 text-md",
};

/** Shared with anywhere a button-styled `<a>` is needed (e.g. nav/footer CTAs that scroll to an anchor). */
export function buttonClassName(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string
) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={buttonClassName(variant, size, className)} {...props}>
      {children}
    </button>
  );
}
