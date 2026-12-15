"use client";

import {
  LogOutIcon,
  Home,
  LayoutDashboardIcon,
  UserIcon,
  LogInIcon,
  PenIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import {
  defaultProfileImage,
  getInitials,
  getNameFromEmail,
  normalizeName,
} from "@/lib/utils";
import { useSignOut } from "@/hooks/use-signout";
import { Skeleton } from "@/components/ui/skeleton";

export function UserDropdown() {
  const { data: session, isPending } = useSession();

  const handleLogout = useSignOut();

  if (isPending) return <UserDropdownSkeleton />;

  if (session) {
    const isAdmin =
      session.user.role === "ADMIN" || session.user.role === "SUPERADMIN";

    const Links = [
      {
        Icon: Home,
        href: "/",
        label: "Home",
      },
      {
        Icon: LayoutDashboardIcon,
        href: "/admin",
        label: "Admin Dashboard",
        adminOnly: true,
      },
      { Icon: UserIcon, href: "/profile", label: "Profile" },
    ];

    return (
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button
            variant="ghost"
            className="h-auto rounded-full p-0 hover:bg-transparent"
          >
            <Avatar>
              <AvatarImage
                src={
                  session.user.image
                    ? session.user.image
                    : defaultProfileImage({ email: session.user.email })
                }
                alt="Profile image"
              />
              {!session.user.image && (
                <div className="rounded-full size-full absolute z-10 flex top-0 left-0 text-background bg-background/5 font-bold items-center justify-center">
                  {getInitials(
                    session.user.name ||
                      normalizeName(getNameFromEmail(session.user.email)),
                  )}
                </div>
              )}
              <AvatarFallback>
                {getInitials(
                  session.user.name ||
                    normalizeName(getNameFromEmail(session.user.email)),
                )}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-52">
          <DropdownMenuLabel className="flex min-w-0 flex-col">
            <span className="text-foreground truncate text-sm font-medium">
              {session.user.name ||
                normalizeName(getNameFromEmail(session.user.email))}
            </span>
            <span className="text-muted-foreground truncate text-xs font-normal">
              {session.user.email || "anonymous@user.null"}
            </span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            {Links.map(({ Icon, href, label, adminOnly }) => {
              if (adminOnly && !isAdmin) return null;
              return (
                <DropdownMenuItem key={href}>
                  <Link href={href}>
                    <Icon className="size-4 opacity-60" aria-hidden="true" />
                    {label}
                  </Link>
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout} className="w-full">
            <LogOutIcon className="size-4 opacity-60" aria-hidden="true" />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  } else {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button
            variant="ghost"
            className="h-auto rounded-full p-0 hover:bg-transparent"
          >
            <Avatar>
              <AvatarImage
                src={defaultProfileImage({ email: "anonymous@user.null" })}
                alt="Profile image"
              />
              <div className="rounded-full size-full absolute z-10 flex top-0 left-0 text-background bg-background/5 font-bold items-center justify-center">
                <UserIcon />
              </div>
              <AvatarFallback>
                <UserIcon />
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-52">
          <DropdownMenuLabel className="flex min-w-0 flex-col">
            <span className="text-foreground truncate text-sm font-medium">
              Guest User
            </span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <Link href="/login" className="cursor-pointer">
                <LogInIcon className="size-4 opacity-60" aria-hidden="true" />
                Login
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem>
              <Link href="/register" className="cursor-pointer">
                <PenIcon className="size-4 opacity-60" aria-hidden="true" />
                Register
              </Link>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
}

export function UserDropdownSkeleton() {
  return <Skeleton className="size-8 rounded-full" />;
}
