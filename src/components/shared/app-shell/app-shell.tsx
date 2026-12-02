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
    <div className="relative min-h-screen canvas-grid">
      <AppSidebar />
      <AppHeader {...headerProps} />
      <main
        className="pt-24 pl-[88px] pr-4 pb-4 lg:pr-8 lg:pb-8"
        style={{ marginLeft: "0" }}
      >
        <div className="max-w-[1600px] mx-auto">{children}</div>
      </main>
    </div>
  );
}
