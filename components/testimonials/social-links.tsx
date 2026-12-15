import { Globe } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import {
  PLATFORMS,
  parseSocials,
  type SocialPlatform,
} from "@/lib/testimonials/social";

const ICONS = {
  facebook: FaFacebook,
  instagram: FaInstagram,
  tiktok: FaTiktok,
  x: FaXTwitter,
  youtube: FaYoutube,
  linkedin: FaLinkedin,
  website: Globe,
};

export function SocialIcon({ platform }: { platform: SocialPlatform }) {
  const Icon = ICONS[platform];
  return <Icon className="size-4 shrink-0" aria-hidden />;
}

export function SocialLinks({ links, name }: { links: unknown; name: string }) {
  const safeLinks = parseSocials(links);
  if (safeLinks.length === 0) return null;

  return (
    <div className="flex flex-wrap justify-center gap-1.5">
      {safeLinks.map(({ platform, url }) => (
        <a
          key={platform}
          href={url}
          target="_blank"
          rel="noopener noreferrer nofollow ugc"
          aria-label={`${name} on ${PLATFORMS[platform].label}`}
          title={PLATFORMS[platform].label}
          className="flex size-9 items-center justify-center rounded-full border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <SocialIcon platform={platform} />
        </a>
      ))}
    </div>
  );
}
