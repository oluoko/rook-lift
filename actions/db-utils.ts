"use server";

import { redirect } from "next/navigation";
import { parseWithZod } from "@conform-to/zod/v4";
import { dbConstantsSchema } from "@/lib/zodSchemas";
import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";
import { getSelf } from "./users";

export async function createConstant(prevState: unknown, formData: FormData) {
  const self = await getSelf();
  if (!self) return redirect("/login");

  const isAdmin = self.role === "ADMIN" || self.role === "SUPERADMIN";

  if (!isAdmin) return redirect("/login");

  const submission = parseWithZod(formData, {
    schema: dbConstantsSchema,
  });

  if (submission.status !== "success") return submission.reply();

  await prisma.dBConstants.create({
    data: {
      key: submission.value.key,
      value: submission.value.value,
      description: submission.value.description,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/");
}

export async function editConstant(prevState: unknown, formData: FormData) {
  const self = await getSelf();
  if (!self) return redirect("/login");

  const isAdmin = self.role === "ADMIN" || self.role === "SUPERADMIN";

  if (!isAdmin) return redirect("/login");

  const submission = parseWithZod(formData, {
    schema: dbConstantsSchema,
  });

  if (submission.status !== "success") return submission.reply();

  const constantId = formData.get("constantId") as string;

  await prisma.dBConstants.update({
    where: { id: constantId },
    data: {
      key: submission.value.key,
      value: submission.value.value,
      description: submission.value.description,
    },
  });

  revalidatePath("/admin");
  revalidatePath("/");
}

export async function deleteConstant(constantId: string) {
  const self = await getSelf();
  if (!self) return redirect("/login");

  const isAdmin = self.role === "ADMIN" || self.role === "SUPERADMIN";
  if (!isAdmin) return redirect("/login");

  await prisma.dBConstants.delete({
    where: { id: constantId },
  });

  revalidatePath("/admin");
  revalidatePath("/");
}

export const getWhatsappNumber = async () => {
  const whatsappConstant = await prisma.dBConstants.findUnique({
    where: { key: "whatsapp_number" },
  });

  const whatsappNumber = whatsappConstant?.value ?? "";

  return whatsappNumber;
};
