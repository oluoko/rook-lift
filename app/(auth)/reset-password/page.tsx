import { Meta } from "@/components/meta";
import BackButton from "@/components/back-button";
import ResetPasswordForm from "../_components/reset-password-form";
import prisma from "@/lib/db";

export const generateMetadata = () => {
  return Meta({
    title: "Reset Password ",
    description: "Reset your Rook Lift account password.",
  });
};

interface ResetPasswordProps {
  searchParams: Promise<{ token: string; userId: string }>;
}

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordProps) {
  const { token, userId } = await searchParams;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { name: true, email: true },
  });

  if (!token || !userId || !user) return "/login";

  return (
    <div className="container">
      <BackButton url="/login" small />
      <ResetPasswordForm token={token} email={user?.email} name={user?.name} />
    </div>
  );
}
