"use client";

import LoadingDots from "@/components/loading-dots";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { emailOtp } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { toast } from "sonner";
import AuthForm from "./auth-form";

export default function RequestOtpForm() {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(evt: FormEvent<HTMLFormElement>) {
    evt.preventDefault();

    const formData = new FormData(evt.currentTarget);

    const email = String(formData.get("email"));

    if (!email) return toast.error("Please enter your email address.");

    await emailOtp.sendVerificationOtp({
      email: email,
      type: "sign-in",
      fetchOptions: {
        onRequest: () => {
          setIsLoading(true);
        },
        onResponse: () => {
          setIsLoading(false);
        },
        onSuccess: () => {
          toast.success(
            `Verification email sent to ${email}. Please check your inbox or spam.`,
          );
          router.push(`/verify/otp?email=${email}`);
        },
        onError: (error) => {
          toast.error(`Failed to send verification email: ${error}`);
        },
      },
    });
  }
  return (
    <AuthForm
      title="Request a One-Time Password (OTP)"
      desc="An OTP will be sent to your email address."
    >
      <form onSubmit={handleSubmit} className="grid gap-3">
        <Label className="sr-only" htmlFor="email">
          Email address
        </Label>

        <Input
          type="email"
          id="email"
          name="email"
          placeholder="Email address "
        />
        <Button disabled={isLoading}>
          {isLoading ? <LoadingDots text="Sending OTP" /> : "Send OTP"}
        </Button>
      </form>
    </AuthForm>
  );
}
