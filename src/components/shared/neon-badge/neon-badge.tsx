"use client";

import { ComponentPropsWithoutRef, forwardRef, MouseEvent, KeyboardEvent } from "react";
import { XIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge as BaseBadge } from "@/components/ui/badge";

/* -------------------------------------------------------------------------- */
/*                                Shared pieces                               */
/* -------------------------------------------------------------------------- */

/**
 * Props shared with shadcn `Badge`. `variant` is replaced by the Neon variants
 * and `render` is owned by the Neon components.
 */
type BaseBadgeProps = Omit<
  ComponentPropsWithoutRef<typeof BaseBadge>,
  "variant" | "render"
>;

interface NeonRemovableProps {
  removable?: boolean;
  onRemove?: () => void;
}

/**
 * `.badge*` / `.filter-pill` live in `@layer components`, so shadcn Badge's
 * utilities (h-5, rounded-4xl, text-xs, bg-primary, …) would override them.
 * The Neon look is expressed as utilities so it wins the `cn()` merge.
 */
const neonBadgeBaseClasses =
  "h-auto rounded-badge px-2 py-[3px] font-sans text-[10px] font-bold uppercase tracking-[0.06em]";

const neonPillBaseClasses =
  "h-auto cursor-pointer rounded-pill border-border-input bg-transparent px-3.5 py-1.5 font-sans text-[11px] text-text-secondary transition-all duration-150 hover:border-border-hover hover:text-text-primary";

const neonActiveClasses =
  "border-accent-green bg-accent-green-tint text-accent-green hover:border-accent-green hover:text-accent-green";

const removeIconClasses =
  "flex size-4 shrink-0 items-center justify-center rounded-full transition-colors duration-150 hover:bg-white/10";

/* -------------------------------------------------------------------------- */
/*                                 NeonBadge                                  */
/* -------------------------------------------------------------------------- */

export interface NeonBadgeProps extends BaseBadgeProps, NeonRemovableProps {
  /**
   * - `easy` / `medium` / `hard`: semantic difficulty badges.
   * - `accent`: green status/role badge (e.g. `INSTRUCTOR`).
   * - `tag`: small neutral topic tag, keeps its casing (e.g. `Strings`).
   * - `filter`: pill-shaped filter chip.
   */
  variant?:
    | "easy"
    | "medium"
    | "hard"
    | "accent"
    | "tag"
    | "filter"
    | "default";
  /** Only used by the `filter` variant. */
  active?: boolean;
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
      easy: cn(neonBadgeBaseClasses, "bg-semantic-easy-tint text-semantic-easy"),
      medium: cn(
        neonBadgeBaseClasses,
        "bg-semantic-medium-tint text-semantic-medium"
      ),
      hard: cn(neonBadgeBaseClasses, "bg-semantic-hard-tint text-semantic-hard"),
      accent: cn(
        neonBadgeBaseClasses,
        "bg-accent-green-tint font-medium text-accent-green"
      ),
      tag: cn(
        neonBadgeBaseClasses,
        "bg-border-default px-1.5 py-0.5 font-medium tracking-normal text-text-secondary normal-case"
      ),
      filter: cn(neonPillBaseClasses, "font-medium"),
      default: cn(neonBadgeBaseClasses, "bg-transparent text-text-primary"),
    };

    return (
      <BaseBadge
        ref={ref}
        className={cn(
          variantClasses[variant],
          variant === "filter" && active && neonActiveClasses,
          className
        )}
        {...props}
      >
        {children}
        {removable && onRemove && (
          <button
            type="button"
            className={cn(removeIconClasses, "ml-0.5")}
            onClick={onRemove}
            aria-label="Remove filter"
          >
            <XIcon className="size-2.5" strokeWidth={2} />
          </button>
        )}
      </BaseBadge>
    );
  }
);
NeonBadge.displayName = "NeonBadge";

/* -------------------------------------------------------------------------- */
/*                                 FilterPill                                 */
/* -------------------------------------------------------------------------- */

export interface FilterPillProps extends BaseBadgeProps, NeonRemovableProps {
  active?: boolean;
}

/**
 * A toggleable pill: shadcn `Badge` rendered as a <button> via `render`.
 * The remove control can't be a nested <button> (invalid HTML), so it is a
 * keyboard-operable `role="button"` span.
 */
export const FilterPill = forwardRef<HTMLButtonElement, FilterPillProps>(
  (
    {
      className = "",
      active = false,
      removable = false,
      onRemove,
      children,
      ...props
    },
    ref
  ) => {
    const handleRemove = (
      e: MouseEvent<HTMLSpanElement> | KeyboardEvent<HTMLSpanElement>
    ) => {
      e.stopPropagation();
      onRemove?.();
    };

    return (
      <BaseBadge
        render={<button ref={ref} type="button" aria-pressed={active} />}
        className={cn(
          neonPillBaseClasses,
          "gap-1.5 font-bold uppercase tracking-[0.05em]",
          active && neonActiveClasses,
          className
        )}
        {...props}
      >
        {children}
        {removable && onRemove && (
          <span
            role="button"
            tabIndex={0}
            className={removeIconClasses}
            onClick={handleRemove}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleRemove(e);
              }
            }}
            aria-label="Remove filter"
          >
            <XIcon className="size-2.5" strokeWidth={2} />
          </span>
        )}
      </BaseBadge>
    );
  }
);
FilterPill.displayName = "FilterPill";
