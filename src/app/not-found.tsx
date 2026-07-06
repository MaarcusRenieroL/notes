import Link from "next/link";
import { SearchIcon } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid w-full place-items-center py-16">
      <section className="border-border/65 bg-card/45 grid max-w-xl gap-5 border p-7 text-center">
        <div className="text-primary text-sm font-medium uppercase">404</div>
        <h1 className="text-4xl font-bold tracking-tight">page not found</h1>
        <p className="text-muted-foreground text-sm leading-7">
          This note, shelf, or admin page is not available yet. Search the
          library or head back to the public index.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/search"
            className="border-border/60 bg-primary text-primary-foreground hover:bg-primary/85 inline-flex h-10 items-center justify-center gap-2 border px-4 text-sm font-medium transition-colors"
          >
            <SearchIcon className="h-4 w-4" />
            search library
          </Link>
          <Link
            href="/"
            className="border-border/60 bg-background/55 text-foreground hover:border-primary/50 hover:bg-primary/5 inline-flex h-10 items-center justify-center border px-4 text-sm font-medium transition-colors"
          >
            home
          </Link>
        </div>
      </section>
    </main>
  );
}
