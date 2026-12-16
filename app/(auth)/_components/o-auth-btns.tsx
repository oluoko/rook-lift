"use client";

import { Button } from "@/components/ui/button";
import GoogleImage from "@/public/assets/google.png";
import FacebookImage from "@/public/assets/facebook.png";
import Image from "next/image";
import { useState } from "react";
import LoadingDots from "@/components/loading-dots";
import { signIn } from "@/lib/auth-client";
import { toast } from "sonner";

const providers = [
  { id: "google", label: "Google", image: GoogleImage },
  // { id: "facebook", label: "Facebook", image: FacebookImage },
] as const;

type ProviderId = (typeof providers)[number]["id"];

export default function OAuthBtns({ signUp = false }: { signUp?: boolean }) {
  const [loadingProvider, setLoadingProvider] = useState<ProviderId | null>(
    null,
  );

  const action = signUp ? "up" : "in";

  async function handleClick(provider: ProviderId, label: string) {
    await signIn.social({
      provider,
      callbackURL: "/",
      errorCallbackURL: "/login/error",
      fetchOptions: {
        onRequest: () => {
          setLoadingProvider(provider);
        },
        onResponse: () => {
          setLoadingProvider(null);
        },
        onError: (ctx) => {
          toast.error(
            ctx.error.message ??
              `An error occurred during sign ${action} with ${label}. Please try again.`,
          );
        },
      },
    });
  }

  return (
    <div className="flex flex-col gap-3">
      {providers.map(({ id, label, image }) => {
        const isLoading = loadingProvider === id;

        return (
          <Button
            key={id}
            onClick={() => handleClick(id, label)}
            disabled={loadingProvider !== null}
            className="w-min-max bg-foreground text-background"
          >
            <Image
              src={image}
              alt={`${label} Logo`}
              className="size-4.5 unselectable"
            />
            {isLoading ? (
              <LoadingDots text={`Signing ${action}`} spinner={false} />
            ) : (
              `Sign ${action} with ${label}`
            )}
          </Button>
        );
      })}
    </div>
  );
}
