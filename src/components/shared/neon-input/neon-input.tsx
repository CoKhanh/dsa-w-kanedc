"use client";

import {
  ComponentProps,
  ComponentPropsWithoutRef,
  CSSProperties,
  forwardRef,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { Input as BaseInput } from "@/components/ui/input";
import { Label as BaseLabel } from "@/components/ui/label";
import {
  Select as BaseSelect,
  SelectContent as BaseSelectContent,
  SelectGroup as BaseSelectGroup,
  SelectItem as BaseSelectItem,
  SelectTrigger as BaseSelectTrigger,
  SelectValue as BaseSelectValue,
} from "@/components/ui/select";
import { Textarea as BaseTextarea } from "@/components/ui/textarea";

/* -------------------------------------------------------------------------- */
/*                                Shared pieces                               */
/* -------------------------------------------------------------------------- */

interface NeonFieldBaseProps {
  label?: string;
  error?: string;
  helperText?: string;
}

/**
 * Recessed-input look expressed as utilities. `.recessed-input` lives in
 * `@layer components`, so shadcn's own utilities (h-8, px-2.5, rounded-lg,
 * border-input, …) would override it — these utilities come later in `cn()`
 * and win the merge instead.
 */
const neonControlClasses =
  "h-auto w-full rounded-input border-border-input bg-recessed px-3.5 py-2.5 font-sans text-[13px] text-text-primary md:text-[13px] placeholder:text-text-muted transition-[border-color,box-shadow] duration-150 focus-visible:border-accent-green focus-visible:ring-3 focus-visible:ring-accent-green-tint";

const neonErrorClasses =
  "border-semantic-hard aria-invalid:border-semantic-hard aria-invalid:ring-semantic-hard-tint";

const toFieldId = (id?: string, label?: string) =>
  id || label?.toLowerCase().replace(/\s+/g, "-");

const getDescribedBy = (
  fieldId: string | undefined,
  error?: string,
  helperText?: string
) => {
  if (error) return `${fieldId}-error`;
  if (helperText) return `${fieldId}-helper`;
  return undefined;
};

interface NeonFieldProps extends NeonFieldBaseProps {
  fieldId?: string;
  children: ReactNode;
}

/** Label + control + error/helper message layout shared by every Neon field. */
function NeonField({
  fieldId,
  label,
  error,
  helperText,
  children,
}: NeonFieldProps) {
  return (
    <div className="w-full">
      {label && (
        <BaseLabel
          htmlFor={fieldId}
          className="field-label mb-1.5 text-[10px] font-semibold"
        >
          {label}
        </BaseLabel>
      )}
      {children}
      {error && (
        <p
          id={`${fieldId}-error`}
          className="mt-2 text-sm text-semantic-hard"
          role="alert"
        >
          {error}
        </p>
      )}
      {helperText && !error && (
        <p id={`${fieldId}-helper`} className="helper-text mt-2">
          {helperText}
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 NeonInput                                  */
/* -------------------------------------------------------------------------- */

export interface NeonInputProps
  extends ComponentPropsWithoutRef<typeof BaseInput>,
    NeonFieldBaseProps {
  leftIcon?: ReactNode;
}

export const NeonInput = forwardRef<HTMLInputElement, NeonInputProps>(
  (
    { className = "", label, error, helperText, leftIcon, id, ...props },
    ref
  ) => {
    const inputId = toFieldId(id, label);

    return (
      <NeonField
        fieldId={inputId}
        label={label}
        error={error}
        helperText={helperText}
      >
        <div className="relative">
          {leftIcon && (
            <div className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-text-muted">
              {leftIcon}
            </div>
          )}
          <BaseInput
            ref={ref}
            id={inputId}
            className={cn(
              neonControlClasses,
              leftIcon && "pl-10",
              error && neonErrorClasses,
              className
            )}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={getDescribedBy(inputId, error, helperText)}
            {...props}
          />
        </div>
      </NeonField>
    );
  }
);
NeonInput.displayName = "NeonInput";

/* -------------------------------------------------------------------------- */
/*                                NeonTextarea                                */
/* -------------------------------------------------------------------------- */

export interface NeonTextareaProps
  extends ComponentPropsWithoutRef<typeof BaseTextarea>,
    NeonFieldBaseProps {}

export const NeonTextarea = forwardRef<HTMLTextAreaElement, NeonTextareaProps>(
  ({ className = "", label, error, helperText, id, ...props }, ref) => {
    const textareaId = toFieldId(id, label);

    return (
      <NeonField
        fieldId={textareaId}
        label={label}
        error={error}
        helperText={helperText}
      >
        <BaseTextarea
          ref={ref}
          id={textareaId}
          className={cn(
            neonControlClasses,
            "field-sizing-fixed min-h-[100px] resize-y",
            error && neonErrorClasses,
            className
          )}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={getDescribedBy(textareaId, error, helperText)}
          {...props}
        />
      </NeonField>
    );
  }
);
NeonTextarea.displayName = "NeonTextarea";

/* -------------------------------------------------------------------------- */
/*                                 NeonSelect                                 */
/* -------------------------------------------------------------------------- */

export interface NeonSelectOption {
  value: string;
  label: string;
}

/** Root (`Select`) props NeonSelect forwards; value props are re-typed below. */
type NeonSelectRootProps = Pick<
  ComponentProps<typeof BaseSelect>,
  | "name"
  | "form"
  | "autoComplete"
  | "required"
  | "readOnly"
  | "disabled"
  | "open"
  | "defaultOpen"
  | "onOpenChange"
  | "modal"
  | "inputRef"
>;

/**
 * Trigger (`SelectTrigger`) props, spread onto the trigger <button>.
 * - `className`/`style` are narrowed to plain values (Base UI also allows
 *   state callbacks, which `cn()` cannot merge).
 * - `disabled` comes from the root, which disables the whole select.
 * - `children` is rendered internally from `options`.
 * - `value` (the native button attribute) is replaced by the select value.
 */
type NeonSelectTriggerProps = Omit<
  ComponentPropsWithoutRef<typeof BaseSelectTrigger>,
  "className" | "style" | "disabled" | "children" | "value"
> & {
  className?: string;
  style?: CSSProperties;
};

export interface NeonSelectProps
  extends NeonSelectTriggerProps,
    NeonSelectRootProps,
    NeonFieldBaseProps {
  options: NeonSelectOption[];
  placeholder?: string;
  /**
   * Adds a first item, labelled with `placeholder`, that resets the value to
   * `null` (e.g. "All Topics" in a filter).
   */
  clearable?: boolean;
  /** Controlled value. `""` and `null` both mean "nothing selected". */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
}

/** Normalise `""` → `null` so Base UI shows the placeholder. */
const toSelectValue = (value: string | null | undefined) =>
  value === "" ? null : value;

/**
 * Delegates to shadcn `Select` (Base UI). The ref and the rest props go to
 * the trigger <button>; `className` styles the trigger, so caller widths such
 * as `w-[160px]` still apply to the visible control.
 */
export const NeonSelect = forwardRef<HTMLButtonElement, NeonSelectProps>(
  (
    {
      className = "",
      label,
      error,
      helperText,
      options,
      placeholder,
      clearable = false,
      value,
      defaultValue,
      onValueChange,
      name,
      form,
      autoComplete,
      required,
      readOnly,
      disabled,
      open,
      defaultOpen,
      onOpenChange,
      modal,
      inputRef,
      id,
      ...props
    },
    ref
  ) => {
    const selectId = toFieldId(id, label);
    const showClearItem = clearable && Boolean(placeholder);
    const items = showClearItem
      ? [{ value: null, label: placeholder }, ...options]
      : options;
    const itemClasses =
      "font-sans text-[13px] focus:bg-selected-row focus:text-text-primary";

    return (
      <NeonField
        fieldId={selectId}
        label={label}
        error={error}
        helperText={helperText}
      >
        <BaseSelect
          items={items}
          value={toSelectValue(value)}
          defaultValue={toSelectValue(defaultValue)}
          onValueChange={(next) => onValueChange?.(next as string | null)}
          name={name}
          form={form}
          autoComplete={autoComplete}
          required={required}
          readOnly={readOnly}
          disabled={disabled}
          open={open}
          defaultOpen={defaultOpen}
          onOpenChange={onOpenChange}
          modal={modal}
          inputRef={inputRef}
        >
          <BaseSelectTrigger
            ref={ref}
            id={selectId}
            className={cn(
              neonControlClasses,
              "data-[size=default]:h-auto data-placeholder:text-text-muted [&_svg]:text-text-muted",
              error && neonErrorClasses,
              className
            )}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={getDescribedBy(selectId, error, helperText)}
            {...props}
          >
            <BaseSelectValue placeholder={placeholder} />
          </BaseSelectTrigger>
          <BaseSelectContent className="rounded-input bg-elevated text-text-primary ring-border-default">
            <BaseSelectGroup>
              {showClearItem && (
                <BaseSelectItem value={null} className={itemClasses}>
                  {placeholder}
                </BaseSelectItem>
              )}
              {options.map((opt) => (
                <BaseSelectItem
                  key={opt.value}
                  value={opt.value}
                  className={itemClasses}
                >
                  {opt.label}
                </BaseSelectItem>
              ))}
            </BaseSelectGroup>
          </BaseSelectContent>
        </BaseSelect>
      </NeonField>
    );
  }
);
NeonSelect.displayName = "NeonSelect";
