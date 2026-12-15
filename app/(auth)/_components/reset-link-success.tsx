import AuthForm from "./auth-form";
import { CheckIcon } from "lucide-react";

export default function ResetLinkSuccess() {
  return (
    <AuthForm
      title="Reset Link Sent"
      desc="Success! You have sent a password reset link to your email."
    >
      <CheckIcon className="mx-auto mb-4 size-12 text-green-500" />
    </AuthForm>
  );
}
