import "server-only";
import { UTApi } from "uploadthing/server";
import prisma from "@/lib/db";

const utapi = new UTApi();

function getFileKey(imageUrl: string) {
  const { hostname, pathname } = new URL(imageUrl);
  const isUploadThing = hostname === "utfs.io" || hostname.endsWith(".ufs.sh");
  return isUploadThing && pathname.startsWith("/f/") ? pathname.slice(3) : null;
}

export async function deleteUnusedImage(imageUrl: string | null) {
  if (!imageUrl) return;

  try {
    const key = getFileKey(imageUrl);
    if (!key) return;

    const [testimonials, users] = await Promise.all([
      prisma.testimonial.count({ where: { authorImage: { endsWith: `/f/${key}` } } }),
      prisma.user.count({ where: { image: { endsWith: `/f/${key}` } } }),
    ]);

    if (testimonials + users === 0) await utapi.deleteFiles(key);
  } catch (error) {
    console.error("Image cleanup failed:", error);
  }
}
