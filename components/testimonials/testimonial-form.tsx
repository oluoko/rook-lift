"use client";

import { useActionState, useState } from "react";
import { useForm } from "@conform-to/react";
import { parseWithZod } from "@conform-to/zod/v4";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import CustomTextarea from "@/components/custom-textarea";
import SubmitButton from "@/components/submit-button";
import Confirmation from "@/components/confirmation";
import ImageField from "@/components/testimonials/image-field";
import SocialLinksInput from "@/components/testimonials/social-links-input";
import StarInput from "@/components/testimonials/star-input";
import TownInput from "@/components/testimonials/town-input";
import { testimonialSchema } from "@/lib/zodSchemas";
import { parseSocials } from "@/lib/testimonials/social";
import {
  createTestimonial,
  deleteTestimonial,
  editTestimonial,
} from "@/actions/testimonials";
import type { Testimonial } from "@/lib/prisma/client";

const STATUS_COPY = {
  draft: "Waiting for review. It goes public once approved.",
  active: "Live. Saving changes sends it back for review.",
  inactive: "Currently hidden. Saving changes sends it back for review.",
};

type Props = {
  user: { name: string; image?: string | null };
  testimonial: Testimonial | null;
};

export default function TestimonialForm({ user, testimonial }: Props) {
  const [lastResult, formAction] = useActionState(
    testimonial ? editTestimonial : createTestimonial,
    undefined,
  );
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [form, fields] = useForm({
    lastResult,
    onValidate: ({ formData }) =>
      parseWithZod(formData, { schema: testimonialSchema }),
    shouldValidate: "onBlur",
    shouldRevalidate: "onInput",
  });

  async function handleDelete(id: string) {
    setDeleting(true);
    const result = await deleteTestimonial(id);
    if (result?.error) toast.error(result.error);
    setDeleting(false);
  }

  return (
    <div className="flex flex-col gap-2">
      {testimonial && (
        <p className="rounded-md border-l-4 border-primary bg-muted p-3 text-sm">
          {STATUS_COPY[testimonial.status ?? "draft"]}
        </p>
      )}
      <form
        id={form.id}
        onSubmit={form.onSubmit}
        action={formAction}
        noValidate
        className="flex flex-col gap-4"
      >
        {testimonial && (
          <input type="hidden" name="testimonialId" value={testimonial.id} />
        )}
        <p className="text-red-500">{form.errors}</p>

        <div className="grid gap-2 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label>Author Name</Label>
            <Input
              name={fields.authorName.name}
              defaultValue={testimonial?.authorName ?? user.name}
            />
            <p className="text-red-500">{fields.authorName.errors}</p>
          </div>
          <div className="flex flex-col gap-2">
            <Label>Author Title</Label>
            <Input
              name={fields.authorTitle.name}
              defaultValue={testimonial?.authorTitle ?? "Rook Lift Patron"}
            />
            <p className="text-red-500">{fields.authorTitle.errors}</p>
          </div>
        </div>

        <CustomTextarea
          name={fields.content.name}
          label="Content"
          placeholder="Write the testimonial content here..."
          maxLength={400}
          defaultValue={testimonial?.content}
          errorMessage={fields.content.errors?.[0]}
          showCounter
          progressBar
          counterPosition="bottom-right"
        />

        <div className="grid gap-2 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label>Rating</Label>
            <StarInput
              name={fields.rating.name}
              defaultValue={testimonial?.rating ?? 0}
            />
            <p className="text-red-500">{fields.rating.errors}</p>
          </div>
          <div className="flex flex-col gap-2">
            <Label>Town</Label>
            <TownInput
              name={fields.town.name}
              defaultValue={testimonial?.town ?? ""}
            />
            <p className="text-red-500">{fields.town.errors}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label>Your socials (optional)</Label>
          <SocialLinksInput
            name={fields.socials.name}
            defaultValue={parseSocials(testimonial?.socials)}
          />
          <p className="text-red-500">{fields.socials.errors}</p>
        </div>

        <div className="flex flex-col gap-2">
          <Label>Image</Label>
          <ImageField
            name={fields.authorImage.name}
            defaultValue={
              (testimonial ? testimonial.authorImage : user.image) ?? ""
            }
          />
          <p className="text-red-500">{fields.authorImage.errors}</p>
        </div>

        <SubmitButton
          text={testimonial ? "Update Testimonial" : "Create New Testimonial"}
          loadingText={
            testimonial ? "Updating Testimonial" : "Creating Testimonial"
          }
        />
      </form>
      {testimonial && (
        <>
          <Button
            type="button"
            variant="destructive"
            onClick={() => setConfirming(true)}
          >
            Delete Testimonial
          </Button>
          <Confirmation
            open={confirming}
            confirmText={testimonial.authorName}
            actionText="Delete Testimonial"
            loadingText="Deleting Testimonial"
            confirmDesc="Are you sure you want to delete this testimonial? This action cannot be undone."
            onCancel={() => setConfirming(false)}
            onConfirm={() => handleDelete(testimonial.id)}
            isLoading={deleting}
          />
        </>
      )}
    </div>
  );
}
