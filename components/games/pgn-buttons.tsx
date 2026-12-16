"use client";

import { Copy, Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export default function PgnButtons({
  pgn,
  name,
}: {
  pgn: string;
  name: string;
}) {
  const copy = () =>
    navigator.clipboard
      .writeText(pgn)
      .then(() => toast.success("PGN copied"))
      .catch(() => toast.error("Couldn't copy the PGN"));

  const download = () => {
    const url = URL.createObjectURL(new Blob([pgn]));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${name}.pgn`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex gap-2">
      <Button variant="outline" aria-label="Copy PGN" onClick={copy}>
        <Copy />
      </Button>
      <Button variant="outline" aria-label="Download PGN" onClick={download}>
        <Download />
      </Button>
    </div>
  );
}
