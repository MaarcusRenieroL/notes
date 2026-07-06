import Link from "next/link";
import { FC } from "react";
import {
  ArrowRightIcon,
  BookOpenIcon,
  BracesIcon,
  GitBranchIcon,
  PenIcon,
  SearchIcon,
  SparklesIcon,
} from "lucide-react";
import { ScrambleText } from "~/components/misc/scramble-text";

const stats = [
  { label: "main routes", value: "06" },
  { label: "admin areas", value: "07" },
  { label: "note types", value: "05" },
] as const;

const focusItems = [
  {
    title: "technology notes",
    description: "frontend, backend, databases, tooling",
    Icon: BracesIcon,
  },
  {
    title: "dsa notes",
    description: "patterns, dry runs, complexity, topic maps",
    Icon: GitBranchIcon,
  },
  {
    title: "problem notes",
    description: "brute force, optimized paths, edge cases",
    Icon: BookOpenIcon,
  },
  {
    title: "searchable references",
    description: "roadmaps, cheatsheets, tags, filters",
    Icon: SearchIcon,
  },
] as const;

export const Header: FC = () => {
  return (
    <section className="border-border/60 bg-card/40 relative overflow-hidden border">
      <div className="bg-primary/60 absolute inset-x-0 top-0 h-px" />

      <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-5">
            <div className="border-border/60 bg-background/55 text-primary inline-flex w-fit items-center gap-2 border px-3 py-1.5 text-xs font-medium">
              <SparklesIcon className="h-3.5 w-3.5" />
              notes.maarcus.dev
            </div>

            <div className="flex flex-col gap-4">
              <h1 className="max-w-3xl text-4xl leading-tight font-bold tracking-tight sm:text-6xl">
                <ScrambleText text="technical notes for repeat work" />
              </h1>

              <p className="text-foreground/85 max-w-3xl text-sm leading-7 sm:text-base">
                a compact developer library for technologies, dsa notes, problem
                explanations, roadmaps, cheatsheets, and search. built for fast
                lookup while learning, building, and revising.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/search"
              className="border-border/60 text-primary-foreground hover:border-primary/50 hover:bg-primary/85 bg-primary inline-flex h-11 items-center justify-center gap-2 border px-4 text-sm font-medium transition-colors"
            >
              <SearchIcon className="h-4 w-4" />
              search library
            </Link>

            <Link
              href="/technologies"
              className="border-border/60 bg-background/55 text-foreground hover:border-primary/50 hover:bg-primary/5 inline-flex h-11 items-center justify-center gap-2 border px-4 text-sm font-medium transition-colors"
            >
              browse notes
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <Link
              href="/admin/content/new"
              className="border-border/60 bg-background/55 text-muted-foreground hover:border-primary/50 hover:bg-primary/5 hover:text-foreground inline-flex h-11 items-center justify-center gap-2 border px-4 text-sm font-medium transition-colors"
            >
              <PenIcon className="h-4 w-4" />
              write
            </Link>
          </div>
        </div>

        <div className="border-border/60 bg-background/45 grid content-between gap-5 border p-4">
          <div className="grid grid-cols-3 gap-2">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="border-border/50 bg-card/45 flex min-h-24 flex-col justify-between border p-3"
              >
                <span className="text-primary text-2xl font-bold">
                  {stat.value}
                </span>
                <span className="text-muted-foreground text-[11px] leading-4 uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="grid gap-3">
            {focusItems.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="border-border/50 bg-background/55 flex items-start gap-3 border p-3"
              >
                <span className="border-primary/35 bg-primary/10 text-primary grid size-9 shrink-0 place-items-center border">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="grid gap-1">
                  <span className="text-sm font-semibold">{title}</span>
                  <span className="text-muted-foreground text-xs leading-5">
                    {description}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
