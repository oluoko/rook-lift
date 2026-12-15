"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormEvent, useState } from "react";
import LoadingDots from "@/components/loading-dots";
import { toast } from "sonner";
import { requestPasswordReset } from "@/lib/auth-client";
import ResetLinkSuccess from "./reset-link-success";
import AuthForm from "./auth-form";

export default function ForgotPasswordForm({
  prefilledEmail,
}: {
  prefilledEmail?: string;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [resetLinkSent, setResetLinkSent] = useState(false);

  async function handleSubmit(evt: FormEvent<HTMLFormElement>) {
    evt.preventDefault();
    const formData = new FormData(evt.target as HTMLFormElement);
    const email = String(formData.get("email"));

    if (!email) return toast.error("Please enter a valid email");

    await requestPasswordReset({
      email,
      redirectTo: "/reset-password",
      fetchOptions: {
        onRequest: () => {
          setIsLoading(true);
        },
        onSuccess: () => {
          toast.success("Reset link email sent! Please check your inbox.");
          setResetLinkSent(true);
        },
        onError: (ctx: { error: { message: string } }) => {
          toast.error(ctx.error.message);
        },
        onResponse: () => {
          setIsLoading(false);
        },
      },
    });
  }

  if (resetLinkSent) return <ResetLinkSuccess />;

  return (
    <AuthForm
      title="Forgot your password?"
      desc="Enter your email below to receive a link to reset your password."
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-2">
          <Input
            type="email"
            id="email"
            name="email"
            defaultValue={prefilledEmail}
            placeholder="Enter your email"
            required
            disabled={isLoading}
          />
        </div>
        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? (
            <LoadingDots text="Sending Reset Link" />
          ) : (
            "Send Reset Link"
          )}
        </Button>
      </form>
    </AuthForm>
  );
}
