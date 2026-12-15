import { Meta } from "@/components/meta";
import ForgotPasswordForm from "../_components/forgot-password";
import prisma from "@/lib/db";
import { redirect } from "next/navigation";
import AuthForm from "../_components/auth-form";
import Link from "next/link";

export const generateMetadata = () => {
  return Meta({
    title: "Forgot Password ",
    description: "Reset your Rook Lift account password.",
  });
};

interface ForgotPasswordPageProps {
  searchParams: Promise<{ email: string }>;
}

export default async function ForgotPasswordPage({
  searchParams,
}: ForgotPasswordPageProps) {
  const { email } = await searchParams;

  if (!email) return redirect("/login");

  const userExists = await prisma.user.findUnique({
    where: { email: email },
  });

  if (!userExists) {
    return (
      <AuthForm
        title="The account doesn't exist"
        desc="The email address you entered does not belong to an account. The forgot-password email will not be sent."
      >
        <p className="text-md text-muted-foreground">
          Please check the email address you entered or{" "}
          <Link href="/register" className="underline hover:text-primary">
            create a new account.
          </Link>
        </p>
      </AuthForm>
    );
  }

  return <ForgotPasswordForm prefilledEmail={email} />;
}
