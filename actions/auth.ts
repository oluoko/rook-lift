"use server";

import { auth, ErrorCode } from "@/lib/auth";
import { APIError } from "better-auth/api";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function signUpWithEmail(formData: FormData) {
  const name = String(formData.get("name"));
  if (!name) return { error: "Please enter your name" };

  const email = String(formData.get("email"));
  if (!email) return { error: "Please enter your email" };

  const password = String(formData.get("password"));
  if (!password) return { error: "Please enter your password" };

  try {
    await auth.api.signUpEmail({
      body: {
        name,
        email,
        password,
      },
    });

    revalidatePath("/admin");
    return { error: null };
  } catch (err) {
    if (err instanceof APIError) {
      const errorCode = err.body
        ? (err.body.code as ErrorCode)
        : "ERROR_UNKNOWN";

      switch (errorCode) {
        case "USER_ALREADY_EXISTS":
          return {
            error: "Oops! The email is already taken. User already exists",
          };
        case "PASSWORD_TOO_SHORT":
          return {
            error: "Ooops! Password must be at least 8 characters long",
          };
        default:
          return { error: err.message };
      }
    }
  }
}

export async function signInWithEmail(formData: FormData) {
  const email = String(formData.get("email"));
  if (!email) return { error: "Please enter your email" };

  const password = String(formData.get("password"));
  if (!password) return { error: "Please enter your password" };

  try {
    await auth.api.signInEmail({
      headers: await headers(),
      body: {
        email,
        password,
      },
    });

    revalidatePath("/admin");
    return { error: null };
  } catch (err) {
    if (err instanceof APIError) {
      const errorCode = err.body
        ? (err.body.code as ErrorCode)
        : "ERROR_UNKNOWN";

      switch (errorCode) {
        case "EMAIL_NOT_VERIFIED":
          return redirect("/verify?error=email_not_verified");
        default:
          return { error: "Oops!  🙅🏿💻🚫 " + err.message };
      }
    }
    return { error: "Oooh!!  🤷🏾‍♂️💻🚫  Internal Server Error" };
  }
}

export async function setNewPassword(newPassword: string) {
  await auth.api.setPassword({
    body: {
      newPassword,
    },
    headers: await headers(),
  });
}
