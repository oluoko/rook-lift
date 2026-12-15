"use client";

import { signInWithEmail } from "@/actions/auth";
import LoadingDots from "@/components/loading-dots";
import CustomSeparator from "@/components/custom-separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { toast } from "sonner";
import CustomLink from "@/components/custom-link";
import OAuthBtns from "./o-auth-btns";

export default function LoginForm() {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(evt: FormEvent<HTMLFormElement>) {
    evt.preventDefault();

    setIsLoading(true);

    const formData = new FormData(evt.currentTarget);

    const { error } = await signInWithEmail(formData);

    if (error) {
      toast.error(error);
      setIsLoading(false);
    } else {
      toast.success("Logged in successfully! Good to have you back.");
      setIsLoading(false);
      router.push("/");
    }
  }

  function handleForgotPassword() {
    const form = document.querySelector("form") as HTMLFormElement;
    const formData = new FormData(form);
    const email = String(formData.get("email"));

    if (!email) {
      toast.error("Please enter your email address first");
      return;
    }

    router.push(`/forgot-password?email=${encodeURIComponent(email)}`);
  }

  return (
    <>
      <h3 className="text-2xl font-semibold">Login to your account</h3>
      <form onSubmit={handleSubmit} className="w-full space-y-4">
        <div className="space-y-2">
          <Input
            type="email"
            id="email"
            name="email"
            disabled={isLoading}
            required
            placeholder="Enter your email"
          />
        </div>

        <div className="space-y-2">
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              disabled={isLoading}
              required
              placeholder="Enter your password"
            />
            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-primary transition-colors"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isLoading}
            >
              {showPassword ? (
                <EyeOff className="size-5 text-foreground" />
              ) : (
                <Eye className="size-5 text-foreground" />
              )}
            </button>
          </div>
          <div className="text-right">
            <button
              type="button"
              onClick={handleForgotPassword}
              disabled={isLoading}
              className="text-xs italic cursor-pointer hover:text-primary hover:underline transition-colors"
            >
              Forgot password?
            </button>
          </div>
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? <LoadingDots text="Logging in" /> : "Login To Account"}
        </Button>
      </form>

      <div className="text-sm text-muted-foreground flex gap-1 mt-2">
        <span>Don&apos;t have an account? </span>
        <CustomLink link="/register" linkText="Create a new account." />
      </div>

      <CustomSeparator text=" Or " />

      <div className="flex flex-col gap-4">
        <OAuthBtns />
      </div>
    </>
  );
}
