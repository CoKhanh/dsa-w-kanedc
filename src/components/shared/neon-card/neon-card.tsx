"use client";

import { forwardRef, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import {
  Card as BaseCard,
  CardHeader as BaseCardHeader,
  CardTitle as BaseCardTitle,
  CardDescription as BaseCardDescription,
  CardContent as BaseCardContent,
  CardFooter as BaseCardFooter,
} from "@/components/ui/card";

export interface NeonCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "warning";
  padding?: "default" | "compact" | "none";
  size?: "default" | "sm";
}

const neonVariantClasses = {
  default: "surface-card",
  elevated: "surface-card-elevated",
  warning: "warning-callout",
};

const neonPaddingClasses = {
  default: "p-6",
  compact: "px-4 py-3",
  none: "",
};

export const NeonCard = forwardRef<HTMLDivElement, NeonCardProps>(
  (
    {
      className = "",
      variant = "default",
      padding = "default",
      size = "default",
      children,
      ...props
    },
    ref
  ) => {
    return (
      <BaseCard
        ref={ref}
        size={size}
        className={cn(
          neonVariantClasses[variant],
          neonPaddingClasses[padding],
          "ring-0",
          className
        )}
        {...props}
      >
        {children}
      </BaseCard>
    );
  }
);
NeonCard.displayName = "NeonCard";

export const NeonCardHeader = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className = "", children, ...props }, ref) => (
  <BaseCardHeader
    ref={ref}
    className={cn("mb-6", className)}
    {...props}
  >
    {children}
  </BaseCardHeader>
));
NeonCardHeader.displayName = "NeonCardHeader";

export const NeonCardTitle = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(({ className = "", children, ...props }, ref) => (
  <BaseCardTitle
    ref={ref}
    className={cn("section-heading", className)}
    {...props}
  >
    {children}
  </BaseCardTitle>
));
NeonCardTitle.displayName = "NeonCardTitle";

export const NeonCardDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className = "", children, ...props }, ref) => (
  <BaseCardDescription
    ref={ref}
    className={cn("helper-text mt-2", className)}
    {...props}
  >
    {children}
  </BaseCardDescription>
));
NeonCardDescription.displayName = "NeonCardDescription";

export const NeonCardContent = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className = "", children, ...props }, ref) => (
  <BaseCardContent
    ref={ref}
    className={cn(className)}
    {...props}
  >
    {children}
  </BaseCardContent>
));
NeonCardContent.displayName = "NeonCardContent";

export const NeonCardFooter = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className = "", children, ...props }, ref) => (
  <BaseCardFooter
    ref={ref}
    className={cn("mt-6 flex items-center justify-end gap-3", className)}
    {...props}
  >
    {children}
  </BaseCardFooter>
));
NeonCardFooter.displayName = "NeonCardFooter";
