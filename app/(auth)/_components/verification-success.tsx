import { CheckIcon } from "lucide-react";
import AuthForm from "./auth-form";

export default function VerifySuccess() {
  return (
    <AuthForm
      title="Email Verification Successful"
      desc="Success! You have re-sent a verification email. Please check your inbox. Be sure to check your spam folder if you don't see it within a few minutes."
    >
      <CheckIcon className="mx-auto mb-4 size-12 text-green-500" />
    </AuthForm>
  );
}
