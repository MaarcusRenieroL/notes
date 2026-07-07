"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { ExternalLinkIcon, LogOutIcon, ShieldCheckIcon } from "lucide-react";
import { authClient } from "~/server/auth/client";

export function AdminBar({ email }: { email: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function signOut() {
    startTransition(async () => {
      await authClient.signOut();
      router.push("/auth/sign-in");
      router.refresh();
    });
  }

  return (
    <div className="border-border/65 bg-card/40 flex flex-wrap items-center justify-between gap-3 border p-3 sm:px-4">
      <div className="text-primary flex items-center gap-2 text-xs font-medium tracking-wide uppercase">
        <ShieldCheckIcon className="h-4 w-4" />
        cms admin
        <span className="text-muted-foreground hidden font-normal normal-case sm:inline">
          · {email}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Link
          href="/"
          className="border-border/60 bg-background/55 text-muted-foreground hover:border-primary/40 hover:text-foreground inline-flex h-9 items-center gap-2 border px-3 text-xs transition-colors"
        >
          <ExternalLinkIcon className="h-3.5 w-3.5" />
          view site
        </Link>
        <button
          type="button"
          onClick={signOut}
          disabled={pending}
          className="border-border/60 bg-background/55 text-muted-foreground hover:border-destructive/50 hover:text-destructive inline-flex h-9 items-center gap-2 border px-3 text-xs transition-colors disabled:opacity-60"
        >
          <LogOutIcon className="h-3.5 w-3.5" />
          {pending ? "signing out..." : "sign out"}
        </button>
      </div>
    </div>
  );
}
