"use client";

import {
  ComponentPropsWithoutRef,
  CSSProperties,
  forwardRef,
  useId,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import { Slider as BaseSlider } from "@/components/ui/slider";

type BaseSliderProps = ComponentPropsWithoutRef<typeof BaseSlider>;

/**
 * Props shared with shadcn `Slider` (Base UI): `value`, `defaultValue`,
 * `onValueChange`, `onValueCommitted`, `min`, `max`, `step`, `disabled`, ….
 * `className`/`style` are narrowed to plain values (Base UI also allows state
 * callbacks) and style the outer wrapper, as before.
 */
export interface NeonSliderProps
  extends Omit<BaseSliderProps, "className" | "style"> {
  className?: string;
  style?: CSSProperties;
  label?: string;
  /** Shows the current value (or `min - max` for a range) beside the label. */
  showValue?: boolean;
}

/**
 * shadcn's track/range/thumb use `muted`/`primary` tokens this theme doesn't
 * define, so the Neon tokens are applied to its `data-slot` parts.
 */
const neonSliderClasses = cn(
  "[&_[data-slot=slider-track]]:bg-slider-track [&_[data-slot=slider-track][data-horizontal]]:h-[5px]",
  "[&_[data-slot=slider-range]]:bg-slider-fill",
  "[&_[data-slot=slider-thumb]]:size-3.5 [&_[data-slot=slider-thumb]]:border-slider-fill [&_[data-slot=slider-thumb]]:bg-slider-fill [&_[data-slot=slider-thumb]]:ring-accent-green-tint"
);

const formatValue = (value: BaseSliderProps["value"]) =>
  Array.isArray(value) ? value.join(" - ") : value;

export const NeonSlider = forwardRef<HTMLDivElement, NeonSliderProps>(
  (
    {
      className = "",
      style,
      label,
      showValue = true,
      value,
      defaultValue,
      onValueChange,
      ...props
    },
    ref
  ) => {
    const labelId = useId();
    // Mirrors the value when uncontrolled so `showValue` stays in sync.
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const currentValue = value ?? uncontrolledValue;

    return (
      <div className={cn("w-full", className)} style={style}>
        {label && (
          <div className="mb-3 flex items-center justify-between">
            <span id={labelId} className="field-label">
              {label}
            </span>
            {showValue && currentValue !== undefined && (
              <span className="body-text font-mono text-text-secondary">
                {formatValue(currentValue)}
              </span>
            )}
          </div>
        )}
        <BaseSlider
          ref={ref}
          value={value}
          defaultValue={defaultValue}
          onValueChange={(next, details) => {
            setUncontrolledValue(next);
            onValueChange?.(next, details);
          }}
          aria-labelledby={label ? labelId : undefined}
          className={neonSliderClasses}
          {...props}
        />
      </div>
    );
  }
);
NeonSlider.displayName = "NeonSlider";
