import Link from "next/link";
import { FilterIcon, SearchIcon } from "lucide-react";
import { MetaChip } from "~/components/pages/public/meta-chip";
import { NoteCard } from "~/components/pages/public/note-card";
import { PageHero } from "~/components/pages/public/page-hero";
import { getPublishedNotes } from "~/libs/content";

const filters = [
  "all",
  "technology",
  "dsa",
  "problem",
  "roadmap",
  "cheatsheet",
  "beginner",
  "intermediate",
];

export default function SearchPage() {
  const notes = getPublishedNotes().filter(
    (note) =>
      ["technology", "framework", "problem", "roadmap", "cheatsheet"].includes(
        note.type,
      ) || note.type === "dsa",
  );

  return (
    <main className="flex w-full flex-col gap-12">
      <PageHero
        title="search"
        description="a UI-ready search surface for title, summary, content, type, tag, category, difficulty, and platform filters."
        eyebrow="global lookup"
        index="07"
      >
        <div className="border-border/60 bg-background/55 flex min-h-12 items-center gap-3 border px-4">
          <SearchIcon className="text-muted-foreground h-4 w-4 shrink-0" />
          <span className="text-muted-foreground text-sm">
            TODO(core): replace this label with a debounced input connected to
            the search endpoint.
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <MetaChip key={filter}>{filter}</MetaChip>
          ))}
        </div>
      </PageHero>

      <section className="border-border/65 bg-background/65 grid gap-4 border p-5 sm:p-7">
        <div className="flex items-center gap-2 text-sm font-medium">
          <FilterIcon className="text-primary h-4 w-4" />
          integration hints
        </div>
        <div className="text-muted-foreground grid gap-2 text-sm leading-7">
          <p>TODO(core): normalize search params into URL query state.</p>
          <p>
            TODO(core): add server-side filtering by content type, tag,
            category, difficulty, and platform.
          </p>
          <p>
            TODO(core): keep public users anonymous; no bookmarks, likes, or
            progress state for v1.
          </p>
        </div>
        <Link
          href="/admin/content"
          className="text-primary text-sm font-medium"
        >
          admin content UI is ready for the backend handoff
        </Link>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {notes.map((note) => (
          <NoteCard key={note.slug} note={note} />
        ))}
      </section>
    </main>
  );
}
