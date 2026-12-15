import { ReactNode } from "react";
import AuthWrapper from "./_components/auth-wrapper";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <AuthWrapper>{children}</AuthWrapper>;
}
