"use client";

import { ReactNode, useMemo, useState } from "react";
import { AppSidebar } from "@/components/shared/app-sidebar/app-sidebar";
import {
  AppHeader,
  AppHeaderProps,
} from "@/components/shared/app-header/app-header";
import { AppHeaderSlotsContext } from "@/components/shared/app-page-header/app-page-header";

export interface AppShellProps {
  children: ReactNode;
  headerProps: AppHeaderProps;
}

export function AppShell({ children, headerProps }: AppShellProps) {
  // Callback refs store the header's slot nodes so pages can portal into them.
  const [titleSlot, setTitleSlot] = useState<HTMLDivElement | null>(null);
  const [actionsSlot, setActionsSlot] = useState<HTMLDivElement | null>(null);
  const headerSlots = useMemo(
    () => ({ title: titleSlot, actions: actionsSlot }),
    [titleSlot, actionsSlot]
  );

  return (
    <AppHeaderSlotsContext value={headerSlots}>
      <div className="relative min-h-screen">
        <div
          className="fixed inset-0 canvas-grid pointer-events-none z-0"
          aria-hidden="true"
        />
        <AppSidebar />
        <AppHeader
          {...headerProps}
          titleSlotRef={setTitleSlot}
          actionsSlotRef={setActionsSlot}
        />
        <main
          className="pt-24 pl-[88px] pr-4 pb-4 relative z-10"
          style={{ marginLeft: "0" }}
        >
          <div className="w-full lg:max-w-[1600px] lg:mx-auto">{children}</div>
        </main>
      </div>
    </AppHeaderSlotsContext>
  );
}
