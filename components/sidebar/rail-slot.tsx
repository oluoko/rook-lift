import type { ReactNode } from "react";

interface RailSlotProps {
  id?: string;
  children: ReactNode;
}

export function RailSlot({ id, children }: RailSlotProps) {
  return (
    <li data-rail-id={id} className="py-[calc(var(--gap)_/_2)]">
      {children}
    </li>
  );
}
