"use client";

import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Button as BaseButton } from "@/components/ui/button";

export interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline-accent" | "ghost";
  size?: "default" | "sm" | "xs" | "icon";
  loading?: boolean;
  fullWidth?: boolean;
}

/**
 * `.btn-*` live in `@layer components`, so shadcn's `border-transparent` and
 * ghost `hover:bg-muted` (an undefined token here) would override them. The
 * border/hover colors are restated as utilities so they win the merge.
 */
const neonVariantClasses = {
  primary: "btn-primary bg-accent-magenta hover:bg-accent-magenta",
  secondary:
    "btn-secondary border-border-hover hover:border-accent-green hover:bg-elevated hover:text-text-primary",
  "outline-accent":
    "btn-outline-accent border-accent-magenta text-accent-magenta hover:bg-accent-magenta-tint hover:text-accent-magenta",
  ghost: "btn-ghost hover:bg-elevated hover:text-text-primary",
};

const neonSizeClasses = {
  default: "gap-2 px-6 py-3",
  sm: "gap-1.5 rounded-[8px] px-4 py-2 text-xs",
  xs: "gap-1 rounded-[6px] px-3 py-1.5 text-xs",
  icon: "size-10",
};

export const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(
  (
    {
      className = "",
      variant = "primary",
      size = "default",
      loading = false,
      fullWidth = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <BaseButton
        ref={ref}
        variant="ghost"
        className={cn(
          "font-extrabold",
          neonVariantClasses[variant],
          neonSizeClasses[size],
          fullWidth && "btn-primary--full",
          className
        )}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </BaseButton>
    );
  }
);

NeonButton.displayName = "NeonButton";
