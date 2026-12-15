"use client";

import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { ArrowLeft } from "lucide-react";

export default function BackButton({
  text = "Back",
  url,
  className,
  variant = "default",
  small,
  showText = true,
}: {
  text?: string;
  url?: string;
  className?: string;
  small?: boolean;
  variant?: "link" | "default" | "destructive" | "outline" | "secondary" | "ghost" | null | undefined;
  showText?: boolean;
}) {
  const isMobile = useIsMobile();
  if (!small && isMobile) small = true;
  return (
    <Button
      variant={variant}
      className={className ? className : "absolute left-4 top-4 z-40"}
      onClick={() =>
        url ? (window.location.href = url) : window.history.back()
      }
    >
      <ArrowLeft />
      {showText && !small && text}
    </Button>
  );
}
