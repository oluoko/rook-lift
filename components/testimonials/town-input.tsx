"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";

export default function TownInput({
  name,
  defaultValue = "",
}: {
  name: string;
  defaultValue?: string;
}) {
  const [value, setValue] = useState(defaultValue);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  const shouldFetch = open && value.trim().length >= 2;
  const visibleSuggestions = shouldFetch ? suggestions : [];

  useEffect(() => {
    if (!shouldFetch) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/towns?q=${encodeURIComponent(value)}`,
          { signal: controller.signal },
        );
        if (response.ok) setSuggestions(await response.json());
      } catch {
        if (!controller.signal.aborted) setSuggestions([]);
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [value, shouldFetch]);

  return (
    <div
      className="relative"
      onBlur={(event) =>
        !event.currentTarget.contains(event.relatedTarget) && setOpen(false)
      }
    >
      <Input
        name={name}
        value={value}
        maxLength={100}
        autoComplete="off"
        placeholder="Start typing your town"
        onChange={(event) => {
          const nextValue = event.target.value;
          setValue(nextValue);
          if (nextValue.trim().length < 2) {
            setSuggestions([]);
            setOpen(false);
          } else {
            setOpen(true);
          }
        }}
        onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      />
      {visibleSuggestions.length > 0 && (
        <ul className="absolute z-30 mt-1 w-full rounded-md border bg-popover p-1 shadow-md">
          {visibleSuggestions.map((suggestion) => (
            <li key={suggestion}>
              <button
                type="button"
                className="w-full rounded px-2 py-1.5 text-left text-sm hover:bg-muted focus:bg-muted"
                onClick={() => {
                  setValue(suggestion);
                  setSuggestions([]);
                  setOpen(false);
                }}
              >
                {suggestion}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
