import { getSession } from "@/actions/users";
import { LayoutDashboard, Users, UserStar, Settings } from "lucide-react";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getSession();

  if (!session) redirect("/login");

  const isAdmin =
    session.user.role === "ADMIN" || session.user.role === "SUPERADMIN";

  if (!isAdmin) redirect("/");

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
