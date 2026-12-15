import type { ReactNode } from "react";
import { AppSidebar } from "@/components/sidebar/app-sidebar";

export default function AppLayout({ children }: { children: ReactNode }) {
  return <AppSidebar>{children}</AppSidebar>;
}
