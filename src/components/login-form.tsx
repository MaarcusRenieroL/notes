"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { type FormEvent, useState } from "react";
import { LockKeyholeIcon } from "lucide-react";

import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { authClient } from "~/server/auth/client";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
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
        Public notes remain readable without signing in.
      </p>

      <form className="mt-5 grid gap-3" onSubmit={handleSubmit}>
        <div className="grid gap-1.5">
          <Label htmlFor="email" className="text-[11px] uppercase">
            email
          </Label>
          <Input
            id="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="password" className="text-[11px] uppercase">
            password
          </Label>
          <Input
            id="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
          />
        </div>
        {error ? <p className="text-destructive text-sm">{error}</p> : null}
        <Button type="submit" disabled={isSubmitting} className="mt-2 w-full">
          {isSubmitting ? "signing in..." : "continue"}
        </Button>
      </form>
    </section>
  );
}
