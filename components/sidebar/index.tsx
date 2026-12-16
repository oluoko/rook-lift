"use client";

import {
  forwardRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type MouseEventHandler,
  type ReactNode,
} from "react";
import { LogOut } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { RailItem } from "@/components/sidebar/rail-item";
import { RailButton } from "@/components/sidebar/rail-button";
import { RailSlot } from "@/components/sidebar/rail-slot";
import { RailThemeToggle } from "@/components/sidebar/rail-theme-toggle";
import { ActiveIndicator } from "@/components/sidebar/active-indicator";
import { UserAvatar } from "@/components/sidebar/user-avatar";
import { useRailIndicator } from "@/components/sidebar/use-rail-indicator";
import Logo from "../logo";

export interface SidebarLinkProps {
  href: string;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  "aria-label"?: string;
  "aria-current"?: "page";
  children?: ReactNode;
}

export type SidebarLinkComponent = ComponentType<SidebarLinkProps>;

export interface SidebarItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface SidebarUser {
  name?: string | null;
  email: string;
  image?: string | null;
}

export interface SidebarProps {
  items: SidebarItem[];
  activeId: string;
  profileItem?: SidebarItem;
  loginItem?: SidebarItem;
  user?: SidebarUser | null;
  isUserLoading?: boolean;
  linkComponent?: SidebarLinkComponent;
  onNavigate?: (item: SidebarItem) => void;
  onLogout?: () => void;
  className?: string;
}

export const DefaultLink = forwardRef<HTMLAnchorElement, SidebarLinkProps>(
  function DefaultLink(props, ref) {
    return <a ref={ref} {...props} />;
  },
);

const RAIL_VARS = { "--item": "3rem", "--gap": "0.5rem" } as CSSProperties;

function getRailId(target: EventTarget): string | null {
  if (!(target instanceof Element)) return null;
  return target.closest<HTMLElement>("[data-rail-id]")?.dataset.railId ?? null;
}

export function Sidebar({
  items,
  activeId,
  profileItem,
  loginItem,
  user,
  isUserLoading,
  linkComponent,
  onNavigate,
  onLogout,
  className,
}: SidebarProps) {
  const [hoverId, setHoverId] = useState<string | null>(null);
  const targetId = hoverId ?? (activeId || null);

  const layoutKey = [
    items.map((item) => item.id).join(","),
    isUserLoading,
    Boolean(user),
    activeId === profileItem?.id,
    Boolean(loginItem),
    Boolean(onLogout),
  ].join("|");

  const { containerRef, top, visible, animate } = useRailIndicator(
    targetId,
    layoutKey,
  );

  return (
    <TooltipProvider>
      <aside
        className={cn(
          "sticky top-0 z-30 hidden h-dvh w-[104px] shrink-0 flex-col items-center gap-3 px-5 py-3 md:flex",
          className,
        )}
      >
        <Logo />

        <div
          ref={containerRef}
          style={RAIL_VARS}
          className="relative flex min-h-0 w-16 flex-1 flex-col items-center rounded-full bg-primary py-10"
          onMouseOver={(event) => setHoverId(getRailId(event.target))}
          onFocus={(event) => setHoverId(getRailId(event.target))}
          onMouseLeave={() => setHoverId(null)}
          onBlur={() => setHoverId(null)}
        >
          <ActiveIndicator top={top} visible={visible} animate={animate} />

          <nav aria-label="Main">
            <ul>
              {items.map((item) => (
                <RailSlot key={item.id} id={item.id}>
                  <RailItem
                    item={item}
                    active={item.id === activeId}
                    highlighted={item.id === targetId}
                    linkComponent={linkComponent}
                    onNavigate={onNavigate}
                  />
                </RailSlot>
              ))}
            </ul>
          </nav>

          <ul aria-label="Account" className="mt-auto">
            {isUserLoading && (
              <RailSlot>
                <Skeleton className="size-[var(--item)] rounded-full bg-primary-foreground/15" />
              </RailSlot>
            )}

            {!isUserLoading &&
              user &&
              profileItem &&
              activeId !== profileItem.id && (
                <RailSlot id={profileItem.id}>
                  <RailItem
                    item={profileItem}
                    active={false}
                    highlighted={profileItem.id === targetId}
                    linkComponent={linkComponent}
                    onNavigate={onNavigate}
                  >
                    <UserAvatar user={user} />
                  </RailItem>
                </RailSlot>
              )}

            <RailSlot id="theme">
              <RailThemeToggle highlighted={targetId === "theme"} />
            </RailSlot>

            {!isUserLoading && !user && loginItem && (
              <RailSlot id={loginItem.id}>
                <RailItem
                  item={loginItem}
                  active={loginItem.id === activeId}
                  highlighted={loginItem.id === targetId}
                  linkComponent={linkComponent}
                  onNavigate={onNavigate}
                />
              </RailSlot>
            )}

            {!isUserLoading && user && onLogout && (
              <RailSlot id="logout">
                <RailButton
                  label="Log out"
                  icon={LogOut}
                  highlighted={targetId === "logout"}
                  onClick={onLogout}
                />
              </RailSlot>
            )}
          </ul>
        </div>
      </aside>
    </TooltipProvider>
  );
}
