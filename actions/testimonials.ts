"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { parseWithZod } from "@conform-to/zod/v4";
import { auth } from "@/lib/auth";
import prisma from "@/lib/db";

import { deleteUnusedImage } from "@/lib/testimonials/image";
import { testimonialSchema } from "@/lib/zodSchemas";

async function requireSession() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  return session;
}

async function isAdmin() {
  const { user } = await requireSession();
  return user.role === "ADMIN" || user.role === "SUPERADMIN";
}

function revalidateTestimonials() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/testimonials");
  revalidatePath("/testimonial");
}

export async function createTestimonial(
  prevState: unknown,
  formData: FormData,
) {
  const session = await requireSession();
  const submission = parseWithZod(formData, { schema: testimonialSchema });
  if (submission.status !== "success") return submission.reply();

  const existing = await prisma.testimonial.findUnique({
    where: { userId: session.user.id },
  });
  if (existing)
    return submission.reply({
      formErrors: ["You have already submitted a testimonial."],
    });

  const { authorImage, ...values } = submission.value;
  await prisma.testimonial.create({
    data: {
      ...values,
      authorImage: authorImage ?? null,
      status: "draft",
      userId: session.user.id,
    },
  });

  revalidateTestimonials();
  redirect("/testimonial");
}

export async function editTestimonial(prevState: unknown, formData: FormData) {
  const session = await requireSession();
  const submission = parseWithZod(formData, { schema: testimonialSchema });
  if (submission.status !== "success") return submission.reply();

  const where = {
    id: String(formData.get("testimonialId")),
    userId: session.user.id,
  };
  const existing = await prisma.testimonial.findUnique({ where });
  if (!existing)
    return submission.reply({ formErrors: ["Testimonial not found."] });

  const { authorImage, authorTitle, town, ...values } = submission.value;
  await prisma.testimonial.update({
    where,
    data: {
      ...values,
      authorTitle: authorTitle ?? null,
      town: town ?? null,
      authorImage: authorImage ?? null,
      status: "draft",
    },
  });

  if (existing.authorImage !== (authorImage ?? null))
    await deleteUnusedImage(existing.authorImage);

  revalidateTestimonials();
  redirect("/testimonial");
}

export async function deleteTestimonial(testimonialId: string) {
  const session = await requireSession();
  const where = { id: testimonialId, userId: session.user.id };

  const existing = await prisma.testimonial.findUnique({ where });
  if (!existing) return { error: "Testimonial not found." };

  await prisma.testimonial.delete({ where });
  await deleteUnusedImage(existing.authorImage);

  revalidateTestimonials();
  redirect("/testimonial");
}

export async function updateUserTestimonialStatus(
  testimonialId: string,
  status: "active" | "inactive" | "draft",
) {
  if (!(await isAdmin())) return { error: "You are not allowed to do that." };
  if (!["active", "inactive", "draft"].includes(status))
    return { error: "Unknown status." };

  await prisma.testimonial.update({
    where: { id: testimonialId },
    data: { status },
  });

  revalidateTestimonials();
  return { error: null };
}

export async function deleteUserTestimonial(testimonialId: string) {
  if (!(await isAdmin())) return { error: "You are not allowed to do that." };

  const existing = await prisma.testimonial.findUnique({
    where: { id: testimonialId },
  });
  if (!existing) return { error: "Testimonial not found." };

  await prisma.testimonial.delete({ where: { id: testimonialId } });
  await deleteUnusedImage(existing.authorImage);

  revalidateTestimonials();
  return { error: null };
}
