"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

type LogoSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";

interface LogoProps {
  className?: string;
  size?: LogoSize;
  small?: boolean;
}

const emptySubscribe = () => () => {};

export default function Logo({ className, size = "md", small }: LogoProps) {
  const { resolvedTheme } = useTheme();
  const isMobile = useIsMobile();

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!mounted) {
    return null;
  }

  // Size configuration map
  const sizeConfig: Record<
    LogoSize,
    { base: string; large: string; baseMobile: string; largeMobile: string }
  > = {
    xs: {
      base: "text-xs",
      large: "text-sm",
      baseMobile: "text-[10px]",
      largeMobile: "text-[12px]",
    },
    sm: {
      base: "text-sm",
      large: "text-md",
      baseMobile: "text-sm",
      largeMobile: "text-lg",
    },
    md: {
      base: "text-2xl",
      large: "text-3xl",
      baseMobile: "text-lg",
      largeMobile: "text-xl",
    },
    lg: {
      base: "text-3xl",
      large: "text-4xl",
      baseMobile: "text-2xl",
      largeMobile: "text-3xl",
    },
    xl: {
      base: "text-4xl",
      large: "text-5xl",
      baseMobile: "text-3xl",
      largeMobile: "text-4xl",
    },
    "2xl": {
      base: "text-5xl",
      large: "text-6xl",
      baseMobile: "text-4xl",
      largeMobile: "text-5xl",
    },
    "3xl": {
      base: "text-6xl",
      large: "text-7xl",
      baseMobile: "text-5xl",
      largeMobile: "text-6xl",
    },
  };

  const config = sizeConfig[size];
  const baseSize = isMobile ? config.baseMobile : config.base;
  const largeSize = isMobile ? config.largeMobile : config.large;
  const textColor = resolvedTheme === "dark" ? "text-white" : "text-black";

  return (
    <span className={`${className} inline-block align-middle tracking-tight`}>
      {small ? (
        <>
          <span className={`${textColor} ${baseSize} font-black`}>R</span>
          <span className={`font-black text-primary ${largeSize}`}>L</span>
        </>
      ) : (
        <>
          <span className={`${textColor} ${baseSize} font-black`}>Rook</span>
          <span className={`font-black text-primary ${largeSize}`}>Lift</span>
        </>
      )}
    </span>
  );
}
