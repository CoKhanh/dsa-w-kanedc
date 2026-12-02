"use client";

import { HTMLAttributes, forwardRef } from "react";

export interface NeonCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "warning";
  padding?: "default" | "compact" | "none";
}

export const NeonCard = forwardRef<HTMLDivElement, NeonCardProps>(
  (
    {
      className = "",
      variant = "default",
      padding = "default",
      children,
      ...props
    },
    ref
  ) => {
    const variantClasses = {
      default: "surface-card",
      elevated: "surface-card-elevated",
      warning: "warning-callout",
    };

    const paddingClasses = {
      default: "p-6",
      compact: "px-4 py-3",
      none: "",
    };

    return (
      <div
        ref={ref}
        className={`${variantClasses[variant]} ${paddingClasses[padding]} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

NeonCard.displayName = "NeonCard";

export const NeonCardHeader = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className = "", children, ...props }, ref) => (
  <div ref={ref} className={`mb-6 ${className}`} {...props}>
    {children}
  </div>
));
NeonCardHeader.displayName = "NeonCardHeader";

export const NeonCardTitle = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(({ className = "", children, ...props }, ref) => (
  <h3 ref={ref} className={`section-heading ${className}`} {...props}>
    {children}
  </h3>
));
NeonCardTitle.displayName = "NeonCardTitle";

export const NeonCardDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className = "", children, ...props }, ref) => (
  <p ref={ref} className={`helper-text mt-2 ${className}`} {...props}>
    {children}
  </p>
));
NeonCardDescription.displayName = "NeonCardDescription";

export const NeonCardContent = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className = "", children, ...props }, ref) => (
  <div ref={ref} className={className} {...props}>
    {children}
  </div>
));
NeonCardContent.displayName = "NeonCardContent";

export const NeonCardFooter = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className = "", children, ...props }, ref) => (
  <div
    ref={ref}
    className={`mt-6 flex items-center justify-end gap-3 ${className}`}
    {...props}
  >
    {children}
  </div>
));
NeonCardFooter.displayName = "NeonCardFooter";
