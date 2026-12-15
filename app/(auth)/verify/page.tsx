import { Meta } from "@/components/meta";
import RequestLoginForm from "../_components/request-login-form";

export const generateMetadata = () => {
  return Meta({
    title: "Verify Account ",
    description: "Verify your Rook Lift account.",
  });
};

interface VerifyPageProps {
  searchParams: Promise<{ error: string }>;
}

export default async function VerifyPage({ searchParams }: VerifyPageProps) {
  const { error } = await searchParams;
  return <RequestLoginForm error={error} />;
}
