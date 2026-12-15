"use client";

import { signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useSignOut() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Logged out successfully!");
          router.push("/");
        },
        onError: (error) => {
          console.error("Logout error:", error);
          toast.error("Failed to log out. Please try again.");
        },
      },
    });
  };

  return handleLogout;
}
