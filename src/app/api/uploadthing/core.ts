import { randomUUID } from "node:crypto";
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";

import { getAdmin } from "~/server/auth/guard";
import { db } from "~/server/db";
import { media } from "~/server/db/schema";

const f = createUploadthing();

// Admin-only media uploads via UploadThing. When moving to a VPS, swap this
// file router for a local-storage handler; callers stay the same.
export const ourFileRouter = {
  mediaUploader: f({
    image: { maxFileSize: "8MB", maxFileCount: 1 },
    "application/pdf": { maxFileSize: "8MB", maxFileCount: 1 },
  })
    .middleware(async () => {
      const admin = await getAdmin();
      if (!admin) throw new UploadThingError("Unauthorized");
      return { userId: admin.id };
    })
    .onUploadComplete(async ({ file }) => {
      await db.insert(media).values({
        id: randomUUID(),
        fileName: file.name,
        url: file.ufsUrl,
        provider: "uploadthing",
        mimeType: file.type,
        size: file.size,
      });
      return { url: file.ufsUrl };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
