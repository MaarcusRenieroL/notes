import Link from "next/link";
import { type FC } from "react";

type NotFoundPanelProps = {
  title: string;
  description: string;
};

export const NotFoundPanel: FC<NotFoundPanelProps> = ({
  title,
  description,
}) => {
  return (
    <main className="grid w-full place-items-center py-16">
      <section className="border-border/65 bg-card/45 grid max-w-xl gap-5 border p-7 text-center">
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="text-muted-foreground text-sm leading-7">{description}</p>
        <Link
          href="/search"
          className="border-border/60 bg-primary text-primary-foreground hover:bg-primary/85 inline-flex h-10 items-center justify-center border px-4 text-sm font-medium transition-colors"
        >
          search library
        </Link>
      </section>
    </main>
  );
};
