"use client";

import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline-accent" | "ghost";
  size?: "default" | "sm" | "xs" | "icon";
  loading?: boolean;
  fullWidth?: boolean;
}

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
    const baseClasses =
      "inline-flex items-center justify-center font-sans font-bold uppercase tracking-[0.5px] transition-all duration-100 disabled:opacity-50 disabled:cursor-not-allowed";

    const variantClasses = {
      primary: "btn-primary",
      secondary: "btn-secondary",
      "outline-accent": "btn-outline-accent",
      ghost: "btn-ghost",
    };

    const sizeClasses = {
      default: "gap-2 px-6 py-3",
      sm: "gap-1.5 rounded-[8px] px-4 py-2 text-xs",
      xs: "gap-1 rounded-[6px] px-3 py-1.5 text-xs",
      icon: "size-10",
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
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
      </button>
    );
  }
);

NeonButton.displayName = "NeonButton";