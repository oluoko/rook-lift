import { Sparkles } from "lucide-react";

export default function CoachCard({
  title,
  text,
}: {
  title: string;
  text?: string | null;
}) {
  return (
    <div aria-live="polite" className="rounded-xl border bg-card p-3 text-sm">
      <p className="flex items-center gap-2 font-semibold">
        <Sparkles className="size-4" />
        {title}
      </p>
      <p className="pt-1">{text ?? "Looking at the position…"}</p>
      <p className="pt-1 text-xs text-muted-foreground">
        Written by AI from Stockfish&apos;s findings. It can be wrong.
      </p>
    </div>
  );
}
