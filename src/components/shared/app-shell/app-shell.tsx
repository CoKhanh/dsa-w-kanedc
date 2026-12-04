"use client";

import { ReactNode } from "react";
import { AppSidebar } from "@/components/shared/app-sidebar/app-sidebar";
import {
  AppHeader,
  AppHeaderProps,
} from "@/components/shared/app-header/app-header";

export interface AppShellProps {
  children: ReactNode;
  headerProps: AppHeaderProps;
}

export function AppShell({ children, headerProps }: AppShellProps) {
  return (
    <div className="relative min-h-screen">
      <div
        className="fixed inset-0 canvas-grid pointer-events-none z-0"
        aria-hidden="true"
      />
      <AppSidebar />
      <AppHeader {...headerProps} />
      <main
        className="pt-24 pl-[88px] pr-4 pb-4 relative z-10"
        style={{ marginLeft: "0" }}
      >
        <div className="w-full lg:max-w-[1600px] lg:mx-auto">{children}</div>
      </main>
    </div>
  );
}
