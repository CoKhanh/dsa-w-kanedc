"use client";

import { ComponentPropsWithoutRef, CSSProperties, forwardRef } from "react";
import { cn } from "@/lib/utils";
import { Checkbox as BaseCheckbox } from "@/components/ui/checkbox";

/**
 * Props shared with shadcn `Checkbox` (Base UI): `checked`, `defaultChecked`,
 * `onCheckedChange`, `disabled`, `name`, `required`, `indeterminate`, ….
 * `className`/`style` are narrowed to plain values (Base UI also allows state
 * callbacks) and style the wrapping <label>, as before.
 */
export interface NeonCheckboxProps
  extends Omit<
    ComponentPropsWithoutRef<typeof BaseCheckbox>,
    "className" | "style"
  > {
  className?: string;
  style?: CSSProperties;
  label?: string;
  description?: string;
}

/**
 * shadcn's checked/border colors use `primary`/`input` tokens this theme
 * doesn't define, so the Neon tokens are applied explicitly.
 */
const neonCheckboxClasses =
  "mt-0.5 rounded-checkbox border-checkbox-unchecked-border bg-transparent text-canvas-bg focus-visible:border-accent-green focus-visible:ring-accent-green-tint data-checked:border-checkbox-checked data-checked:bg-checkbox-checked";

export const NeonCheckbox = forwardRef<HTMLElement, NeonCheckboxProps>(
  ({ className = "", style, label, description, ...props }, ref) => {
    return (
      <label
        className={cn("flex cursor-pointer items-start gap-3", className)}
        style={style}
      >
        <BaseCheckbox ref={ref} className={neonCheckboxClasses} {...props} />
        {(label || description) && (
          <span className="flex flex-col">
            {label && <span className="body-text">{label}</span>}
            {description && (
              <span className="helper-text text-xs">{description}</span>
            )}
          </span>
        )}
      </label>
    );
  }
);
NeonCheckbox.displayName = "NeonCheckbox";
