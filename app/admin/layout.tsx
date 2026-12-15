import { useSession } from "@/lib/auth-client";
import { LayoutDashboard, Users, UserStar, Settings } from "lucide-react";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { data: session, isPending } = useSession();

  if (isPending) return null;

  if (!session) return redirect("/login");

  const isAdmin =
    session.user.role === "ADMIN" || session.user.role === "SUPERADMIN";

  if (!isAdmin) return redirect("/");

  const navMain = [
    {
      title: "Admin Dashboard",
      url: "/admin",
      Icon: LayoutDashboard,
    },
    {
      title: "Users",
      url: "/admin/users",
      Icon: Users,
    },
    {
      title: "Testimonials",
      url: "/admin/testimonials",
      Icon: UserStar,
    },
    {
      title: "App Settings",
      url: "/admin/settings",
      Icon: Settings,
    },
  ];
  return <>{children}</>;
}
