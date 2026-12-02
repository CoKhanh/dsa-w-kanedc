"use client";

import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface GradientAvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  fallback: string;
  size?: "sm" | "md" | "lg" | "xl";
}

const gradients = [
  "from-[var(--neon-green)] to-[var(--neon-magenta)]",
  "from-[var(--neon-magenta)] to-[var(--accent-cyan)]",
  "from-[var(--accent-cyan)] to-[var(--neon-green)]",
  "from-[#f97316] to-[#ec4899]",
  "from-[#a855f7] to-[#22d3ee]",
];

function getGradient(index: number) {
  return gradients[index % gradients.length];
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export const GradientAvatar = forwardRef<HTMLDivElement, GradientAvatarProps>(
  ({ className = "", src, fallback, size = "md", ...props }, ref) => {
    const sizeClasses = {
      sm: "w-7 h-7 text-[10px]",
      md: "w-9 h-9 text-xs",
      lg: "w-11 h-11 text-sm",
      xl: "w-14 h-14 text-base",
    };

    const gradientIndex = fallback
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const gradient = getGradient(gradientIndex);
    const initials = getInitials(fallback);

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex-shrink-0 rounded-[10px] overflow-hidden",
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {src ? (
          <img
            src={src}
            alt=""
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.nextElementSibling?.classList.remove("hidden");
            }}
          />
        ) : null}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center font-bold uppercase tracking-[0.02em] text-canvas-border",
            !src && "block",
            src && "hidden"
          )}
          style={{
            background: (() => {
              const parts = gradient.split(" to ");
              const from = parts[0]?.replace("from-", "") || "#4ADE80";
              const to = parts[1]?.replace("to-", "") || "#EC7BF5";
              return `linear-gradient(135deg, ${from}, ${to})`;
            })(),
          }}
        >
          {initials}
        </div>
      </div>
    );
  }
);
GradientAvatar.displayName = "GradientAvatar";
