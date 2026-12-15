"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SocialIcon } from "@/components/testimonials/social-links";
import {
  MAX_LINKS,
  PLATFORMS,
  SOCIAL_PLATFORMS,
  type SocialLink,
  type SocialPlatform,
} from "@/lib/testimonials/social";

export default function SocialLinksInput({
  name,
  defaultValue = [],
}: {
  name: string;
  defaultValue?: SocialLink[];
}) {
  const [links, setLinks] = useState<SocialLink[]>(defaultValue);
  const free = SOCIAL_PLATFORMS.filter(
    (platform) => !links.some((link) => link.platform === platform),
  );

  const update = (index: number, patch: Partial<SocialLink>) =>
    setLinks((current) =>
      current.map((link, position) =>
        position === index ? { ...link, ...patch } : link,
      ),
    );

  return (
    <div className="flex flex-col gap-2">
      <input type="hidden" name={name} value={JSON.stringify(links)} />
      {links.map((link, index) => (
        <div key={link.platform} className="flex items-center gap-2">
          <SocialIcon platform={link.platform} />
          <select
            aria-label="Platform"
            className="h-9 rounded-md border bg-background px-2 text-sm"
            value={link.platform}
            onChange={(event) =>
              update(index, { platform: event.target.value as SocialPlatform })
            }
          >
            {[link.platform, ...free].map((platform) => (
              <option key={platform} value={platform}>
                {PLATFORMS[platform].label}
              </option>
            ))}
          </select>
          <Input
            inputMode="url"
            autoCapitalize="off"
            aria-label={`${PLATFORMS[link.platform].label} link`}
            placeholder={PLATFORMS[link.platform].placeholder}
            value={link.url}
            onChange={(event) => update(index, { url: event.target.value })}
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label="Remove link"
            onClick={() =>
              setLinks((current) =>
                current.filter((_, position) => position !== index),
              )
            }
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      ))}
      {links.length < MAX_LINKS && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="self-start"
          onClick={() =>
            setLinks((current) => [...current, { platform: free[0], url: "" }])
          }
        >
          <Plus className="size-4 mr-1.5" /> Add a link
        </Button>
      )}
    </div>
  );
}
