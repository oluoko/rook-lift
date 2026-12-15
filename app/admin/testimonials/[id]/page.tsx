import NotFound from "@/app/not-found";
import { Meta } from "@/components/meta";
import { StarRating } from "@/components/star-rating";
import TestimonialsActions from "@/components/testimonials/testimonials-actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import prisma from "@/lib/db";
import { getFirstName } from "@/lib/utils";

interface TestimonialPageProps {
  params: Promise<{
    id: string;
  }>;
}

export const generateMetadata = async ({ params }: TestimonialPageProps) => {
  const { id } = await params;

  const testimonial = await prisma.testimonial.findUnique({
    where: {
      id,
    },
    select: {
      authorName: true,
    },
  });

  if (!testimonial) {
    return Meta({
      title: "Testimonial Not Found - Admin",
      description: "Manage the application's testimonials for Rook Lift.",
    });
  }
  return Meta({
    title: `${getFirstName(testimonial.authorName)}'s Testimonial - Admin`,
    description: "Manage the application's testimonials for Rook Lift.",
  });
};

export default async function TestimonialPage({
  params,
}: TestimonialPageProps) {
  const { id } = await params;
  const testimonial = await prisma.testimonial.findUnique({
    where: {
      id,
    },
  });

  if (!testimonial) return <NotFound />;

  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-2 gap-2">
        <div className="flex flex-col gap-2">
          <Label>Author Name</Label>
          <Input type="text" disabled defaultValue={testimonial.authorName} />
        </div>
        <div className="flex flex-col gap-2">
          <Label>Author Title</Label>
          <Input
            type="text"
            disabled
            defaultValue={testimonial.authorTitle || "Rook Lift patron"}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label>Content</Label>
        <Textarea
          disabled
          className="min-h-[80px]"
          defaultValue={testimonial.content}
        />
      </div>
      <div className="flex gap-2 md:gap-4">
        <div className="flex flex-col gap-2">
          <Label>Image</Label>

          <img
            src={testimonial.authorImage || ""}
            alt="Banner Image"
            className="size-[70px] md:size-[100px] object-cover rounded-lg border"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label>Rating</Label>
          <StarRating rating={testimonial.rating || 0} />
          <p className="text-sm text-muted-foreground">
            {testimonial.rating} out of 5 stars
          </p>
        </div>
      </div>

      <TestimonialsActions testimonial={testimonial} />
    </div>
  );
}
