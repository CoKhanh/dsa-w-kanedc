"use client";

import { HTMLAttributes, forwardRef } from "react";

export interface NeonBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "easy" | "medium" | "hard" | "filter" | "default";
  active?: boolean;
  removable?: boolean;
  onRemove?: () => void;
}

export const NeonBadge = forwardRef<HTMLSpanElement, NeonBadgeProps>(
  (
    {
      className = "",
      variant = "default",
      active = false,
      removable = false,
      onRemove,
      children,
      ...props
    },
    ref
  ) => {
    const variantClasses = {
      easy: "badge badge-easy",
      medium: "badge badge-medium",
      hard: "badge badge-hard",
      filter: "badge-filter",
      default: "badge",
    };

    const baseClasses = variantClasses[variant];

    return (
      <span
        ref={ref}
        className={`${baseClasses} ${variant === "filter" && active ? "active" : ""} ${className}`}
        {...props}
      >
        {children}
        {removable && onRemove && (
          <button
            type="button"
            className="remove-icon ml-1.5 flex-shrink-0"
            onClick={onRemove}
            aria-label="Remove filter"
          >
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </span>
    );
  }
);
NeonBadge.displayName = "NeonBadge";

export const FilterPill = forwardRef<
  HTMLButtonElement,
  NeonBadgeProps & { onClick?: () => void }
>(
  (
    {
      className = "",
      active = false,
      removable = false,
      onRemove,
      onClick,
      children,
      ...props
    },
    ref
  ) => (
    <button
      ref={ref}
      type="button"
      className={`filter-pill ${active ? "active" : ""} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
      {removable && onRemove && (
        <button
          type="button"
          className="remove-icon flex-shrink-0"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          aria-label="Remove filter"
        >
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </button>
  )
);
FilterPill.displayName = "FilterPill";
