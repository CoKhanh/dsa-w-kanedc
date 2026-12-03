"use client";

import { forwardRef, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export interface NeonTabsProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange"
> {
  tabs: { id: string; label: string; icon?: React.ReactNode; count?: number }[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (tabId: string) => void;
}

export const NeonTabs = forwardRef<HTMLDivElement, NeonTabsProps>(
  (
    {
      className = "",
      tabs,
      value,
      defaultValue,
      onValueChange,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <Tabs
        ref={ref}
        value={value}
        defaultValue={defaultValue ?? tabs[0]?.id ?? ""}
        onValueChange={onValueChange}
        className={cn("w-full flex-col", className)}
        {...props}
      >
        <TabsList
          className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin"
          aria-label="Tabs"
        >
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              id={`${tab.id}-trigger`}
              aria-controls={`${tab.id}-panel`}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-[8px] font-sans font-medium text-sm uppercase tracking-[0.03em] transition-all duration-150 whitespace-nowrap",
                value === tab.id
                  ? "tab-active"
                  : "text-text-muted hover:text-text-primary hover:bg-elevated"
              )}
            >
              {tab.icon && <span className="flex-shrink-0">{tab.icon}</span>}
              {tab.label}
              {tab.count !== undefined && (
                <span
                  className={cn(
                    "flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-[4px] text-[10px] font-bold",
                    value === tab.id
                      ? "bg-canvas-border text-neon-green"
                      : "bg-recessed text-text-muted"
                  )}
                >
                  {tab.count}
                </span>
              )}
            </TabsTrigger>
          ))}
        </TabsList>
        {children}
      </Tabs>
    );
  }
);
NeonTabs.displayName = "NeonTabs";
