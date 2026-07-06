import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

import { getAdmin } from "~/server/auth/guard";
import { db } from "~/server/db";
import { media } from "~/server/db/schema";

const ALLOWED_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "application/pdf",
]);
const MAX_BYTES = 5 * 1024 * 1024;

// Admin-only local-filesystem upload. Files land under public/uploads and their
// metadata is persisted; the returned URL is insertable into the editor. Swap
// this handler for an object-storage provider without touching callers.
export async function POST(request: Request) {
  if (!(await getAdmin())) {
    return NextResponse.json({ error: "Not authorized." }, { status: 401 });
  }

  const form = await request.formData();
  const file = form.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }
  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: `Unsupported file type: ${file.type || "unknown"}.` },
      { status: 400 },
    );
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "File exceeds the 5MB limit." },
      { status: 400 },
    );
  }

  const extension = path.extname(file.name).slice(0, 12);
  const storedName = `${randomUUID()}${extension}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(
    path.join(dir, storedName),
    Buffer.from(await file.arrayBuffer()),
  );

  const id = randomUUID();
  const url = `/uploads/${storedName}`;
  await db.insert(media).values({
    id,
    fileName: file.name,
    url,
    provider: "local",
    mimeType: file.type,
    size: file.size,
  });

  return NextResponse.json({ id, url, fileName: file.name });
}
