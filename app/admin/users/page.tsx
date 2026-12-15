import BackButton from "@/components/back-button";
import { Meta } from "@/components/meta";
import prisma from "@/lib/db";
import { redirect } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { defaultProfileImage } from "@/lib/utils";
import UserRoleSelect from "../_components/user-role-select";
import DeleteUserButton from "../_components/delete-user-button";
import { getSession } from "@/actions/users";
import { UserRole } from "@/lib/prisma/enums";

export const generateMetadata = () => {
  return Meta({
    title: "Users - Admin",
    description: "Manage the application's users for Rook Lift.",
  });
};

export default async function AdminUsersPage() {
  const session = await getSession();

  if (!session) return redirect("/");

  const users = await prisma.user.findMany();

  const sortedUsers = users.sort((a, b) => {
    if (a.role === UserRole.SUPERADMIN && b.role !== UserRole.SUPERADMIN)
      return -1;
    if (a.role !== UserRole.SUPERADMIN && b.role === UserRole.SUPERADMIN)
      return 1;
    if (a.role === UserRole.ADMIN && b.role !== UserRole.ADMIN) return -1;
    if (a.role !== UserRole.ADMIN && b.role === UserRole.ADMIN) return 1;
    return 0;
  });

  return (
    <>
      <div className="flex justify-between items-center">
        <BackButton small className="mr-2" />
        <h3 className="text-2xl">Users</h3>
      </div>
      <Card className="mt-3">
        <CardHeader>
          <CardTitle>Users</CardTitle>
          <CardDescription>Manage the Rook Lift users.</CardDescription>
        </CardHeader>
        <CardContent>
          {sortedUsers.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User Image</TableHead>
                  <TableHead>User Name</TableHead>
                  <TableHead>User Email</TableHead>
                  <TableHead>Email Verified</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="text-end">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedUsers.map((user) => (
                  <TableRow
                    key={user.id}
                    className={session.user.id === user.id ? "bg-muted" : ""}
                  >
                    <TableCell>
                      <img
                        src={
                          user.image ??
                          defaultProfileImage({ email: user.email })
                        }
                        alt={user.name ?? "User Small Image"}
                        className="rounded-lg object-cover size-16"
                      />
                    </TableCell>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell
                      className={`${
                        user.emailVerified ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {user.emailVerified ? "Yes" : "No"}
                    </TableCell>
                    <TableCell>
                      <UserRoleSelect
                        userId={user.id}
                        role={user.role as UserRole}
                        userEmail={user.email}
                        currentUserId={session.user.id}
                        currentUserRole={session.user.role as UserRole}
                      />
                    </TableCell>
                    <TableCell className="text-end">
                      <DeleteUserButton
                        userId={user.id}
                        userEmail={user.email}
                        role={user.role as UserRole}
                        currentUserId={session.user.id}
                        currentUserRole={session.user.role as UserRole}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="flex flex-col w-full items-center justify-center">
              <p className="text-xl font-bold">No Users Created Yet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
