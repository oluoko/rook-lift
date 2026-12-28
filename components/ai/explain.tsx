"use client";

import { useState, useTransition } from "react";
import { Sparkles } from "lucide-react";
import { explain, type ExplainRequest } from "@/actions/explain";
import { Button } from "@/components/ui/button";

export default function Explain({
  request,
  disabled,
}: {
  request: ExplainRequest;
  disabled?: boolean;
}) {
  const [answer, setAnswer] = useState<{ moves: string; text: string } | null>(
    null,
  );
  const [pending, startTransition] = useTransition();
  const moves = request.moves.join(" ");
  const text = answer?.moves === moves ? answer.text : null;

  const ask = () =>
    startTransition(async () => {
      const result = await explain(request);
      setAnswer({ moves, text: result.text ?? result.error ?? "" });
    });

  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        variant="outline"
        disabled={disabled || pending || !moves}
        onClick={ask}
      >
        <Sparkles />
        {pending ? "Thinking…" : "Explain this move"}
      </Button>
      {text && (
        <div
          aria-live="polite"
          className="rounded-lg border bg-card p-3 text-sm"
        >
          <p>{text}</p>
          <p className="pt-1 text-xs text-muted-foreground">
            Written by AI. It can be wrong.
          </p>
        </div>
      )}
    </div>
  );
}
