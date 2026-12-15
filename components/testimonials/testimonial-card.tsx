import { Testimonial } from "@/lib/prisma/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NotebookPen } from "lucide-react";

export default function TestimonialsCard({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const activeTestimonials = testimonials.filter(
    (testimonial) => testimonial.status === "active",
  );
  const inactiveTestimonials = testimonials.filter(
    (testimonial) => testimonial.status === "inactive",
  );
  const draftTestimonials = testimonials.filter(
    (testimonial) => testimonial.status === "draft",
  );
  const averageRating =
    testimonials.reduce((acc, curr) => acc + (curr.rating || 0), 0) /
    (testimonials.length || 1);
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Testimonials
        </CardTitle>
        <NotebookPen className="size-4 md:size-6 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground flex justify-between items-center">
          <span>{testimonials.length}</span>
          <Badge variant="secondary" className="text-xs">
            {averageRating.toFixed(2)} avg
          </Badge>
        </div>
        <div className="flex items-center space-x-2 mt-2">
          <Badge variant="default" className="text-xs">
            {activeTestimonials.length} Active
          </Badge>
          <Badge variant="outline" className="text-xs">
            {inactiveTestimonials.length} Inactive
          </Badge>
          <Badge variant="secondary" className="text-xs">
            {draftTestimonials.length} Draft
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
