"use client";

import ThemeToggle from "@/components/ui/them-toggle";
import { cn } from "@/lib/utils";

interface RailThemeToggleProps {
  highlighted: boolean;
}

export function RailThemeToggle({ highlighted }: RailThemeToggleProps) {
  return (
    <span
      className={cn(
        "relative z-10 flex transition-transform duration-300 ease-out motion-reduce:transition-none",
        highlighted && "translate-x-2",
      )}
    >
      <ThemeToggle
        className={cn(
          "size-[var(--item)] rounded-full border-0 bg-transparent shadow-none transition-colors duration-300 hover:bg-transparent dark:border-0 dark:bg-transparent dark:hover:bg-transparent",
          highlighted
            ? "text-primary hover:text-primary"
            : "text-primary-foreground/60 hover:text-primary-foreground/60",
        )}
      />
    </span>
  );
}
