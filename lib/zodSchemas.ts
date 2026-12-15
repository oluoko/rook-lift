import { z } from "zod";
import {
  MAX_LINKS,
  PLATFORMS,
  SOCIAL_PLATFORMS,
  normalizeSocialUrl,
  type SocialLink,
} from "@/lib/testimonials/social";
import { normalizePhone } from "@/lib/utils";

export const statusEnum = ["active", "inactive", "draft"] as const;

const linkList = z
  .array(
    z.object({ platform: z.enum(SOCIAL_PLATFORMS), url: z.string().max(300) }),
  )
  .max(MAX_LINKS);

const socials = z
  .string()
  .optional()
  .transform((raw, ctx): SocialLink[] => {
    const fail = (message: string) => {
      ctx.addIssue({ code: "custom", message });
      return z.NEVER;
    };

    let json: unknown;
    try {
      json = JSON.parse(raw || "[]");
    } catch {
      return fail("Your links could not be read");
    }

    const parsed = linkList.safeParse(json);
    if (!parsed.success) return fail(`Add up to ${MAX_LINKS} links`);

    const links: SocialLink[] = [];
    for (const { platform, url } of parsed.data) {
      if (!url.trim()) continue;
      const normalized = normalizeSocialUrl(platform, url);
      if (!normalized)
        return fail(
          `That ${PLATFORMS[platform].label} link doesn't look right`,
        );
      if (links.some((link) => link.platform === platform))
        return fail("Add each platform only once");
      links.push({ platform, url: normalized });
    }
    return links;
  });

export const testimonialSchema = z.object({
  authorName: z
    .string({ message: "Name is required" })
    .trim()
    .min(2, "Name is too short")
    .max(80),
  authorTitle: z.string().trim().max(80).optional(),
  content: z
    .string({ message: "Tell us about your experience" })
    .trim()
    .min(20, "Write at least 20 characters")
    .max(400),
  rating: z.coerce.number().int().min(1, "Choose a star rating").max(5),
  town: z.string().trim().max(100).optional(),
  authorImage: z.string().url().startsWith("https://").optional(),
  socials,
});

export const dbConstantsSchema = z.object({
  key: z.string().min(1, { message: "Key is required" }),
  value: z.string().min(1, { message: "Value is required" }),
  description: z.string().optional(),
});

export const phoneSchema = z
  .string()
  .trim()
  .transform((value, ctx) => {
    const phone = normalizePhone(value);
    if (!phone) {
      ctx.addIssue({ code: "custom", message: "Enter a valid phone number" });
      return z.NEVER;
    }
    return phone;
  });
