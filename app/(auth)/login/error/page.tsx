import BackButton from "@/components/back-button";
import { Meta } from "@/components/meta";

export const generateMetadata = () => {
  return Meta({
    title: "Login Error",
    description: "Error occurred during login.",
  });
};

interface ErrorPageProps {
  searchParams: Promise<{ error: string }>;
}

export default async function ErrorPage({ searchParams }: ErrorPageProps) {
  const { error } = await searchParams;

  return (
    <div className="flex flex-col items-center justify-center">
      <BackButton url="/login" small />
      <h2 className="text-3xl font-bold">Login Error</h2>
      <p className="text-red-600 dark:text-red-500">
        {error === "account_not_linked"
          ? "This account is already linked to another sign-in method."
          : "Oops! Something went wrong. Please try again later."}
      </p>
    </div>
  );
}
