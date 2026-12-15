"use client";

import { useState } from "react";
import { StarFilledIcon, StarIcon } from "@radix-ui/react-icons";

export default function StarInput({ name, defaultValue = 0 }: { name: string; defaultValue?: number }) {
  const [rating, setRating] = useState(defaultValue);
  const [hover, setHover] = useState(0);
  const shown = hover || rating;

  return (
    <div className="flex flex-col gap-1">
      <input type="hidden" name={name} value={rating} />
      <div className="flex gap-1" role="radiogroup" aria-label="Your rating" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((star) => {
          const Icon = star <= shown ? StarFilledIcon : StarIcon;
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={rating === star}
              aria-label={`${star} star${star === 1 ? "" : "s"}`}
              className="rounded p-1 focus-visible:ring-2 focus-visible:ring-yellow-400"
              onMouseEnter={() => setHover(star)}
              onClick={() => setRating(star)}
            >
              <Icon className={star <= shown ? "size-5 text-yellow-500" : "size-5 text-muted-foreground"} />
            </button>
          );
        })}
      </div>
      {rating > 0 && <p className="text-sm text-muted-foreground">{rating} out of 5 stars</p>}
    </div>
  );
}
