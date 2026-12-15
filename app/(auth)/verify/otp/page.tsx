import { Meta } from "@/components/meta";
import VerifyOTPForm from "../../_components/verify-otp-form";
import RequestOtpForm from "../../_components/request-otp-form";

export const generateMetadata = () => {
  return Meta({
    title: "OTP Verification",
    description: "Verify your OTP for Rook Lift account.",
  });
};

interface OTPPageProps {
  searchParams: Promise<{ email: string }>;
}

export default async function OTPPage({ searchParams }: OTPPageProps) {
  const { email } = await searchParams;

  if (!email) return <RequestOtpForm />;
  return <VerifyOTPForm email={email} />;
}
