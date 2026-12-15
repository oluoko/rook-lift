"use client";

import LoadingDots from "@/components/loading-dots";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { emailOtp, signIn } from "@/lib/auth-client";
import { getNameFromEmail } from "@/lib/utils";
import { MailIcon, KeyIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useRef, useState } from "react";
import { toast } from "sonner";
import AuthForm from "./auth-form";

export default function RequestLoginForm({ error }: { error?: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<
    "magic-link" | "otp" | "none"
  >("none");
  const router = useRouter();

  const ref = useRef<HTMLDetailsElement>(null);

  async function handleSubmit(evt: FormEvent<HTMLFormElement>) {
    evt.preventDefault();

    const formData = new FormData(evt.target as HTMLFormElement);
    const email = String(formData.get("email"));

    if (!email) return toast.error("Please enter your email address.");
    if (selectedMethod === "none")
      return toast.error("Please select a sign-in method.");

    if (selectedMethod === "magic-link") {
      await signIn.magicLink({
        email,
        name: getNameFromEmail(email),
        callbackURL: "/profile",
        fetchOptions: {
          onRequest: () => {
            setIsLoading(true);
          },
          onResponse: () => {
            setIsLoading(false);
          },
          onSuccess: () => {
            toast.success("Magic link sent! Check your email.");
            if (ref.current) ref.current.open = false;
            (evt.target as HTMLFormElement).reset();
            setSelectedMethod("none");
          },
          onError: (ctx) => {
            toast.error(ctx.error.message);
          },
        },
      });
    } else if (selectedMethod === "otp") {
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
              `Verification code sent to ${email}. Please check your inbox or spam.`,
            );
            router.push(`/verify/otp?email=${email}`);
          },
          onError: (error) => {
            toast.error(`Failed to send verification email: ${error}`);
          },
        },
      });
    }
  }

  const getButtonText = () => {
    if (isLoading) {
      return selectedMethod === "magic-link" ? (
        <LoadingDots text="Sending Magic Link" />
      ) : (
        <LoadingDots text="Sending Code" />
      );
    }

    if (selectedMethod === "magic-link") return "Send Magic Link";
    if (selectedMethod === "otp") return "Send Verification Code";
    return "Select Method First";
  };

  return (
    <AuthForm
      title={error ? "Email not verified" : "Verify email to continue"}
      desc={
        error
          ? "Verification failed. Verify your email address to continue."
          : "Select a sign-in method and enter your email address."
      }
    >
      <form onSubmit={handleSubmit} className="space-y-3 w-full">
        <div>
          <Label className="sr-only" htmlFor="email">
            Email address
          </Label>
          <Input
            type="email"
            id="email"
            name="email"
            placeholder="Email address"
            required
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium">Choose sign-in method:</Label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSelectedMethod("magic-link")}
              className={`cursor-pointer flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-md border text-sm font-medium transition-colors ${
                selectedMethod === "magic-link"
                  ? "border-purple-600 bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
                  : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              <MailIcon size={16} />
              Magic Link
            </button>
            <button
              type="button"
              onClick={() => setSelectedMethod("otp")}
              className={`cursor-pointer flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-md border text-sm font-medium transition-colors ${
                selectedMethod === "otp"
                  ? "border-purple-600 bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
                  : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              <KeyIcon size={16} />
              Verification Code
            </button>
          </div>
        </div>

        {selectedMethod !== "none" && (
          <div className="p-2 rounded-md bg-gray-50 dark:bg-gray-800">
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {selectedMethod === "magic-link"
                ? "We'll send you a secure link to sign in instantly - no passwords needed!"
                : "We'll send you a verification code to enter on the next page."}
            </p>
          </div>
        )}

        <Button
          disabled={isLoading || selectedMethod === "none"}
          className="w-full"
        >
          {getButtonText()}
        </Button>
      </form>
    </AuthForm>
  );
}
