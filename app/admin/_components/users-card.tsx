import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";
import { User } from "@/lib/prisma/client";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export default function UsersCard({ users }: { users: User[] }) {
  const recentlyJoined = users.filter((user) => {
    const joinedDate = new Date(user.createdAt);
    const now = new Date();
    const diff = Math.abs(now.getTime() - joinedDate.getTime());
    const daysDiff = Math.ceil(diff / (1000 * 3600 * 24));
    return daysDiff <= 7;
  }).length;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Total Users
        </CardTitle>
        <Users className="size-4 md:size-6 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{users.length}</div>
        <div className="flex items-center space-x-2 mt-2">
          <Badge variant="secondary" className="text-xs">
            +{recentlyJoined} this week
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}

export function UsersDetails({ users }: { users: User[] }) {
  const regularUsers = users.filter((user) => user.role === "USER");
  const adminUsers = users.filter((user) => user.role === "ADMIN");
  const superAdminUsers = users.filter((user) => user.role === "SUPERADMIN");
  const verifiedUsers = users.filter((user) => user.emailVerified === true);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5 text-primary" />
          User Overview
        </CardTitle>
        <CardDescription>
          User roles and account status breakdown
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Regular Users</span>
          <span className="font-medium">{regularUsers.length}</span>
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Administrators</span>
          <Badge variant="outline">{adminUsers.length}</Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Super Admins</span>
          <Badge variant="secondary">{superAdminUsers.length}</Badge>
        </div>
        <Separator />
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Verified Users</span>
          <Badge
            variant={
              verifiedUsers.length === users.length ? "default" : "destructive"
            }
            className={cn(
              "font-mono",
              verifiedUsers.length === users.length && "bg-green-500"
            )}
          >
            {verifiedUsers.length} / {users.length}
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Verified Users Percentage
          </span>
          <Badge
            variant={
              verifiedUsers.length === users.length ? "default" : "destructive"
            }
            className={cn(
              "font-mono",
              verifiedUsers.length === users.length && "bg-green-500"
            )}
          >
            {((verifiedUsers.length / users.length) * 100).toFixed(2)}%
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
