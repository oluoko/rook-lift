"use client";

import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import LoadingDots from "@/components/loading-dots";
import { resetPassword } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import AuthForm from "./auth-form";
import {
  PasswordFields,
  usePasswordValidation,
} from "@/components/password-validation";

export default function ResetPasswordForm({
  token,
  email,
  name,
}: {
  token: string;
  email: string;
  name: string;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const {
    password,
    confirmPassword,
    setPassword,
    setConfirmPassword,
    isValid: isPasswordValid,
    validationError,
  } = usePasswordValidation(name, email);

  async function handleSubmit(evt: FormEvent<HTMLFormElement>) {
    evt.preventDefault();

    if (!isPasswordValid) {
      toast.error(
        validationError || "Please ensure your password meets all requirements"
      );
      return;
    }

    await resetPassword({
      newPassword: password,
      token,
      fetchOptions: {
        onRequest: () => {
          setIsLoading(true);
        },
        onSuccess: () => {
          toast.success("Password reset successfully.");
          router.push("/login");
        },
        onError: (ctx) => {
          toast.error(ctx.error.message);
        },
        onResponse: () => {
          setIsLoading(false);
        },
      },
    });
  }

  return (
    <AuthForm title="Reset Password" desc="Enter your new password below.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <PasswordFields
          password={password}
          confirmPassword={confirmPassword}
          onPasswordChange={setPassword}
          onConfirmPasswordChange={setConfirmPassword}
          disabled={isLoading}
          username={name}
          email={email}
          showValidation={true}
        />

        <Button
          type="submit"
          disabled={isLoading || !isPasswordValid}
          className="w-full"
        >
          {isLoading ? (
            <LoadingDots text="Resetting Password" />
          ) : (
            "Reset Password"
          )}
        </Button>
      </form>
    </AuthForm>
  );
}
