"use client";

import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface NeonCheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
}

export const NeonCheckbox = forwardRef<HTMLInputElement, NeonCheckboxProps>(
  ({ className = "", label, description, id, ...props }, ref) => {
    const checkboxId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <label className={`flex items-start gap-3 cursor-pointer ${className}`}>
        <div className="relative flex-shrink-0 mt-0.5">
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            className="checkbox-input sr-only"
            {...props}
          />
          <div className="checkbox-box" aria-hidden="true" />
        </div>
        {(label || description) && (
          <div className="flex flex-col">
            {label && (
              <span className="body-text text-text-primary">{label}</span>
            )}
            {description && (
              <span className="helper-text text-xs">{description}</span>
            )}
          </div>
        )}
      </label>
    );
  }
);
NeonCheckbox.displayName = "NeonCheckbox";
