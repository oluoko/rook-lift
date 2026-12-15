"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import { LogOut, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { cn, getDisplayName } from "@/lib/utils";
import { UserAvatar } from "@/components/sidebar/user-avatar";
import {
  DefaultLink,
  SidebarItem,
  SidebarLinkComponent,
  SidebarProps,
} from ".";

export function MobileSidebar({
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
  const [open, setOpen] = useState(false);
  const Anchor: SidebarLinkComponent = linkComponent ?? DefaultLink;

  const handleClick = (
    event: MouseEvent<HTMLAnchorElement>,
    item: SidebarItem,
  ) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(item);
    }
    setOpen(false);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-background px-4 md:hidden",
        className,
      )}
    >
      <div className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
        {logo}
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger>
          <Button variant="outline" size="icon" aria-label="Open navigation">
            <Menu />
          </Button>
        </SheetTrigger>

        <SheetContent
          side="left"
          className="w-72 gap-0 border-none bg-primary p-4 text-primary-foreground"
        >
          <SheetHeader className="p-0 pb-6">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <SheetDescription className="sr-only">
              Main navigation links
            </SheetDescription>
            <div className="flex size-14 items-center justify-center rounded-full bg-primary-foreground text-xl font-semibold text-primary">
              {logo}
            </div>
          </SheetHeader>

          <nav aria-label="Main" className="min-h-0 flex-1 overflow-y-auto">
            <ul className="flex flex-col gap-2">
              {items.map((item) => {
                const Icon = item.icon;
                const active = item.id === activeId;
                return (
                  <li key={item.id}>
                    <Anchor
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={(event) => handleClick(event, item)}
                      className={cn(
                        "flex h-12 items-center gap-3 rounded-full px-4 text-sm font-medium outline-none transition-colors",
                        "focus-visible:ring-2 focus-visible:ring-primary-foreground/70",
                        active
                          ? "bg-primary-foreground text-primary"
                          : "text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground",
                      )}
                    >
                      <Icon className="size-[18px]" strokeWidth={1.75} />
                      {item.label}
                    </Anchor>
                  </li>
                );
              })}
            </ul>
          </nav>

          {(isUserLoading || user) && (
            <div className="flex shrink-0 items-center gap-3 border-t border-primary-foreground/15 pt-4">
              {isUserLoading && (
                <Skeleton className="size-12 rounded-full bg-primary-foreground/15" />
              )}
              {!isUserLoading && user && <UserAvatar user={user} />}
              {!isUserLoading && user && (
                <span className="min-w-0 flex-1 truncate text-sm font-medium">
                  {getDisplayName(user)}
                </span>
              )}
              {!isUserLoading && user && onLogout && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onLogout}
                  aria-label="Log out"
                  className="ml-auto size-12 rounded-full text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground dark:hover:bg-primary-foreground/10"
                >
                  <LogOut className="size-[18px]" strokeWidth={1.75} />
                </Button>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>
    </header>
  );
}
