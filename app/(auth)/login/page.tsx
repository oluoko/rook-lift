import { Meta } from "@/components/meta";
import LoginForm from "../_components/login-form";

export const generateMetadata = () => {
  return Meta({
    title: "Login ",
    description: "Log in to your Rook Lift account.",
  });
};

export default async function LoginPage() {
  return <LoginForm />;
}
