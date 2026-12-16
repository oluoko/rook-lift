"use client";

import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface RailButtonProps {
  label: string;
  icon: LucideIcon;
  highlighted: boolean;
  onClick: () => void;
}

export function RailButton({
  label,
  icon: Icon,
  highlighted,
  onClick,
}: RailButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger>
        <Button
          variant="ghost"
          size="icon"
          aria-label={label}
          onClick={onClick}
          className={cn(
            "relative z-10 size-[var(--item)] rounded-full transition-colors duration-300 hover:bg-transparent dark:hover:bg-transparent",
            highlighted
              ? "text-primary hover:text-primary"
              : "text-primary-foreground/60 hover:text-primary-foreground/60",
          )}
        >
          <Icon
            className={cn(
              "size-[18px] transition-transform duration-300 ease-out motion-reduce:transition-none",
              highlighted && "translate-x-2",
            )}
            strokeWidth={1.75}
          />
        </Button>
      </TooltipTrigger>
      <TooltipContent side="right" sideOffset={highlighted ? 32 : 16}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
