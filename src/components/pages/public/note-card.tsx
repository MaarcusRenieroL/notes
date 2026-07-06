import Link from "next/link";
import { type FC } from "react";
import { ArrowUpRightIcon, Clock3Icon, TagsIcon } from "lucide-react";
import { type Note, typeLabels } from "~/libs/content";
import { MetaChip } from "./meta-chip";

type NoteCardProps = {
  note: Note;
};

export const NoteCard: FC<NoteCardProps> = ({ note }) => {
  return (
    <Link href={note.href} className="group block h-full">
      <article className="border-border/70 bg-card/45 hover:border-primary/55 hover:bg-primary/[0.035] flex h-full min-h-64 flex-col justify-between border p-5 transition-all duration-300 hover:-translate-y-1">
        <div className="grid gap-4">
          <div className="flex flex-wrap gap-2">
            <MetaChip className="text-primary">
              {typeLabels[note.type]}
            </MetaChip>
            <MetaChip>{note.difficulty}</MetaChip>
          </div>

          <div className="grid gap-3">
            <h2 className="text-xl leading-tight font-semibold">
              {note.title}
            </h2>
            <p className="text-muted-foreground text-sm leading-7">
              {note.summary}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4">
          <div className="text-muted-foreground flex flex-wrap gap-x-4 gap-y-2 text-xs">
            <span className="inline-flex items-center gap-1.5">
              <Clock3Icon className="h-3.5 w-3.5" />
              {note.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <TagsIcon className="h-3.5 w-3.5" />
              {note.tags.slice(0, 2).join(", ")}
            </span>
          </div>

          <span className="text-primary inline-flex items-center gap-2 text-sm font-medium">
            open note
            <ArrowUpRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </article>
    </Link>
  );
};
