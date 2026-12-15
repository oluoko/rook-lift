import Link from "next/link";
import AuthForm from "./auth-form";

export default function RegisterSuccess() {
  return (
    <AuthForm
      title="Registration Successful"
      desc="
        Success! You have successfully registered. Please check your email for
        the verification link. Be sure to check your spam folder if you don't
        see it in the mail inbox."
    >
      <p className="text-md text-muted-foreground">
        Or, request for{" "}
        <Link href="/verify" className="underline hover:text-primary">
          a new verification.
        </Link>
      </p>
    </AuthForm>
  );
}
