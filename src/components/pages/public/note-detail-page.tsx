import Link from "next/link";
import { type FC } from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  Clock3Icon,
} from "lucide-react";
import { type Note, getRelatedNotes, typeLabels } from "~/libs/content";
import { Breadcrumbs } from "./breadcrumbs";
import { MetaChip } from "./meta-chip";
import { NoteCard } from "./note-card";

type NoteDetailPageProps = {
  note: Note;
  parentHref: string;
  parentLabel: string;
};

export const NoteDetailPage: FC<NoteDetailPageProps> = ({
  note,
  parentHref,
  parentLabel,
}) => {
  const relatedNotes = getRelatedNotes(note).filter((related) =>
    ["/technologies", "/dsa", "/problems", "/roadmaps", "/cheatsheets"].some(
      (prefix) => related.href.startsWith(prefix),
    ),
  );

  return (
    <main className="flex w-full flex-col gap-10">
      <Breadcrumbs
        items={[
          { label: parentLabel, href: parentHref },
          {
            label: note.group,
            href:
              parentHref === "/cheatsheets"
                ? undefined
                : `${parentHref}/${note.groupSlug}`,
          },
          { label: note.title },
        ]}
      />

      <article className="grid gap-8 lg:grid-cols-[1fr_14rem]">
        <div className="grid gap-8">
          <header className="border-border/65 bg-card/40 grid gap-5 border p-5 sm:p-7">
            <div className="flex flex-wrap gap-2">
              <MetaChip className="text-primary">
                {typeLabels[note.type]}
              </MetaChip>
              <MetaChip>{note.difficulty}</MetaChip>
              <MetaChip>{note.group}</MetaChip>
            </div>

            <div className="grid gap-4">
              <h1 className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
                {note.title}
              </h1>
              <p className="text-muted-foreground max-w-3xl text-sm leading-7 sm:text-base">
                {note.summary}
              </p>
            </div>

            <div className="text-muted-foreground flex flex-wrap gap-4 text-xs">
              <span className="inline-flex items-center gap-1.5">
                <Clock3Icon className="h-3.5 w-3.5" />
                {note.readTime}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarIcon className="h-3.5 w-3.5" />
                updated {note.updatedAt}
              </span>
            </div>
          </header>

          <div className="grid gap-5">
            {note.problem && (
              <section className="border-border/65 bg-background/65 grid gap-3 border p-5 sm:grid-cols-2">
                {[
                  ["platform", note.problem.platform],
                  ["pattern", note.problem.pattern],
                  ["time", note.problem.timeComplexity],
                  ["space", note.problem.spaceComplexity],
                ].map(([label, value]) => (
                  <div key={label} className="grid gap-1">
                    <span className="text-muted-foreground text-xs uppercase">
                      {label}
                    </span>
                    <span className="text-sm font-medium">{value}</span>
                  </div>
                ))}
              </section>
            )}

            {note.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="border-border/65 bg-background/65 scroll-mt-28 border p-5 sm:p-7"
              >
                <h2 className="text-2xl font-semibold tracking-tight">
                  {section.title}
                </h2>
                <p className="text-muted-foreground mt-4 text-sm leading-8">
                  {section.body}
                </p>
              </section>
            ))}

            {note.code && (
              <section className="border-border/65 bg-background/65 border p-5 sm:p-7">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h2 className="text-2xl font-semibold tracking-tight">
                    code notes
                  </h2>
                  <MetaChip>copy UI pending</MetaChip>
                </div>
                <pre className="border-border/60 bg-card/50 overflow-x-auto border p-4 text-sm leading-7">
                  <code>{note.code}</code>
                </pre>
              </section>
            )}
          </div>
        </div>

        <aside className="grid h-fit gap-4 lg:sticky lg:top-28">
          <div className="border-border/65 bg-card/40 grid gap-3 border p-4">
            <h2 className="text-sm font-semibold">on this page</h2>
            {note.sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="text-muted-foreground hover:text-primary text-xs transition-colors"
              >
                {section.title}
              </a>
            ))}
          </div>

          <div className="border-border/65 bg-card/40 grid gap-2 border p-4">
            <h2 className="text-sm font-semibold">tags</h2>
            <div className="flex flex-wrap gap-2">
              {note.tags.map((tag) => (
                <MetaChip key={tag}>{tag}</MetaChip>
              ))}
            </div>
          </div>
        </aside>
      </article>

      <nav className="border-border/65 bg-background/65 flex flex-col gap-3 border p-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href={parentHref}
          className="text-muted-foreground hover:text-primary inline-flex items-center gap-2 text-sm transition-colors"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          back to {parentLabel}
        </Link>
        {relatedNotes[0] && (
          <Link
            href={relatedNotes[0].href}
            className="text-primary inline-flex items-center gap-2 text-sm font-medium"
          >
            next: {relatedNotes[0].title}
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        )}
      </nav>

      {relatedNotes.length > 0 && (
        <section className="grid gap-5">
          <h2 className="text-2xl font-semibold">related notes</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {relatedNotes.map((related) => (
              <NoteCard key={related.slug} note={related} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
};
