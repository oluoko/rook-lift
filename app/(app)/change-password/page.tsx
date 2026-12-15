import { Meta } from "@/components/meta";
import ChangePasswordForm from "../_components/change-password-form";
import prisma from "@/lib/db";
import { redirect } from "next/navigation";
import { getSession } from "@/actions/users";

export const generateMetadata = () => {
  return Meta({
    title: "Change Password",
    description: "Change your password.",
  });
};

export default async function ChangePasswordPage() {
  const session = await getSession();
  if (!session) return redirect("/");

  const userAccounts = await prisma.account.findMany({
    where: { userId: session.user.id },
  });

  const hasNoPassword = userAccounts.every(
    (account) => account.password === null,
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold">Change Password</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Update your account password below.
        </p>
      </div>
      <ChangePasswordForm hasNoPassword={hasNoPassword} />
    </div>
  );
}
