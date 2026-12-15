import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { RailItem } from "@/components/sidebar/rail-item";
import { ActiveIndicator } from "@/components/sidebar/active-indicator";
import { UserAvatar } from "@/components/sidebar/user-avatar";
import {
  forwardRef,
  type ComponentType,
  type CSSProperties,
  type MouseEventHandler,
  type ReactNode,
} from "react";
import type { LucideIcon } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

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
  logo: ReactNode;
  items: SidebarItem[];
  activeId: string;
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

export function Sidebar({
  logo,
  items,
  activeId,
  user,
  isUserLoading,
  linkComponent,
  onNavigate,
  onLogout,
  className,
}: SidebarProps) {
  const activeIndex = items.findIndex((item) => item.id === activeId);

  return (
    <TooltipProvider>
      <aside
        className={cn(
          "sticky top-0 hidden h-dvh w-[104px] shrink-0 flex-col items-center gap-3 px-5 py-3 md:flex",
          className,
        )}
      >
        <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-semibold text-primary-foreground">
          {logo}
        </div>

        <div className="flex min-h-0 w-16 flex-1 flex-col items-center rounded-full bg-primary pt-8 pb-5">
          <nav aria-label="Main" className="relative" style={RAIL_VARS}>
            <ActiveIndicator index={activeIndex} />
            <ul className="flex flex-col gap-[var(--gap)]">
              {items.map((item) => (
                <li key={item.id}>
                  <RailItem
                    item={item}
                    active={item.id === activeId}
                    linkComponent={linkComponent}
                    onNavigate={onNavigate}
                  />
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto flex flex-col items-center gap-3">
            {isUserLoading && (
              <Skeleton className="size-12 rounded-full bg-primary-foreground/15" />
            )}
            {!isUserLoading && user && <UserAvatar user={user} />}
            {!isUserLoading && user && onLogout && (
              <Tooltip>
                <TooltipTrigger>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={onLogout}
                    aria-label="Log out"
                    className="size-12 rounded-full text-primary-foreground/60 hover:bg-transparent hover:text-primary-foreground dark:hover:bg-transparent"
                  >
                    <LogOut className="size-[18px]" strokeWidth={1.75} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={16}>
                  Log out
                </TooltipContent>
              </Tooltip>
            )}
          </div>
        </div>
      </aside>
    </TooltipProvider>
  );
}
