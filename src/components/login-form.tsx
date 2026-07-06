"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { type FormEvent, useState } from "react";
import { LockKeyholeIcon } from "lucide-react";

import { authClient } from "~/server/auth/client";

export const seededAdminCredentials = {
  email: "admin@notes.maarcus.dev",
  password: "notes-admin-demo",
};

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState(seededAdminCredentials.email);
  const [password, setPassword] = useState(seededAdminCredentials.password);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const { error: signInError } = await authClient.signIn.email({
      email,
      password,
      rememberMe: true,
    });

    setIsSubmitting(false);

    if (signInError) {
      setError(
        signInError.message ?? "Could not sign in with those credentials.",
      );
      return;
    }

    router.push(searchParams.get("next") ?? "/admin");
    router.refresh();
  }

  return (
    <section className="border-border/70 bg-card/45 w-full max-w-md border p-5">
      <span className="border-primary/40 bg-primary/10 text-primary grid size-11 place-items-center border">
        <LockKeyholeIcon className="size-5" />
      </span>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">admin login</h1>
      <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
        Seeded local credentials are ready for development. Public notes remain
        readable without signing in.
      </p>

      <div className="border-border/70 bg-background/45 text-muted-foreground mt-4 grid gap-1 border p-3 font-mono text-xs">
        <span>email: {seededAdminCredentials.email}</span>
        <span>password: {seededAdminCredentials.password}</span>
      </div>

      <form className="mt-5 grid gap-3" onSubmit={handleSubmit}>
        <label className="grid gap-1">
          <span className="text-muted-foreground font-mono text-[11px] uppercase">
            email
          </span>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="border-border/70 bg-background/60 focus:border-primary/60 h-10 border px-3 text-sm outline-none"
          />
        </label>
        <label className="grid gap-1">
          <span className="text-muted-foreground font-mono text-[11px] uppercase">
            password
          </span>
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            className="border-border/70 bg-background/60 focus:border-primary/60 h-10 border px-3 text-sm outline-none"
          />
        </label>
        {error ? <p className="text-destructive text-sm">{error}</p> : null}
        <button
          disabled={isSubmitting}
          className="border-primary/50 bg-primary text-primary-foreground hover:bg-primary/90 mt-2 h-10 border px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "signing in..." : "continue"}
        </button>
      </form>
    </section>
  );
}
