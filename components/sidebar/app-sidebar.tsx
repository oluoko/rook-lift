"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CircleHelp,
  History,
  Home,
  LayoutDashboard,
  LogIn,
  MessageSquareText,
  Microscope,
  Puzzle,
  Star,
  UserRound,
} from "lucide-react";
import { useSignOut } from "@/hooks/use-signout";
import { useSession } from "@/lib/auth-client";
import { AppShell } from "@/components/sidebar/app-shell";
import { SidebarItem } from ".";

const HOME: SidebarItem = { id: "home", label: "Home", href: "/", icon: Home };
const GAMES: SidebarItem = {
  id: "games",
  label: "My games",
  href: "/games",
  icon: History,
};
const PUZZLES: SidebarItem = {
  id: "puzzles",
  label: "Puzzles",
  href: "/puzzles",
  icon: Puzzle,
};
const OPENINGS: SidebarItem = {
  id: "openings",
  label: "Openings",
  href: "/openings",
  icon: BookOpen,
};
const ANALYSIS: SidebarItem = {
  id: "analysis",
  label: "Analysis",
  href: "/analysis",
  icon: Microscope,
};
const PROFILE: SidebarItem = {
  id: "profile",
  label: "Profile",
  href: "/profile",
  icon: UserRound,
};
const RATE_US: SidebarItem = {
  id: "rate-us",
  label: "Rate us",
  href: "/rate-us",
  icon: Star,
};
const FAQS: SidebarItem = {
  id: "faqs",
  label: "FAQs",
  href: "/faqs",
  icon: CircleHelp,
};
const CONTACT: SidebarItem = {
  id: "contact",
  label: "Contact",
  href: "/contact",
  icon: MessageSquareText,
};
const ADMIN: SidebarItem = {
  id: "admin",
  label: "Admin Dashboard",
  href: "/admin",
  icon: LayoutDashboard,
};
const LOGIN: SidebarItem = {
  id: "login",
  label: "Log in",
  href: "/login",
  icon: LogIn,
};

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppSidebar({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const handleLogout = useSignOut();

  const role = session?.user.role;
  const isAdmin = role === "ADMIN" || role === "SUPERADMIN";

  const items: SidebarItem[] = [
    HOME,
    PUZZLES,
    ANALYSIS,
    ...(session ? [OPENINGS, GAMES, RATE_US] : []),
    // FAQS,
    CONTACT,
    ...(isAdmin ? [ADMIN] : []),
  ];

  const activeId =
    [...items, PROFILE, LOGIN].find((item) => isActive(pathname, item.href))
      ?.id ?? "";

  return (
    <AppShell
      items={items}
      activeId={activeId}
      profileItem={PROFILE}
      loginItem={LOGIN}
      linkComponent={Link}
      isUserLoading={isPending}
      user={
        session
          ? {
              name: session.user.name,
              email: session.user.email,
              image: session.user.image,
            }
          : null
      }
      onLogout={handleLogout}
    >
      {children}
    </AppShell>
  );
}
