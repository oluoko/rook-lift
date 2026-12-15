"use client";

import LoadingDots from "@/components/loading-dots";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { signIn } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import AuthForm from "./auth-form";

export default function VerifyOTPForm({ email }: { email: string }) {
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const isOtpCompleted = otp.length === 6;

  async function verifyOtp() {
    await signIn.emailOtp({
      email: email,
      otp: otp,
      fetchOptions: {
        onRequest: () => {
          setIsLoading(true);
        },
        onResponse: () => {
          setIsLoading(false);
        },
        onSuccess: () => {
          toast.success("Email verified successfully! Redirecting...");
          router.push("/profile");
        },
        onError: (ctx: { error: { message: string } }) => {
          toast.error(`Failed to verify email: ${ctx.error.message}`);
        },
      },
    });
  }

  return (
    <AuthForm
      title="Please check your email."
      desc="We have sent you a verification code for your email. Please check your
          inbox or spam folder to continue and paste the code below."
    >
      <div className="space-y-6">
        <div className="flex flex-col items-center space-y-2">
          <InputOTP
            value={otp}
            onChange={(value) => setOtp(value)}
            maxLength={6}
            className="gap-2 my-2"
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={1} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={3} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={4} />
            </InputOTPGroup>
            <InputOTPGroup>
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>

          <p className="text-sm text-muted-foreground">
            Enter the 6-digit code sent to your email.
          </p>
        </div>
        <Button
          className="w-full"
          onClick={verifyOtp}
          disabled={isLoading || !isOtpCompleted}
        >
          {isLoading ? (
            <LoadingDots text="Verifying email" />
          ) : (
            "Verify Email Account"
          )}
        </Button>
      </div>
    </AuthForm>
  );
}
