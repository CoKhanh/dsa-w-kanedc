"use client";

import { useState, useRef, useEffect } from "react";
import { forwardRef, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface NeonTabsProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange"
> {
  tabs: { id: string; label: string; icon?: React.ReactNode; count?: number }[];
  defaultTab?: string;
  onChange?: (tabId: string) => void;
}

export const NeonTabs = forwardRef<HTMLDivElement, NeonTabsProps>(
  ({ className = "", tabs, defaultTab, onChange, children, ...props }, ref) => {
    const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id || "");
    const tabsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (defaultTab && !activeTab) {
        setActiveTab(defaultTab);
      }
    }, [defaultTab, activeTab]);

    const handleTabClick = (tabId: string) => {
      setActiveTab(tabId);
      onChange?.(tabId);
    };

    const activeTabData = tabs.find((t) => t.id === activeTab);

    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <div
          ref={tabsRef}
          className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin"
          role="tablist"
          aria-label="Tabs"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`${tab.id}-panel`}
              id={`${tab.id}-trigger`}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-[8px] font-sans font-medium text-sm uppercase tracking-[0.03em] transition-all duration-150 whitespace-nowrap",
                activeTab === tab.id
                  ? "tab-active"
                  : "text-text-muted hover:text-text-primary hover:bg-elevated"
              )}
              onClick={() => handleTabClick(tab.id)}
            >
              {tab.icon && <span className="flex-shrink-0">{tab.icon}</span>}
              {tab.label}
              {tab.count !== undefined && (
                <span
                  className={cn(
                    "flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-[4px] text-[10px] font-bold",
                    activeTab === tab.id
                      ? "bg-canvas-border text-neon-green"
                      : "bg-recessed text-text-muted"
                  )}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
        <div
          className="mt-4"
          role="tabpanel"
          id={`${activeTab}-panel`}
          aria-labelledby={`${activeTab}-trigger`}
        >
          {children || activeTabData?.id}
        </div>
      </div>
    );
  }
);
NeonTabs.displayName = "NeonTabs";
