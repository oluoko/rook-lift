import LogoImage from "@/public/pieces/nightrd-w.svg";
import Link from "next/link";

type LogoSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";

interface LogoProps {
  className?: string;
  size?: LogoSize;
  small?: boolean;
}

export default function Logo({ className, size, small }: LogoProps) {
  return (
    <Link href="/">
      <div
        className={`${className} flex ${size === "xs" ? "size-8" : size === "sm" ? "size-10" : size === "md" ? "size-14" : size === "lg" ? "size-16" : size === "xl" ? "size-20" : size === "2xl" ? "size-24" : size === "3xl" ? "size-28" : "size-14"} shrink-0 items-center justify-center rounded-full bg-primary`}
      >
        <img src={LogoImage.src} alt="Logo" className="size-8 object-contain" />
      </div>
    </Link>
  );
}
