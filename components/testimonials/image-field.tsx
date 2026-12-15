"use client";

import { useRef, useState } from "react";
import { ImagePlus, XIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useUploadThing } from "@/lib/uploadthing";

export default function ImageField({ name, defaultValue = "" }: { name: string; defaultValue?: string }) {
  const [image, setImage] = useState(defaultValue);
  const inputRef = useRef<HTMLInputElement>(null);
  const { startUpload, isUploading } = useUploadThing("authorImageRoute", {
    onUploadError: (error) => {
      toast.error(error.message);
    },
  });

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const uploaded = await startUpload([file]);
    if (uploaded?.[0]) setImage(uploaded[0].ufsUrl);
  }

  return (
    <div className="flex items-end gap-4">
      <input type="hidden" name={name} value={image} />
      {image && (
        <div className="relative size-20 shrink-0">
          <img src={image} alt="Your photo" className="size-full rounded-full border-2 object-cover" />
          <button
            type="button"
            aria-label="Remove photo"
            className="absolute -top-1.5 -right-1.5 rounded-full bg-red-500 p-1 text-white"
            onClick={() => setImage("")}
          >
            <XIcon className="size-3" />
          </button>
        </div>
      )}
      <Button type="button" variant="outline" size="sm" disabled={isUploading} onClick={() => inputRef.current?.click()}>
        <ImagePlus className="size-4 mr-1.5" />
        {isUploading ? "Uploading..." : image ? "Replace" : "Upload a photo"}
      </Button>
      <input ref={inputRef} type="file" accept="image/*" className="hidden" title="Upload photo" onChange={handleFileChange} />
    </div>
  );
}
