import { Meta } from "@/components/meta";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import prisma from "@/lib/db";
import TestimonialForm from "@/components/testimonials/testimonial-form";

export const generateMetadata = () => {
  return Meta({
    title: "Testimonial",
    description: "Manage your testimonial.",
  });
};

export default async function TestimonialPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) return redirect("/login");

  const testimonial = await prisma.testimonial.findUnique({
    where: { userId: session.user.id },
  });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold">
          {testimonial ? "Edit Testimonial" : "Write a Testimonial"}
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          {testimonial
            ? "Update your existing testimonial below."
            : "Share your experience with us."}
        </p>
      </div>

      <TestimonialForm
        key={testimonial?.id ?? "new"}
        user={session.user}
        testimonial={testimonial}
      />
    </div>
  );
}
