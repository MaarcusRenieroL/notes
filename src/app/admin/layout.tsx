import { type ReactNode } from "react";
import { requireAdmin } from "~/server/auth/guard";

// Server-side gate for the whole /admin tree. This backs up the proxy
// redirect so admin pages are protected even if middleware is bypassed.
export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireAdmin();

  return <>{children}</>;
}
