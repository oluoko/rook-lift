import { betterAuth, type BetterAuthOptions } from "better-auth";
import prisma from "@/lib/db";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { argon2 } from "@/lib/argon2";
import { nextCookies } from "better-auth/next-js";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { getValidDomains, normalizeName } from "@/lib/utils";
import { UserRole } from "@/lib/prisma/client";
import { admin as adminPlugin, magicLink, emailOTP } from "better-auth/plugins";
import { ac, roles } from "@/lib/permissions";
import { sendAuthEmail, sendAuthEmailOtp } from "@/lib/email/auth";
import { env } from "@/env";

const options = {
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  socialProviders: {
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_SECRET,
    },
  },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    autoSignIn: false,
    password: {
      hash: argon2.hashPassword,
      verify: ({ password, hash }) => argon2.verifyPassword(password, hash),
    },
    requireEmailVerification: true,
    resetPasswordTokenExpiresIn: 60 * 10,
    sendResetPassword: async ({ user, url }) => {
      await sendAuthEmail({
        to: user.email,
        subject: "Reset Your Password",
        meta: {
          description:
            "You requested a password reset. Click the link below to reset your password. The link will expire in 10 minutes. If you did not request this, please ignore this email.",
          link: `${url}?userId=${encodeURIComponent(user.id)}`,
        },
      });
    },
  },
  emailVerification: {
    sendOnSignUp: true,
    expiresIn: 60 * 10,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      const link = new URL(url);
      link.searchParams.set("callbackURL", "/verify");
      await sendAuthEmail({
        to: user.email,
        subject: "Verify Your Email Address",
        meta: {
          description:
            "Please verify your email by clicking the link below. The link will expire in 10 minutes.",
          link: String(link),
        },
      });
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-up/email") {
        const email = String(ctx.body.email);
        const domain = email.split("@")[1].toLowerCase();

        if (!getValidDomains().includes(domain)) {
          throw new APIError("BAD_REQUEST", {
            message: "Invalid domain. Please use a valid email.",
          });
        }

        return {
          context: {
            ...ctx,
            body: { ...ctx.body, name: normalizeName(ctx.body.name) },
          },
        };
      }

      if (ctx.path === "/sign-in/magic-link") {
        return {
          context: {
            ...ctx,
            body: { ...ctx.body, name: normalizeName(ctx.body.name) },
          },
        };
      }

      if (ctx.path === "/update-user") {
        return {
          context: {
            ...ctx,
            body: { ...ctx.body, name: normalizeName(ctx.body.name) },
          },
        };
      }
    }),
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const ADMIN_EMAILS = env.ADMIN_EMAILS?.split(";") ?? [];
          const SUPER_ADMIN_EMAILS = env.SUPER_ADMIN_EMAILS?.split(";") ?? [];

          if (SUPER_ADMIN_EMAILS.includes(user.email)) {
            return { data: { ...user, role: UserRole.SUPERADMIN } };
          } else if (ADMIN_EMAILS.includes(user.email)) {
            return { data: { ...user, role: UserRole.ADMIN } };
          }

          return { data: user };
        },
      },
    },
  },
  user: {
    additionalFields: {
      role: {
        type: ["USER", "ADMIN", "SUPERADMIN"] as Array<UserRole>,
        input: false,
      },
    },
  },
  session: {
    expiresIn: 30 * 24 * 60 * 60,
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },
  account: {
    accountLinking: {
      enabled: true,
    },
  },
  advanced: {
    database: {
      generateId: false,
    },
  },
  plugins: [
    nextCookies(),
    adminPlugin({
      defaultRole: UserRole.USER,
      adminRoles: [UserRole.ADMIN, UserRole.SUPERADMIN],
      superAdminRoles: [UserRole.SUPERADMIN],
      ac,
      roles,
    }),
    magicLink({
      expiresIn: 60 * 10,
      sendMagicLink: async ({ email, url }) => {
        await sendAuthEmail({
          to: email,
          subject: "Your Magic Sign-In Link",
          meta: {
            description:
              "Click the link below to sign in. The link will expire in 10 minutes. If you did not request this, please ignore this email.",
            link: url,
          },
        });
      },
    }),
    emailOTP({
      expiresIn: 60 * 10,
      async sendVerificationOTP({ email, otp }) {
        // Implement your email sending logic here
        await sendAuthEmailOtp({
          to: email,
          subject: "Email Verification OTP",
          meta: {
            description: `Your verification code is ${otp}. It will expire in 10 minutes.`,
            code: otp,
          },
        });
      },
    }),
  ] as BetterAuthOptions["plugins"],
} satisfies BetterAuthOptions;

export const auth = betterAuth({
  ...options,
  plugins: [...(options.plugins ?? [])],
});

export type ErrorCode = keyof typeof auth.$ERROR_CODES | "ERROR_UNKNOWN";
