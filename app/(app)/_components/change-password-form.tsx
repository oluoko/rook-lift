"use client";

import { FormEvent, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import LoadingDots from "@/components/loading-dots";
import { changePassword, useSession } from "@/lib/auth-client";
import { redirect, useRouter } from "next/navigation";
import { useSignOut } from "@/hooks/use-signout";
import {
  PasswordFields,
  usePasswordValidation,
} from "@/components/password-validation";

export default function ChangePasswordForm({
  hasNoPassword = false,
}: {
  hasNoPassword?: boolean;
}) {
  const { data: session, isPending } = useSession();

  // Move ALL hooks to the top, before any conditional returns
  const [currentPassword, setCurrentPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const handleLogout = useSignOut();

  const {
    password: newPassword,
    confirmPassword,
    setPassword: setNewPassword,
    setConfirmPassword,
    isValid: isPasswordValid,
    validationError,
  } = usePasswordValidation("", session?.user?.email);

  // Now handle conditional rendering after all hooks are called
  if (isPending) {
    return <LoadingDots text="Loading" className="text-2xl" />;
  }

  if (!session) {
    return redirect("/login");
  }

  async function handleSubmit(evt: FormEvent<HTMLFormElement>) {
    evt.preventDefault();

    if (!newPassword || !confirmPassword) {
      return toast.error("Please fill in all fields");
    }

    if (!hasNoPassword && !currentPassword) {
      return toast.error("Please enter your current password");
    }

    if (!isPasswordValid) {
      toast.error(
        validationError || "Please ensure your password meets all requirements"
      );
      return;
    }

    // Check if new password is different from current password
    if (!hasNoPassword && currentPassword === newPassword) {
      toast.error("New password must be different from current password");
      return;
    }

    if (hasNoPassword) {
      try {
        setIsLoading(true);
        await setNewPassword(newPassword);
        toast.success("Password set successfully.");
        handleLogout();
        router.push("/login");
      } catch (error) {
        toast.error("An error occurred while setting the password. " + error);
      } finally {
        setIsLoading(false);
      }
    } else {
      await changePassword({
        newPassword: newPassword,
        currentPassword: currentPassword,
        revokeOtherSessions: true,
        fetchOptions: {
          onRequest: () => {
            setIsLoading(true);
          },
          onSuccess: () => {
            toast.success("Password changed successfully.");
            handleLogout();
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
  }

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      {hasNoPassword ? (
        <div>
          <p className="text-sm text-muted-foreground mb-2">
            It seems like you signed up using a third-party provider and don't
            have a password set. Please set a new password below.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <Label htmlFor="current-password">
            Current Password <span className="text-red-500">*</span>
          </Label>
          <div className="relative">
            <Input
              type={showCurrentPassword ? "text" : "password"}
              id="current-password"
              name="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              disabled={isLoading}
              placeholder="Enter your current password"
              required={!hasNoPassword}
            />
            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
              tabIndex={-1}
            >
              {showCurrentPassword ? (
                <EyeOff className="size-5" />
              ) : (
                <Eye className="size-5" />
              )}
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        <PasswordFields
          password={newPassword}
          confirmPassword={confirmPassword}
          onPasswordChange={setNewPassword}
          onConfirmPasswordChange={setConfirmPassword}
          disabled={isLoading}
          email={session?.user?.email}
          showValidation={true}
        />
      </div>

      <Button
        type="submit"
        disabled={
          isLoading || !isPasswordValid || (!hasNoPassword && !currentPassword)
        }
        className="w-full"
      >
        {hasNoPassword ? (
          isLoading ? (
            <LoadingDots text="Setting Password" />
          ) : (
            "Set Password"
          )
        ) : isLoading ? (
          <LoadingDots text="Changing Password" />
        ) : (
          "Change Password"
        )}
      </Button>
    </form>
  );
}
