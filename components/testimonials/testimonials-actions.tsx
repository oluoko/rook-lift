"use client";

import Confirmation from "@/components/confirmation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { normalizeName } from "@/lib/utils";
import { statusEnum } from "@/lib/zodSchemas";
import { Testimonial } from "@/lib/prisma/client";
import { useState } from "react";
import {
  updateUserTestimonialStatus,
  deleteUserTestimonial,
} from "@/actions/testimonials";
import { toast } from "sonner";
import LoadingDots from "@/components/loading-dots";

export default function TestimonialsActions({
  testimonial,
}: {
  testimonial: Testimonial;
}) {
  const [deletingTestimonial, setDeletingTestimonial] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(
    testimonial.status || "draft",
  );

  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  async function handleStatusUpdate() {
    if (selectedStatus === testimonial.status) {
      toast.info("Status is already set to this value.");
      return;
    }

    setIsUpdatingStatus(true);

    try {
      const result = await updateUserTestimonialStatus(
        testimonial.id,
        selectedStatus as "active" | "inactive" | "draft",
      );
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success(
        `Testimonial status updated to ${normalizeName(selectedStatus)}.`,
      );
    } catch (error) {
      toast.error("Failed to update testimonial status.");
      console.error("Status update error:", error);
    } finally {
      setIsUpdatingStatus(false);
    }
  }

  async function handleDeleteTestimonial() {
    setDeletingTestimonial(true);

    try {
      const result = await deleteUserTestimonial(testimonial.id);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      setShowConfirmation(false);
      toast.success("Review deleted successfully.");
    } catch (error) {
      toast.error("Failed to delete review.");
      console.error("Delete error:", error);
    } finally {
      setDeletingTestimonial(false);
    }
  }

  function handleClick() {
    setShowConfirmation(true);
  }

  function handleCancel() {
    setShowConfirmation(false);
  }

  return (
    <>
      <Card className="p-2 md:p-4 grid md:grid-cols-2 gap-2 md:gap-4 items-center mt-2 md:mt-6">
        <div className="grid md:flex gap-2">
          <div className="flex flex-col gap-2">
            <Label>Status:</Label>
            <Select
              value={selectedStatus}
              onValueChange={(value) =>
                setSelectedStatus(value as "active" | "inactive" | "draft")
              }
              disabled={isUpdatingStatus}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a testimonial status" />
              </SelectTrigger>
              <SelectContent>
                {statusEnum.map((status) => (
                  <SelectItem key={status} value={status}>
                    {normalizeName(status)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            onClick={handleStatusUpdate}
            disabled={isUpdatingStatus || selectedStatus === testimonial.status}
            className="self-end"
          >
            {isUpdatingStatus ? (
              <LoadingDots text="Updating Status" />
            ) : (
              "Update Status"
            )}
          </Button>
        </div>
        <Button
          variant="destructive"
          onClick={handleClick}
          disabled={deletingTestimonial}
        >
          {deletingTestimonial ? (
            <LoadingDots text="Deleting Review" />
          ) : (
            "Delete Review"
          )}
        </Button>
      </Card>
      <Confirmation
        open={showConfirmation}
        confirmText={testimonial.authorName}
        confirmDesc={`This will permanently delete the review for ${testimonial.authorName}. This action cannot be undone.`}
        onConfirm={handleDeleteTestimonial}
        onCancel={handleCancel}
        isLoading={deletingTestimonial}
        actionText="Delete Review"
        loadingText="Deleting Review"
      />
    </>
  );
}
