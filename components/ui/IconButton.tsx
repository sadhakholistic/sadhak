import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type IconButtonVariant = "soft" | "solid";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant;
  children: ReactNode;
  /** Icon buttons are icon-only — an accessible label is required, not optional. */
  "aria-label": string;
}

const variants: Record<IconButtonVariant, string> = {
  soft: "bg-surface-sunken text-heading hover:bg-terracota-15",
  solid: "bg-accent text-on-accent hover:bg-accent-hover",
};

export function IconButton({
  variant = "soft",
  className,
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      className={cn(
        // size-11 = 44px, the touch-target floor from CLAUDE.md §11.
        "inline-flex size-11 items-center justify-center rounded-round transition-all duration-base ease-soft active:scale-[0.92]",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
