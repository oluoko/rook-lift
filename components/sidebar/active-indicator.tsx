import { cn } from "@/lib/utils";

interface ActiveIndicatorProps {
  index: number;
}

export function ActiveIndicator({ index }: ActiveIndicatorProps) {
  const visible = index >= 0;
  const offset = Math.max(index, 0);

  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-0 left-2 z-10 size-[var(--item)] rounded-full bg-primary-foreground",
        "transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none",
        visible ? "opacity-100" : "opacity-0",
      )}
      style={{
        transform: `translateY(calc(${offset} * (var(--item) + var(--gap))))`,
      }}
    >
      <svg
        viewBox="0 0 14 64"
        className="absolute top-1/2 -right-3.5 h-16 w-3.5 -translate-y-1/2 fill-primary"
      >
        <path d="M0 0C0 11 14 14 14 32C14 50 0 53 0 64Z" />
      </svg>
    </span>
  );
}
