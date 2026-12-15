import { cn } from "@/lib/utils";

export default function CustomLink({
  link,
  className,
  linkText,
}: {
  link: string;
  className?: string;
  linkText: string;
}) {
  return (
    <span
      onClick={() => (window.location.href = link)}
      className={cn("underline hover:text-primary cursor-pointer", className)}
    >
      {linkText}
    </span>
  );
}
