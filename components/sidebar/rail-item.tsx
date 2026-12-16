"use client";

import type { MouseEvent, ReactNode } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { DefaultLink, SidebarItem, SidebarLinkComponent } from ".";

interface RailItemProps {
  item: SidebarItem;
  active: boolean;
  highlighted: boolean;
  linkComponent?: SidebarLinkComponent;
  onNavigate?: (item: SidebarItem) => void;
  children?: ReactNode;
}

export function RailItem({
  item,
  active,
  highlighted,
  linkComponent,
  onNavigate,
  children,
}: RailItemProps) {
  const Icon = item.icon;
  const Anchor: SidebarLinkComponent = linkComponent ?? DefaultLink;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(item);
  };

  return (
    <Tooltip>
      <TooltipTrigger>
        <Anchor
          href={item.href}
          aria-label={item.label}
          aria-current={active ? "page" : undefined}
          onClick={handleClick}
          className={cn(
            "relative z-10 flex size-[var(--item)] items-center justify-center rounded-full outline-none transition-colors duration-300",
            "focus-visible:ring-2 focus-visible:ring-primary-foreground/70",
            highlighted ? "text-primary" : "text-primary-foreground/60",
          )}
        >
          <span
            className={cn(
              "flex transition-transform duration-300 ease-out motion-reduce:transition-none",
              highlighted && "translate-x-2",
            )}
          >
            {children ?? <Icon className="size-[18px]" strokeWidth={1.75} />}
          </span>
        </Anchor>
      </TooltipTrigger>
      <TooltipContent side="right" sideOffset={highlighted ? 32 : 16}>
        {item.label}
      </TooltipContent>
    </Tooltip>
  );
}
