import { Meta } from "@/components/meta";
import UsersCard, { UsersDetails } from "./_components/users-card";
import prisma from "@/lib/db";

export const dynamic = "force-dynamic";

export const generateMetadata = () => {
  return Meta({
    title: "Admin Dashboard",
    description:
      "Manage the application settings, products and users for Rook Lift.",
  });
};

export default async function AdminHomePage() {
  const users = await prisma.user.findMany();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Dashboard</h2>
        <p className="text-muted-foreground mt-2">
          Overview of data on Rook Lift web application
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <UsersCard users={users} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <UsersDetails users={users} />
      </div>
    </div>
  );
}
