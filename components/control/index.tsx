import { ReactNode } from "react";

export default function Control({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-[30vh] w-full flex-col gap-2 rounded-xl border border-primary/30 bg-card p-3 text-center shadow-lg md:h-[95vh] md:w-1/3">
      {children}
    </div>
  );
}
