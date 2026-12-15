import { getSession } from "@/actions/users";
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";

const f = createUploadthing();

type ImageRouteConfig = {
  routeSlug: string;
  image: {
    maxFileSize:
      | "4MB"
      | "4B"
      | "4KB"
      | "4GB"
      | "1B"
      | "1KB"
      | "1MB"
      | "1GB"
      | "2B"
      | "2KB"
      | "2MB"
      | "2GB"
      | "8B"
      | "8KB"
      | "8MB"
      | "8GB"
      | "16B"
      | "16KB"
      | "16MB"
      | "16GB"
      | "32B"
      | "32KB"
      | "32MB"
      | "32GB";
    maxFileCount: number;
  };
};

const imageRoutes: ImageRouteConfig[] = [
  {
    routeSlug: "profileImageRoute",
    image: { maxFileSize: "4MB", maxFileCount: 1 },
  },
  {
    routeSlug: "authorImageRoute",
    image: { maxFileSize: "4MB", maxFileCount: 1 },
  },
];

const createAuthMiddleware =
  () =>
  async ({ req }: { req: Request }) => {
    const session = await getSession();

    if (!session) {
      throw new UploadThingError("Unauthorized");
    }

    return { userId: session.user.id };
  };

const createUploadCompleteHandler =
  () =>
  async ({
    metadata,
    file,
  }: {
    metadata: { userId: string };
    file: { url: string };
  }) => {
    return { uploadedBy: metadata.userId };
  };

const generateFileRouter = () => {
  const router: Partial<FileRouter> = {};

  imageRoutes.forEach((route) => {
    router[route.routeSlug] = f({
      image: route.image,
    })
      .middleware(createAuthMiddleware())
      .onUploadComplete(createUploadCompleteHandler());
  });

  return router as FileRouter;
};

export const ourFileRouter = generateFileRouter();

export type OurFileRouter = typeof ourFileRouter;
