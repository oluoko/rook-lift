import { cn } from "@/lib/utils";

interface HoverIndicatorProps {
  hoverIndex: number;
  isHovering: boolean;
  activeIndex: number;
}

export function HoverIndicator({
  hoverIndex,
  isHovering,
  activeIndex,
}: HoverIndicatorProps) {
  const hasActive = activeIndex >= 0;
  const position = isHovering || !hasActive ? hoverIndex : activeIndex;
  const isUnderActive = hasActive && position === activeIndex;
  const visible = isHovering || hasActive;

  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-0 left-0 size-[var(--item)] rounded-full bg-secondary",
        "transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none",
        visible ? "opacity-100" : "opacity-0",
      )}
      style={{
        transform: `translate(${isUnderActive ? "0.5rem" : "0px"}, calc(${position} * (var(--item) + var(--gap))))`,
      }}
    />
  );
}
