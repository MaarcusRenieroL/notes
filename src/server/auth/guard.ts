import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./index";

/**
 * Shared admin guard used by admin pages and every content mutation.
 *
 * V1 uses a single-user model: one admin is seeded manually and public signup
 * is disabled, so any authenticated session is the admin. Keeping the check in
 * one place means UI protection and mutation protection cannot drift apart.
 */
export async function requireAdmin() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/auth/sign-in");
  }

  return session.user;
}

/**
 * Non-redirecting variant for server actions that want to return a structured
 * error instead of throwing a redirect.
 */
export async function getAdmin() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session?.user ?? null;
}
