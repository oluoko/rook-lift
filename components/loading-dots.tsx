"use client";

import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

interface LoadingDotsProps {
  text: string;
  className?: string;
  dotNumber?: number;
  spinner?: boolean;
}

export default function LoadingDots({
  text,
  className,
  dotNumber = 3,
  spinner = true,
}: LoadingDotsProps) {
  const [visibleDots, setVisibleDots] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleDots((prev) => (prev % dotNumber) + 1);
    }, 500);
    return () => clearInterval(interval);
  }, [dotNumber]);

  return (
    <span
      className={cn(`inline-block`, className, spinner && "flex items-center")}
    >
      {spinner && <Loader2 className="size-3 md:size-5 animate-spin mr-1" />}
      {text}
      {Array.from({ length: dotNumber }, (_, index) => (
        <span
          key={index}
          className={cn(
            "transition-opacity duration-300",
            index < visibleDots ? "opacity-100" : "opacity-0"
          )}
        >
          .
        </span>
      ))}
    </span>
  );
}
