import { StarFilledIcon, StarIcon } from "@radix-ui/react-icons";

export function StarRating({ rating }: { rating: number }) {
  const stars = [];
  const totalStars = 5;

  // Ensure rating is between 0 and 5
  const clampedRating = Math.max(0, Math.min(totalStars, rating));

  for (let i = 1; i <= totalStars; i++) {
    const isFilled = i <= clampedRating;
    stars.push(
      <span key={i}>
        {isFilled ? (
          <StarFilledIcon className="size-4 text-yellow-500" />
        ) : (
          <StarIcon className="size-4 text-muted-foreground" />
        )}
      </span>,
    );
  }

  return <div className="flex items-center gap-1">{stars}</div>;
}
