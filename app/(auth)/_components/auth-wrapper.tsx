"use client";

import BackButton from "@/components/back-button";
import authImage from "@/public/Concepts/concept 1.png";
import bLogo from "@/public/pieces/nightrd-b.svg";
import wLogo from "@/public/pieces/nightrd-w.svg";
import { ThemeToggle } from "@/components/ui/theme-toggle";

import { ReactNode, useState, useEffect, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const emptySubscribe = () => () => {};

export default function AuthWrapper({ children }: { children: ReactNode }) {
  const { resolvedTheme } = useTheme();
  const [showLogoBG, setShowLogoBG] = useState(true);

  // Hydration check without triggering cascading renders
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  // Alternating background effect
  useEffect(() => {
    const interval = setInterval(() => {
      setShowLogoBG((prev) => !prev);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  if (!mounted) {
    return null;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <div className="relative flex h-screen w-full overflow-hidden">
      <BackButton small variant="outline" />

      <div className="absolute top-4 right-4 z-20">
        <ThemeToggle />
      </div>

      {/* Large screen background - alternating */}
      <div className="absolute inset-0 z-0 hidden md:block opacity-20">
        <img
          src={showLogoBG ? (isDark ? bLogo.src : wLogo.src) : authImage.src}
          alt="Background"
          className="object-cover w-full h-full transition-opacity duration-1000"
          key={`${showLogoBG ? "logo" : "auth"}-${isDark ? "dark" : "light"}`}
        />
      </div>

      {/* Small screen background - alternating */}
      <div className="absolute inset-0 z-0 block md:hidden opacity-20">
        <img
          src={showLogoBG ? (isDark ? bLogo.src : wLogo.src) : authImage.src}
          alt="Mobile Background"
          className="object-cover w-full h-full transition-opacity duration-1000"
          key={`${showLogoBG ? "logo-mobile" : "auth-mobile"}-${
            isDark ? "dark" : "light"
          }`}
        />
      </div>

      <div className="absolute inset-0 z-5 bg-gradient-to-br from-background/35 via-background/30 to-secondary/35 dark:to-secondary/35" />

      <div className="relative z-10 flex h-full w-full">
        <div className="flex min-h-screen w-full items-center">
          <div className="absolute top-[50%] left-1/2 md:left-[25%] w-[90vw] md:w-[35vw] -translate-x-1/2 -translate-y-1/2 flex flex-col item-center overflow-y-scroll overflow-x-hidden">
            <div className="p-6 md:p-8 my-4 border rounded-lg bg-card flex flex-col gap-2 md:gap-4">
              {children}
            </div>
          </div>

          <div className="absolute hidden w-1/3 -translate-x-1/2 -translate-y-1/2 flex-col md:flex gap-6 md:top-[30%] md:left-[65%]">
            <img
              src={isDark ? wLogo.src : bLogo.src}
              alt="Rook Lift Logo"
              className="w-full h-auto transition-opacity duration-300"
              key={`logo-${isDark ? "dark" : "light"}`}
            />
            <div className="text-2xl">
              Improve your chess game with Rook Lift. Practice tactics, master
              openings, and track your progress one move at a time.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
