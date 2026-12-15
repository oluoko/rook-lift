import { Meta } from "@/components/meta";
import prisma from "@/lib/db";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import BackButton from "@/components/back-button";
import { normalizeName, defaultProfileImage } from "@/lib/utils";
import Link from "next/link";

export const generateMetadata = () => {
  return Meta({
    title: "Testimonials - Admin",
    description: "Manage the application's testimonials for Rook Lift.",
  });
};

async function getData() {
  const data = await prisma.testimonial.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return data;
}

export default async function AdminTestimonialsPage() {
  const testimonials = await getData();
  return (
    <>
      <div className="flex justify-between items-center">
        <BackButton small className="mr-2" />
        <h3 className="text-2xl">Testimonials</h3>
      </div>
      <Card className="mt-3">
        <CardHeader>
          <CardTitle>Testimonials</CardTitle>
          <CardDescription>
            Manage the Rook Lift users' testimonials.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {testimonials.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Author Name</TableHead>
                  <TableHead>Author Title</TableHead>
                  <TableHead>Author Image</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-end">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {testimonials.map((testimonial) => (
                  <TableRow key={testimonial.id}>
                    <TableCell>{testimonial.authorName}</TableCell>
                    <TableCell>{testimonial.authorTitle}</TableCell>
                    <TableCell>
                      <img
                        src={
                          testimonial.authorImage ??
                          defaultProfileImage({ email: testimonial.authorName })
                        }
                        alt={
                          testimonial.authorName ?? "Testimonial Small Image"
                        }
                        className="rounded-lg object-cover size-16"
                      />
                    </TableCell>
                    <TableCell>{testimonial.rating} / 5 stars</TableCell>
                    <TableCell
                      className={`${
                        testimonial.status === "active"
                          ? "text-green-500"
                          : "text-red-500"
                      }`}
                    >
                      {normalizeName(testimonial.status || "draft")}
                    </TableCell>
                    <TableCell className="text-end">
                      <Link
                        href={`/admin/testimonials/${testimonial.id}`}
                        className={buttonVariants({
                          variant: "outline",
                          size: "sm",
                        })}
                      >
                        View
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="flex flex-col w-full items-center justify-center">
              <p className="text-xl font-bold">No Testimonials Created Yet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
