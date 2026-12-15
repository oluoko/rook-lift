export const SOCIAL_PLATFORMS = ["facebook", "instagram", "tiktok", "x", "youtube", "linkedin", "website"] as const;

export type SocialPlatform = (typeof SOCIAL_PLATFORMS)[number];

export type SocialLink = { platform: SocialPlatform; url: string };

export const MAX_LINKS = 5;

export const PLATFORMS: Record<SocialPlatform, { label: string; placeholder: string; hosts: string[] }> = {
  facebook: { label: "Facebook", placeholder: "facebook.com/yourname", hosts: ["facebook.com", "fb.com"] },
  instagram: { label: "Instagram", placeholder: "instagram.com/yourname", hosts: ["instagram.com"] },
  tiktok: { label: "TikTok", placeholder: "tiktok.com/@yourname", hosts: ["tiktok.com"] },
  x: { label: "X", placeholder: "x.com/yourname", hosts: ["x.com", "twitter.com"] },
  youtube: { label: "YouTube", placeholder: "youtube.com/@yourchannel", hosts: ["youtube.com", "youtu.be"] },
  linkedin: { label: "LinkedIn", placeholder: "linkedin.com/in/yourname", hosts: ["linkedin.com"] },
  website: { label: "Website", placeholder: "yourwebsite.com", hosts: [] },
};

export function normalizeSocialUrl(platform: SocialPlatform, input: string): string | null {
  const trimmed = input.trim();
  const withProtocol = /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;

  let url: URL;
  try {
    url = new URL(withProtocol);
  } catch {
    return null;
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  if (url.username || url.password || !url.hostname.includes(".")) return null;

  const { hosts } = PLATFORMS[platform];
  const onPlatform = hosts.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`));
  if (hosts.length > 0 && (!onPlatform || url.pathname === "/")) return null;

  url.protocol = "https:";
  return url.toString();
}

export function parseSocials(value: unknown): SocialLink[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || !SOCIAL_PLATFORMS.includes(item.platform) || typeof item.url !== "string") return [];
    const url = normalizeSocialUrl(item.platform, item.url);
    return url ? [{ platform: item.platform as SocialPlatform, url }] : [];
  });
}
