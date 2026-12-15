import { Meta } from "@/components/meta";
import RegisterForm from "../_components/register-form";

export const generateMetadata = () => {
  return Meta({
    title: "Register ",
    description: "Create a new account for Rook Lift.",
  });
};

export default function RegisterPage() {
  return <RegisterForm />;
}
