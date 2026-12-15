"use client";

import LoadingDots from "@/components/loading-dots";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateUser } from "@/lib/auth-client";
import { getImageKey } from "@/lib/utils";
import { XIcon, ImagePlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { FormEvent, useRef, useState } from "react";
import { toast } from "sonner";
import axios from "axios";
import DeletingLoader from "@/components/deleting-loader";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useUploadThing } from "@/lib/uploadthing";
import ImageCropper from "@/components/image-cropper";

export default function UpdateUserForm({
  image,
  name,
}: {
  image: string;
  name: string;
}) {
  const [profileImage, setProfileImage] = useState(image);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [rawImageSrc, setRawImageSrc] = useState<string | null>(null);
  const [cropOpen, setCropOpen] = useState(false);
  const [pendingBlob, setPendingBlob] = useState<Blob | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const { startUpload, isUploading } = useUploadThing("profileImageRoute");

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (rawImageSrc) URL.revokeObjectURL(rawImageSrc);

    const objectUrl = URL.createObjectURL(file);
    setRawImageSrc(objectUrl);
    setCropOpen(true);

    e.target.value = "";
  }

  function handleCropComplete(blob: Blob, previewUrl: string) {
    setPendingBlob(blob);
    setProfileImage(previewUrl);
    setCropOpen(false);
  }

  function handleCropCancel() {
    setCropOpen(false);
    if (rawImageSrc) {
      URL.revokeObjectURL(rawImageSrc);
      setRawImageSrc(null);
    }
  }

  async function handleSubmit(evt: FormEvent<HTMLFormElement>) {
    evt.preventDefault();

    const formData = new FormData(evt.target as HTMLFormElement);
    const newName = String(formData.get("name") ?? "").trim();

    if (!newName && !pendingBlob && profileImage === image) {
      return toast.error("Please provide at least one field to update.");
    }

    setIsLoading(true);

    try {
      let uploadedImageUrl = profileImage;

      if (pendingBlob) {
        const file = new File([pendingBlob], "profile.webp", {
          type: "image/webp",
        });
        const uploaded = await startUpload([file]);
        if (!uploaded?.[0]?.url) {
          toast.error("Image upload failed. Please try again.");
          return;
        }
        uploadedImageUrl = uploaded[0].url;
      }

      await updateUser({
        ...(newName && { name: newName }),
        image: uploadedImageUrl,
        fetchOptions: {
          onSuccess: () => {
            toast.success("Profile updated successfully!");
            setPendingBlob(null);
            router.refresh();
          },
          onError: (ctx) => {
            toast.error(ctx.error.message);
          },
        },
      });
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDeleteImage(imageUrl: string) {
    if (
      !confirm(
        "Are you sure you want to delete your profile image? This action cannot be undone.",
      )
    )
      return;

    setIsDeleting(true);

    try {
      if (imageUrl.includes("utfs.io/f")) {
        await axios.post("/api/uploadthing/delete", {
          imageKey: getImageKey(imageUrl),
        });
      }
      setProfileImage("");
      setPendingBlob(null);
      toast.success("Image deleted successfully!");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="w-full space-y-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" type="text" name="name" defaultValue={name} />
        </div>

        <div className="flex flex-col gap-2">
          <Label>Profile Image</Label>

          {profileImage ? (
            <div className="flex items-end gap-4">
              <div className="relative size-25 shrink-0">
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full border-2 border-border"
                />
                <button
                  onClick={() => handleDeleteImage(profileImage)}
                  type="button"
                  className="absolute -top-1.5 -right-1.5 bg-red-500 p-1 rounded-full text-white cursor-pointer z-20"
                  title="Remove image"
                >
                  <XIcon className="size-3" />
                </button>
                {isDeleting && <DeletingLoader />}
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <ImagePlus className="size-4 mr-1.5" />
                Replace
              </Button>
            </div>
          ) : (
            /* Upload area */
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center justify-center gap-2 w-full h-32 rounded-xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-muted/50 transition-colors text-muted-foreground text-sm"
            >
              <ImagePlus className="size-6" />
              Click to upload a profile photo
            </button>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
            title="Upload profile image"
          />

          {pendingBlob && (
            <p className="text-xs text-muted-foreground">
              ✓ New photo ready — will upload on save
            </p>
          )}
        </div>

        <Button className="w-full mt-4" disabled={isLoading || isUploading}>
          {isUploading ? (
            <LoadingDots text="Uploading Photo" />
          ) : isLoading ? (
            <LoadingDots text="Updating Profile" />
          ) : (
            "Update Profile"
          )}
        </Button>
      </form>

      <Dialog
        open={cropOpen}
        onOpenChange={(open) => !open && handleCropCancel()}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Crop your photo</DialogTitle>
          </DialogHeader>
          {rawImageSrc && (
            <ImageCropper
              imageSrc={rawImageSrc}
              onComplete={handleCropComplete}
              onCancel={handleCropCancel}
              outputSize={400}
              quality={0.88}
            />
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
