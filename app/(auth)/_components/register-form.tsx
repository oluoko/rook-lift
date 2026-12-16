"use client";

import { signUpWithEmail } from "@/actions/auth";
import CustomLink from "@/components/custom-link";
import LoadingDots from "@/components/loading-dots";
import CustomSeparator from "@/components/custom-separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormEvent, useState } from "react";
import { toast } from "sonner";
import RegisterSuccess from "./register-success";
import {
  PasswordFields,
  usePasswordValidation,
} from "@/components/password-validation";
import OAuthBtns from "./o-auth-btns";

export default function RegisterForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [registerSuccessful, setRegisterSuccessful] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const {
    password,
    confirmPassword,
    setPassword,
    setConfirmPassword,
    isValid: isPasswordValid,
    validationError,
  } = usePasswordValidation("", email);

  async function handleSubmit(evt: FormEvent<HTMLFormElement>) {
    evt.preventDefault();

    if (!name.trim()) {
      toast.error("Please enter your full name");
      return;
    }

    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }

    if (!isPasswordValid) {
      toast.error(
        validationError || "Please ensure your password meets all requirements",
      );
      return;
    }

    setIsLoading(true);

    const formData = new FormData();
    formData.append("name", name.trim());
    formData.append("email", email.trim());
    formData.append("password", password);

    const result = await signUpWithEmail(formData);

    if (result?.error) {
      toast.error(result.error);
    } else {
      toast.success(
        "Account created successfully! Check your email for verification.",
      );
      setRegisterSuccessful(true);
    }

    setIsLoading(false);
  }

  if (registerSuccessful) return <RegisterSuccess />;

  return (
    <>
      <h3 className="text-2xl font-semibold">Create a new account</h3>

      <OAuthBtns signUp />

      {/* <CustomSeparator text=" Or " />

      <form onSubmit={handleSubmit} className="w-full space-y-4">
        <div className="space-y-2">
          <Input
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isLoading}
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="space-y-2">
          <Input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            placeholder="Enter your email address"
            required
          />
        </div>

        <PasswordFields
          password={password}
          confirmPassword={confirmPassword}
          onPasswordChange={setPassword}
          onConfirmPasswordChange={setConfirmPassword}
          disabled={isLoading}
          email={email}
          showValidation={true}
          showLabel={false}
        />

        <Button
          type="submit"
          className="w-full"
          disabled={isLoading || !isPasswordValid}
        >
          {isLoading ? (
            <LoadingDots text="Creating account" />
          ) : (
            "Create Account"
          )}
        </Button>
      </form>  */}

      <div className="text-sm text-muted-foreground flex gap-1 mt-2">
        <span>Already have an account? </span>
        <CustomLink link="/login" linkText="Login to your account." />
      </div>
    </>
  );
}
