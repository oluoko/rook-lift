"use client";

import { ReactNode } from "react";
import { Sidebar, SidebarProps } from ".";
import { MobileSidebar } from "@/components/sidebar/mobile-sidebar";

interface AppShellProps extends Omit<SidebarProps, "className"> {
  children: ReactNode;
}

export function AppShell({ children, ...sidebarProps }: AppShellProps) {
  return (
    <div className="min-h-dvh bg-background md:flex">
      <Sidebar {...sidebarProps} />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileSidebar {...sidebarProps} />
        <main className="relative z-0 min-w-0 flex-1 overflow-x-auto p-4 md:py-3 md:pr-5 md:pl-0">
          {children}
        </main>
      </div>
    </div>
  );
}
