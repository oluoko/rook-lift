"use server";

import { auth } from "@/lib/auth";
import prisma from "@/lib/db";
import { headers } from "next/headers";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { revalidatePath } from "next/cache";
import { UserRole } from "@/lib/prisma/client";
import axios from "axios";
import { getImageKey } from "@/lib/utils";
import { env } from "@/env";

export async function getAllUsers() {
  return await prisma.user.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getSelf() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user?.id) {
      throw new Error("Unauthorized");
    }

    const self = await prisma.user.findUnique({
      where: {
        id: session.user.id,
      },
    });

    return self;
  } catch (error) {
    console.error("Error getting user session:", error);
    return null;
  }
}

export async function getSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  return session;
}

export async function getUserById(userId: string) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  return user;
}

export async function isAdminUser() {
  const self = await getSelf();
  if (!self) return false;
  return self.role === UserRole.ADMIN || self.role === UserRole.SUPERADMIN;
}

export async function isSuperAdminUser() {
  const self = await getSelf();
  if (!self) return false;
  return self.role === UserRole.SUPERADMIN;
}

export async function deleteUser({ userId }: { userId: string }) {
  const session = await getSession();

  if (!session) throw new Error("Unauthorized");

  const isSuperAdmin = await isSuperAdminUser();
  const isAdmin = await isAdminUser();

  if (!isSuperAdmin && !isAdmin) {
    throw new Error("FORBIDDEN");
  }

  const userToDelete = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!userToDelete) throw new Error("User not found");

  const targetUserRole = userToDelete.role as UserRole;

  const canDelete =
    (isSuperAdmin && targetUserRole !== UserRole.SUPERADMIN) ||
    (isAdmin && targetUserRole === UserRole.USER);

  if (!canDelete) {
    throw new Error("Insufficient permissions to delete this user");
  }

  if (session.user.id === userId) {
    throw new Error("Cannot delete your own account through this method");
  }

  try {
    if (userToDelete.image && userToDelete.image.includes("utfs.io/f")) {
      await axios.post(`${env.NEXT_PUBLIC_APP_URL}/api/uploadthing/delete`, {
        imageKey: getImageKey(userToDelete.image),
      });
    }

    await prisma.user.delete({
      where: {
        id: userId,

        role: isSuperAdmin
          ? { in: [UserRole.ADMIN, UserRole.USER] }
          : UserRole.USER,
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/users");

    return { error: null };
  } catch (err) {
    if (isRedirectError(err)) {
      throw err;
    }
    if (err instanceof Error) {
      return { error: err.message };
    }

    return { error: "Internal Server Error" };
  }
}

export async function deleteOwnAccount({ userId }: { userId: string }) {
  const headersList = await headers();
  const session = await getSession();

  if (!session) throw new Error("Unauthorized");

  if (session.user.id !== userId) throw new Error("FORBIDDEN");

  const accountToDelete = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!accountToDelete) throw new Error("User not found");

  if (accountToDelete.image && accountToDelete.image.includes("utfs.io/f")) {
    await axios.post(`${env.NEXT_PUBLIC_APP_URL}/api/uploadthing/delete`, {
      imageKey: getImageKey(accountToDelete.image),
    });
  }

  try {
    await prisma.user.delete({
      where: {
        id: userId,
      },
    });

    await auth.api.signOut({
      headers: headersList,
    });

    revalidatePath("/admin");
    revalidatePath("/admin/users");
    revalidatePath("/");
  } catch (err) {
    if (isRedirectError(err)) {
      throw err;
    }
    if (err instanceof Error) {
      return { error: err.message };
    }

    return { error: "Internal Server Error" };
  }
}
