"use client";

import { forwardRef, InputHTMLAttributes } from "react";
import { useId } from "react";

export interface NeonSliderProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange"
> {
  label?: string;
  value: number | number[];
  onValueChange: (value: number | number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
  disabled?: boolean;
}

export const NeonSlider = forwardRef<HTMLInputElement, NeonSliderProps>(
  (
    {
      className = "",
      label,
      value,
      onValueChange,
      min = 0,
      max = 100,
      step = 1,
      showValue = true,
      disabled = false,
    },
    ref
  ) => {
    const id = useId();
    const isRange = Array.isArray(value);
    const values = isRange ? value : [value];
    const trackId = `${id}-track`;
    const thumbIds = values.map((_, i) => `${id}-thumb-${i}`);

    const handleChange = (index: number, newValue: number) => {
      const newValues = [...values];
      newValues[index] = newValue;
      onValueChange(isRange ? newValues : newValues[0]);
    };

    const handleMouseDown = (index: number, e: React.MouseEvent) => {
      if (disabled) return;
      e.preventDefault();

      const moveHandler = (moveEvent: MouseEvent) => {
        const rect = (e.currentTarget as HTMLInputElement).parentElement
          ?.querySelector('[role="slider"]')
          ?.getBoundingClientRect();
        if (!rect) return;

        const percentage = Math.max(
          0,
          Math.min(1, (moveEvent.clientX - rect.left) / rect.width)
        );
        const newValue = Math.round(min + percentage * (max - min));
        handleChange(index, newValue);
      };

      const upHandler = () => {
        document.removeEventListener("mousemove", moveHandler);
        document.removeEventListener("mouseup", upHandler);
      };

      document.addEventListener("mousemove", moveHandler);
      document.addEventListener("mouseup", upHandler);
    };

    const percentage = values.map((v) => ((v - min) / (max - min)) * 100);
    const trackStyle = isRange
      ? {
          left: `${Math.min(...percentage)}%`,
          right: `${100 - Math.max(...percentage)}%`,
        }
      : { left: "0%", right: `${100 - percentage[0]}%` };

    return (
      <div className={`w-full ${className}`}>
        {label && (
          <div className="flex items-center justify-between mb-3">
            <label htmlFor={id} className="field-label mb-0">
              {label}
            </label>
            {showValue && (
              <span className="body-text text-text-secondary font-mono">
                {isRange ? `${values[0]} - ${values[1]}` : values[0]}
              </span>
            )}
          </div>
        )}
        <div
          className="relative h-6"
          role="slider"
          aria-label={label}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={isRange ? undefined : values[0]}
          aria-disabled={disabled}
        >
          <div className="absolute top-1/2 left-2 right-2 -translate-y-1/2 h-1 bg-border-default rounded-full overflow-hidden">
            <div
              className="absolute top-0 bottom-0 bg-neon-green"
              style={trackStyle}
              id={trackId}
            />
          </div>
          {values.map((val, index) => (
            <button
              key={index}
              type="button"
              id={thumbIds[index]}
              role="slider"
              aria-label={`${label} ${isRange ? (index === 0 ? "minimum" : "maximum") : ""}`}
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={val}
              aria-orientation="horizontal"
              tabIndex={disabled ? -1 : 0}
              disabled={disabled}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-neon-green border-2 border-canvas-border shadow-[0_0_0_2px_var(--neon-green)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-green/30 transition-transform active:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ left: `${percentage[index]}%` }}
              onMouseDown={(e) => handleMouseDown(index, e)}
              onKeyDown={(e) => {
                let newVal = val;
                if (e.key === "ArrowRight" || e.key === "ArrowUp")
                  newVal = Math.min(max, val + step);
                if (e.key === "ArrowLeft" || e.key === "ArrowDown")
                  newVal = Math.max(min, val - step);
                if (newVal !== val) handleChange(index, newVal);
              }}
            />
          ))}
        </div>
      </div>
    );
  }
);
NeonSlider.displayName = "NeonSlider";
