"use client";

import type { MouseEvent } from "react";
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
  linkComponent?: SidebarLinkComponent;
  onNavigate?: (item: SidebarItem) => void;
}

function ActiveNotch() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 14 72"
      className="pointer-events-none absolute top-1/2 -right-3.5 h-[72px] w-3.5 -translate-y-1/2 fill-primary"
    >
      <path d="M0 0C0 12 14 16 14 36C14 56 0 60 0 72Z" />
    </svg>
  );
}

export function RailItem({
  item,
  active,
  linkComponent,
  onNavigate,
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
            "relative flex size-12 items-center justify-center rounded-full outline-none transition-all duration-200",
            "focus-visible:ring-2 focus-visible:ring-primary-foreground/70",
            active
              ? "translate-x-2 bg-primary-foreground text-primary"
              : "text-primary-foreground/60 hover:text-primary-foreground",
          )}
        >
          <Icon className="size-[18px]" strokeWidth={1.75} />
          {active && <ActiveNotch />}
        </Anchor>
      </TooltipTrigger>
      <TooltipContent side="right" sideOffset={active ? 24 : 16}>
        {item.label}
      </TooltipContent>
    </Tooltip>
  );
}
