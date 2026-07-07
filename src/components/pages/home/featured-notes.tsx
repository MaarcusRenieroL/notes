import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CopyIcon,
  GitBranchIcon,
  Layers3Icon,
  MapIcon,
  WrenchIcon,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { type FC } from "react";
import { SectionHeading } from "~/components/misc/section-heading";
import { type ContentType, type Note } from "~/libs/content";

const iconByType: Record<ContentType, LucideIcon> = {
  technology: WrenchIcon,
  dsa: GitBranchIcon,
  problem: BookOpenIcon,
  cheatsheet: CopyIcon,
  roadmap: MapIcon,
};

export const FeaturedNotes: FC<{ notes: Note[] }> = ({ notes }) => {
  if (notes.length === 0) return null;

  return (
    <section className="grid gap-10">
      <SectionHeading
        title="featured notes"
        description="the latest published references from the library, straight from the CMS."
        index="02"
        eyebrow="read next"
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {notes.map((note) => {
          const Icon = iconByType[note.type] ?? Layers3Icon;
          return (
            <Link
              key={note.slug}
              href={note.href}
              className="border-border/70 bg-card/45 group hover:border-primary/55 hover:bg-primary/[0.04] flex min-h-72 flex-col justify-between border p-5 transition-all duration-300 hover:-translate-y-1"
            >
              <span className="grid gap-5">
                <span className="border-primary/35 bg-primary/10 text-primary grid size-11 place-items-center border">
                  <Icon className="h-5 w-5" />
                </span>

                <span className="grid gap-3">
                  <span className="text-muted-foreground text-xs uppercase">
                    {note.type} / {note.group}
                  </span>
                  <span className="text-xl leading-tight font-semibold">
                    {note.title}
                  </span>
                  <span className="text-muted-foreground line-clamp-3 text-sm leading-7">
                    {note.summary}
                  </span>
                </span>
              </span>

              <span className="text-primary mt-8 inline-flex items-center gap-2 text-sm font-medium">
                open note
                <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
