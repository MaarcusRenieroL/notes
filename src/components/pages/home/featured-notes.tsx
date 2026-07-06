import {
  ArrowUpRightIcon,
  DatabaseIcon,
  GitBranchIcon,
  Layers3Icon,
} from "lucide-react";
import Link from "next/link";
import { type FC } from "react";
import { SectionHeading } from "~/components/misc/section-heading";

const recentNotes = [
  {
    title: "Next.js rendering notes",
    meta: "technologies / rendering",
    summary:
      "server components, caching, route boundaries, and the small rules that keep pages predictable.",
    href: "/technologies/nextjs/nextjs-rendering-notes",
    Icon: Layers3Icon,
  },
  {
    title: "SQL schema revision",
    meta: "technologies / databases",
    summary:
      "indexes, relations, constraints, migrations, and query shapes worth remembering before building.",
    href: "/cheatsheets/postgres-index-cheatsheet",
    Icon: DatabaseIcon,
  },
  {
    title: "Git rescue commands",
    meta: "cheatsheets / tooling",
    summary:
      "clean ways to inspect history, recover work, split branches, and avoid destructive defaults.",
    href: "/cheatsheets/git-rescue-commands",
    Icon: GitBranchIcon,
  },
] as const;

export const FeaturedNotes: FC = () => {
  return (
    <section className="grid gap-10">
      <SectionHeading
        title="featured notes"
        description="starter shelves for the public library. these links are ready for the route structure while content pages come online."
        index="02"
        eyebrow="read next"
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {recentNotes.map(({ title, meta, summary, href, Icon }) => (
          <Link
            key={href}
            href={href}
            className="border-border/70 bg-card/45 group hover:border-primary/55 hover:bg-primary/[0.04] flex min-h-72 flex-col justify-between border p-5 transition-all duration-300 hover:-translate-y-1"
          >
            <span className="grid gap-5">
              <span className="border-primary/35 bg-primary/10 text-primary grid size-11 place-items-center border">
                <Icon className="h-5 w-5" />
              </span>

              <span className="grid gap-3">
                <span className="text-muted-foreground text-xs uppercase">
                  {meta}
                </span>
                <span className="text-xl leading-tight font-semibold">
                  {title}
                </span>
                <span className="text-muted-foreground text-sm leading-7">
                  {summary}
                </span>
              </span>
            </span>

            <span className="text-primary mt-8 inline-flex items-center gap-2 text-sm font-medium">
              open note
              <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};
